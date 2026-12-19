import { createServer } from 'node:http'
import { handleApiRequest, sendJson } from './routes/api.js'

const PORT = Number(process.env.PORT ?? 5000)
const ALLOWED_ORIGIN = process.env.CORS_ORIGIN ?? '*'

function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN)
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
}

const server = createServer(async (req, res) => {
  setCorsHeaders(res)

  if (req.method === 'OPTIONS') {
    res.writeHead(204)
    res.end()
    return
  }

  const url = new URL(req.url ?? '/', `http://${req.headers.host ?? 'localhost'}`)

  try {
    const handled = await handleApiRequest(req, res, url.pathname)
    if (!handled) {
      sendJson(res, 404, { error: `Route not found: ${req.method} ${url.pathname}` })
    }
  } catch (err) {
    const statusCode = typeof err?.statusCode === 'number' ? err.statusCode : 500
    const message = err instanceof Error ? err.message : 'Internal server error'
    sendJson(res, statusCode, { error: message })
  }
})

server.listen(PORT, () => {
  console.log(`Portfolio backend listening on http://localhost:${PORT}`)
})
