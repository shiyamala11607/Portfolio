import { useRef, useState, type ChangeEvent, type DragEvent } from 'react'
import type { ProfileData } from '../data/profile'
import { readAndResizeImage } from '../utils/imageStorage'
import {
  CameraIcon,
  CheckIcon,
  CopyIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PrinterIcon,
  TrashIcon,
} from './Icons'

interface HeroProps {
  profile: ProfileData
  profilePhoto: string | null
  onPhotoChange: (dataUrl: string | null) => void
  copiedEmail: boolean
  onCopyEmail: () => void
  onPrint: () => void
}

const HIGHLIGHTS = [
  { value: '87.2%', label: 'B.Sc. CS CGPA' },
  { value: '2nd Prize', label: 'Ideathon Showcase' },
  { value: 'SIH', label: 'Hackathon Participant' },
  { value: '4+ Stacks', label: 'Python • Java • C • Web' },
]

export function Hero({
  profile,
  profilePhoto,
  onPhotoChange,
  copiedEmail,
  onCopyEmail,
  onPrint,
}: HeroProps) {
  const { name, initials, summary, contact, availability } = profile
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [uploadError, setUploadError] = useState<string | null>(null)

  const processFile = async (file: File) => {
    setUploadError(null)
    try {
      const dataUrl = await readAndResizeImage(file, 800, 0.88)
      onPhotoChange(dataUrl)
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to load image.')
    }
  }

  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      void processFile(file)
    }
    event.target.value = ''
  }

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault()
    setIsDragging(false)
    const file = event.dataTransfer.files?.[0]
    if (file) {
      void processFile(file)
    }
  }

  return (
    <section id="about" className="hero-section">
      {/* Formal print-only contact header */}
      <div className="print-only print-header">
        <h1 className="print-name">{name}</h1>
        <p className="print-contact-bar">
          {contact.location} | {contact.phone} | {contact.email} | {contact.linkedinLabel}
        </p>
      </div>

      <div className="hero-grid">
        <div className="hero-content">
          <div className="availability-pill no-print">
            <span className="status-dot" aria-hidden="true" />
            <span>{availability}</span>
          </div>

          <p className="hero-eyebrow no-print">Hello, I&apos;m</p>
          <h1 className="hero-name no-print">{name}</h1>
          <p className="hero-role no-print">
            B.Sc. Computer Science Student &amp; Aspiring{' '}
            <span className="hero-role-accent">Software Engineer</span>
          </p>

          <p className="hero-summary">{summary}</p>

          <div className="hero-meta no-print">
            <span className="meta-pill">
              <MapPinIcon className="icon-xs" />
              <span>{contact.location}</span>
            </span>
            <a href={`tel:${contact.phone}`} className="meta-pill meta-pill-link">
              <PhoneIcon className="icon-xs" />
              <span>{contact.phone}</span>
            </a>
            <a href={`mailto:${contact.email}`} className="meta-pill meta-pill-link">
              <MailIcon className="icon-xs" />
              <span>{contact.email}</span>
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="meta-pill meta-pill-link"
            >
              <LinkedInIcon className="icon-xs" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="hero-actions no-print">
            <a href="#projects" className="btn btn-primary">
              <span>View Projects</span>
            </a>

            <button type="button" className="btn btn-secondary" onClick={onPrint}>
              <PrinterIcon className="icon-sm" />
              <span>Download Resume PDF</span>
            </button>

            <button type="button" className="btn btn-ghost" onClick={onCopyEmail}>
              {copiedEmail ? (
                <>
                  <CheckIcon className="icon-sm" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <CopyIcon className="icon-sm" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Aesthetic Portrait Card with Image Insert Option */}
        <div className={`portrait-card ${profilePhoto ? 'print-has-photo' : 'no-print'}`}>
          <div className="portrait-card-glow no-print" aria-hidden="true" />
          <div
            className={`portrait-frame ${isDragging ? 'is-dragging' : ''} ${profilePhoto ? 'has-image' : ''}`}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
          >
            {profilePhoto ? (
              <img src={profilePhoto} alt={`${name} portrait`} className="portrait-img" />
            ) : (
              <button
                type="button"
                className="portrait-placeholder no-print"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Insert profile photo"
              >
                <span className="portrait-avatar-ring">{initials}</span>
                <span className="portrait-upload-title">Insert Profile Photo</span>
                <span className="portrait-upload-sub">
                  Click or drag &amp; drop an image
                </span>
              </button>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={handleFileSelect}
            aria-label="Upload profile photo"
          />

          <div className="portrait-footer no-print">
            <div className="portrait-badge-row">
              <span className="portrait-caption">Prince Shri Venkateshwara College</span>
              <span className="portrait-year">2024 – 2027</span>
            </div>

            <div className="portrait-controls">
              <button
                type="button"
                className="btn btn-secondary btn-xs"
                onClick={() => fileInputRef.current?.click()}
              >
                <CameraIcon className="icon-xs" />
                <span>{profilePhoto ? 'Change Photo' : 'Insert Image'}</span>
              </button>

              {profilePhoto && (
                <button
                  type="button"
                  className="btn btn-ghost btn-xs btn-danger-hover"
                  onClick={() => onPhotoChange(null)}
                  aria-label="Remove profile photo"
                >
                  <TrashIcon className="icon-xs" />
                  <span>Remove</span>
                </button>
              )}
            </div>

            {uploadError && (
              <p className="upload-error" role="alert">
                {uploadError}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Highlights Bento Strip */}
      <div className="highlights-strip no-print" aria-label="Profile highlights">
        {HIGHLIGHTS.map((item) => (
          <div key={item.label} className="highlight-card">
            <span className="highlight-value">{item.value}</span>
            <span className="highlight-label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
