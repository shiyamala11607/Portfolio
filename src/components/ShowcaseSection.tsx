import { useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import { readAndResizeImage } from '../utils/imageStorage'
import { ImagePlusIcon, TrashIcon } from './Icons'

export interface GalleryImage {
  id: string
  src: string
  caption: string
}

interface ShowcaseSectionProps {
  images: GalleryImage[]
  onAddImages: (newImages: GalleryImage[]) => void
  onUpdateCaption: (id: string, caption: string) => void
  onRemoveImage: (id: string) => void
}

export function ShowcaseSection({
  images,
  onAddImages,
  onUpdateCaption,
  onRemoveImage,
}: ShowcaseSectionProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const processFiles = async (files: File[]) => {
    const imageFiles = files.filter((f) => f.type.startsWith('image/'))
    if (imageFiles.length === 0) {
      setError('Please drop or select valid image files (PNG, JPG, WebP).')
      return
    }

    setError(null)
    try {
      const processed = await Promise.all(
        imageFiles.map(async (file, index) => {
          const src = await readAndResizeImage(file, 1100, 0.85)
          const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ')
          return {
            id: `img-${Date.now()}-${index}`,
            src,
            caption: cleanName || 'Portfolio visual',
          }
        }),
      )
      onAddImages(processed)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to insert one or more images.')
    }
  }

  const handleFilesSelected = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? [])
    event.target.value = ''
    if (files.length > 0) {
      void processFiles(files)
    }
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(false)
    const files = Array.from(event.dataTransfer.files ?? [])
    if (files.length > 0) {
      void processFiles(files)
    }
  }

  return (
    <section
      id="gallery"
      className={`section ${images.length === 0 ? 'no-print' : ''}`}
    >
      <div className="section-header section-header-row">
        <div>
          <span className="section-kicker">Visual Showcase</span>
          <h2 className="section-title">Project &amp; Certificate Images</h2>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm no-print"
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlusIcon className="icon-sm" />
          <span>Insert Image</span>
        </button>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="sr-only"
        onChange={handleFilesSelected}
        aria-label="Insert project or certificate images"
      />

      {error && (
        <p className="upload-error no-print" role="alert">
          {error}
        </p>
      )}

      <div
        className={`gallery-dropzone no-print ${isDragging ? 'is-dragging' : ''} ${images.length > 0 ? 'is-compact' : ''}`}
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <ImagePlusIcon className="dropzone-icon" />
        <div className="dropzone-copy">
          <strong>
            {images.length === 0
              ? 'Insert your project visuals, ANOVA charts, or certificates'
              : 'Add more images to your portfolio gallery'}
          </strong>
          <span>Drag &amp; drop PNG, JPG, or WebP files here, or click to browse</span>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => inputRef.current?.click()}
        >
          Choose Files
        </button>
      </div>

      {images.length > 0 && (
        <div className="gallery-grid">
          {images.map((item) => (
            <figure key={item.id} className="surface-card gallery-card">
              <div className="gallery-thumb-wrap">
                <img src={item.src} alt={item.caption} className="gallery-thumb" />
                <button
                  type="button"
                  className="gallery-remove-btn no-print"
                  onClick={() => onRemoveImage(item.id)}
                  aria-label={`Remove ${item.caption}`}
                  title="Remove image"
                >
                  <TrashIcon className="icon-xs" />
                </button>
              </div>
              <figcaption className="gallery-caption-wrap">
                <input
                  type="text"
                  value={item.caption}
                  onChange={(e) => onUpdateCaption(item.id, e.target.value)}
                  className="gallery-caption-input no-print"
                  aria-label="Image caption"
                  placeholder="Add caption..."
                />
                <span className="print-only gallery-caption-print">{item.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </section>
  )
}
