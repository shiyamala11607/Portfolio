import { readMediaStorage, readProfile, writeMediaStorage } from '../utils/store.js'

const MAX_BODY_BYTES = 12 * 1024 * 1024 // 12 MB for base64 image uploads

export function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
  })
  res.end(JSON.stringify(payload))
}

async function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []

    req.on('data', (chunk) => {
      size += chunk.length
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Request payload too large.'), { statusCode: 413 }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })

    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')))
      } catch {
        reject(Object.assign(new Error('Invalid JSON request body.'), { statusCode: 400 }))
      }
    })

    req.on('error', reject)
  })
}

/**
 * Handles all `/api/*` endpoints for the portfolio backend.
 */
export async function handleApiRequest(req, res, pathname) {
  if (req.method === 'GET' && pathname === '/api/health') {
    sendJson(res, 200, { status: 'ok', service: 'portfolio-backend' })
    return true
  }

  if (req.method === 'GET' && pathname === '/api/profile') {
    const profile = await readProfile()
    sendJson(res, 200, profile)
    return true
  }

  if (req.method === 'GET' && pathname === '/api/photo') {
    const storage = await readMediaStorage()
    sendJson(res, 200, { photo: storage.photo })
    return true
  }

  if (req.method === 'PUT' && pathname === '/api/photo') {
    const body = await readJsonBody(req)
    if (body.photo !== null && typeof body.photo !== 'string') {
      sendJson(res, 400, { error: 'Expected "photo" to be a string or null.' })
      return true
    }
    const storage = await readMediaStorage()
    const updated = await writeMediaStorage({ ...storage, photo: body.photo })
    sendJson(res, 200, { photo: updated.photo })
    return true
  }

  if (req.method === 'GET' && pathname === '/api/gallery') {
    const storage = await readMediaStorage()
    sendJson(res, 200, { images: storage.gallery })
    return true
  }

  if (req.method === 'POST' && pathname === '/api/gallery') {
    const body = await readJsonBody(req)
    if (!Array.isArray(body.images)) {
      sendJson(res, 400, { error: 'Expected "images" array.' })
      return true
    }
    const validImages = body.images.filter(
      (img) => img && typeof img.id === 'string' && typeof img.src === 'string',
    )
    const storage = await readMediaStorage()
    const updated = await writeMediaStorage({
      ...storage,
      gallery: [...storage.gallery, ...validImages.map((img) => ({
        id: img.id,
        src: img.src,
        caption: typeof img.caption === 'string' ? img.caption : '',
      }))],
    })
    sendJson(res, 201, { images: updated.gallery })
    return true
  }

  if (pathname.startsWith('/api/gallery/')) {
    const imageId = decodeURIComponent(pathname.slice('/api/gallery/'.length))
    if (!imageId) {
      sendJson(res, 400, { error: 'Missing image ID.' })
      return true
    }

    const storage = await readMediaStorage()

    if (req.method === 'PATCH') {
      const body = await readJsonBody(req)
      if (typeof body.caption !== 'string') {
        sendJson(res, 400, { error: 'Expected "caption" string.' })
        return true
      }
      const exists = storage.gallery.some((img) => img.id === imageId)
      if (!exists) {
        sendJson(res, 404, { error: 'Gallery image not found.' })
        return true
      }
      const updated = await writeMediaStorage({
        ...storage,
        gallery: storage.gallery.map((img) =>
          img.id === imageId ? { ...img, caption: body.caption } : img,
        ),
      })
      sendJson(res, 200, { images: updated.gallery })
      return true
    }

    if (req.method === 'DELETE') {
      const updated = await writeMediaStorage({
        ...storage,
        gallery: storage.gallery.filter((img) => img.id !== imageId),
      })
      sendJson(res, 200, { images: updated.gallery })
      return true
    }
  }

  return false
}
