import { useEffect, useState } from 'react'
import { ContactSection } from './components/ContactSection'
import { EducationSection } from './components/EducationSection'
import { Hero } from './components/Hero'
import { InvolvementSection } from './components/InvolvementSection'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { ShowcaseSection, type GalleryImage } from './components/ShowcaseSection'
import { SkillsSection } from './components/SkillsSection'
import { profileData } from './data/profile'
import './App.css'

type Theme = 'light' | 'dark'

const CURRENT_YEAR = new Date().getFullYear()
const PHOTO_STORAGE_KEY = 'shiyamala-portfolio-photo'
const GALLERY_STORAGE_KEY = 'shiyamala-portfolio-gallery'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem('portfolio-theme')
  if (stored === 'light' || stored === 'dark') return stored
  return 'light'
}

function getInitialPhoto(): string | null {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem(PHOTO_STORAGE_KEY)
}

function getInitialGallery(): GalleryImage[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(GALLERY_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as GalleryImage[]) : []
  } catch {
    return []
  }
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [profilePhoto, setProfilePhoto] = useState<string | null>(getInitialPhoto)
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(getInitialGallery)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const handlePhotoChange = (dataUrl: string | null) => {
    setProfilePhoto(dataUrl)
    try {
      if (dataUrl) {
        window.localStorage.setItem(PHOTO_STORAGE_KEY, dataUrl)
      } else {
        window.localStorage.removeItem(PHOTO_STORAGE_KEY)
      }
    } catch {
      // Ignore storage quota errors; photo remains active in current session.
    }
  }

  const persistGallery = (next: GalleryImage[]) => {
    setGalleryImages(next)
    try {
      window.localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage quota errors; images remain active in current session.
    }
  }

  const handleAddGalleryImages = (newImages: GalleryImage[]) => {
    persistGallery([...galleryImages, ...newImages])
  }

  const handleUpdateCaption = (id: string, caption: string) => {
    persistGallery(
      galleryImages.map((img) => (img.id === id ? { ...img, caption } : img)),
    )
  }

  const handleRemoveGalleryImage = (id: string) => {
    persistGallery(galleryImages.filter((img) => img.id !== id))
  }

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.contact.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${profileData.contact.email}`
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="page-shell">
      <div className="ambient-backdrop no-print" aria-hidden="true" />

      <Navbar
        initials={profileData.initials}
        name={profileData.name}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onPrint={handlePrint}
      />

      <main className="container main-content">
        <Hero
          profile={profileData}
          profilePhoto={profilePhoto}
          onPhotoChange={handlePhotoChange}
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
          onPrint={handlePrint}
        />

        <EducationSection education={profileData.education} />

        <SkillsSection
          skills={profileData.skills}
          competencies={profileData.competencies}
          languages={profileData.languages}
        />

        <ProjectsSection projects={profileData.projects} />

        <InvolvementSection
          extracurricular={profileData.extracurricular}
          certificates={profileData.certificates}
        />

        <ShowcaseSection
          images={galleryImages}
          onAddImages={handleAddGalleryImages}
          onUpdateCaption={handleUpdateCaption}
          onRemoveImage={handleRemoveGalleryImage}
        />

        <ContactSection
          name={profileData.name}
          contact={profileData.contact}
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
          onPrint={handlePrint}
        />
      </main>

      <footer className="footer no-print">
        <div className="container footer-inner">
          <p>
            © {CURRENT_YEAR} {profileData.name} • B.Sc. Computer Science Portfolio
          </p>
          <p className="footer-note">
            Built with React &amp; TypeScript • Print-Ready Resume
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
