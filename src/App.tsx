import { useEffect, useState } from 'react'
import { ContactSection } from './components/ContactSection'
import { EducationSection } from './components/EducationSection'
import { ExperienceSection } from './components/ExperienceSection'
import { Hero } from './components/Hero'
import { Navbar } from './components/Navbar'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { profileData } from './data/profile'
import './App.css'

type Theme = 'light' | 'dark'

const CURRENT_YEAR = new Date().getFullYear()

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem('portfolio-theme')
  if (stored === 'light' || stored === 'dark') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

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
          copiedEmail={copiedEmail}
          onCopyEmail={handleCopyEmail}
          onPrint={handlePrint}
        />

        <ExperienceSection experience={profileData.experience} />

        <ProjectsSection projects={profileData.projects} />

        <SkillsSection skills={profileData.skills} />

        <EducationSection
          education={profileData.education}
          certifications={profileData.certifications}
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
            © {CURRENT_YEAR} {profileData.name}. All rights reserved.
          </p>
          <p className="footer-note">
            Interactive Portfolio &amp; Print-Ready Resume
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
