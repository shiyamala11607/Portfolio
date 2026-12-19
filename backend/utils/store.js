import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DATA_DIR = join(__dirname, '..', 'data')
const PROFILE_PATH = join(DATA_DIR, 'profile.json')
const STORAGE_PATH = join(DATA_DIR, 'storage.json')

const DEFAULT_STORAGE = {
  photo: null,
  gallery: [],
}

/**
 * Reads the static resume/profile JSON from disk.
 */
export async function readProfile() {
  const raw = await readFile(PROFILE_PATH, 'utf8')
  return JSON.parse(raw)
}

/**
 * Reads persisted media state (profile photo and gallery images),
 * initializing an empty store if none exists yet.
 */
export async function readMediaStorage() {
  try {
    const raw = await readFile(STORAGE_PATH, 'utf8')
    const parsed = JSON.parse(raw)
    return {
      photo: typeof parsed.photo === 'string' ? parsed.photo : null,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : [],
    }
  } catch (err) {
    if (err && err.code === 'ENOENT') {
      return { ...DEFAULT_STORAGE }
    }
    throw err
  }
}

/**
 * Persists media state (profile photo and gallery images) to disk.
 */
export async function writeMediaStorage(nextState) {
  await mkdir(DATA_DIR, { recursive: true })
  const payload = {
    photo: typeof nextState.photo === 'string' ? nextState.photo : null,
    gallery: Array.isArray(nextState.gallery) ? nextState.gallery : [],
  }
  await writeFile(STORAGE_PATH, JSON.stringify(payload, null, 2), 'utf8')
  return payload
}
