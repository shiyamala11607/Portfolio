import type { GalleryImage } from '../components/ShowcaseSection'
import type { ProfileData } from '../data/profile'

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? ''

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers,
    },
    ...init,
  })

  if (!response.ok) {
    throw new Error(`API request failed (${response.status}): ${path}`)
  }

  return (await response.json()) as T
}

export function fetchProfile(): Promise<ProfileData> {
  return requestJson<ProfileData>('/api/profile')
}

export function fetchStoredPhoto(): Promise<{ photo: string | null }> {
  return requestJson<{ photo: string | null }>('/api/photo')
}

export function saveStoredPhoto(photo: string | null): Promise<{ photo: string | null }> {
  return requestJson<{ photo: string | null }>('/api/photo', {
    method: 'PUT',
    body: JSON.stringify({ photo }),
  })
}

export function fetchGalleryImages(): Promise<{ images: GalleryImage[] }> {
  return requestJson<{ images: GalleryImage[] }>('/api/gallery')
}

export function addGalleryImages(images: GalleryImage[]): Promise<{ images: GalleryImage[] }> {
  return requestJson<{ images: GalleryImage[] }>('/api/gallery', {
    method: 'POST',
    body: JSON.stringify({ images }),
  })
}

export function updateGalleryCaption(
  id: string,
  caption: string,
): Promise<{ images: GalleryImage[] }> {
  return requestJson<{ images: GalleryImage[] }>(`/api/gallery/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    body: JSON.stringify({ caption }),
  })
}

export function deleteGalleryImage(id: string): Promise<{ images: GalleryImage[] }> {
  return requestJson<{ images: GalleryImage[] }>(`/api/gallery/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
}
