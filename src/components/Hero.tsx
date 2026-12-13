import type { ProfileData } from '../data/profile'
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  PrinterIcon,
} from './Icons'

interface HeroProps {
  profile: ProfileData
  copiedEmail: boolean
  onCopyEmail: () => void
  onPrint: () => void
}

export function Hero({ profile, copiedEmail, onCopyEmail, onPrint }: HeroProps) {
  const { name, title, tagline, availability, summary, contact, metrics } = profile

  return (
    <section id="about" className="hero-section">
      {/* Compact formal contact header rendered in print / PDF export */}
      <div className="print-only print-contact-bar">
        <span>{contact.email}</span>
        <span>•</span>
        <span>{contact.phone}</span>
        <span>•</span>
        <span>{contact.location}</span>
        <span>•</span>
        <span>{contact.linkedin.replace('https://', '')}</span>
        <span>•</span>
        <span>{contact.github.replace('https://', '')}</span>
      </div>

      <div className="hero-top">
        <div className="availability-pill no-print">
          <span className="status-dot" aria-hidden="true" />
          <span>{availability}</span>
        </div>

        <h1 className="hero-name">{name}</h1>
        <p className="hero-title">{title}</p>
        <p className="hero-tagline">{tagline}</p>

        <div className="hero-meta no-print">
          <span className="meta-item">
            <MapPinIcon className="icon-xs" />
            {contact.location}
          </span>
          <a href={`mailto:${contact.email}`} className="meta-item meta-link">
            <MailIcon className="icon-xs" />
            {contact.email}
          </a>
          <span className="meta-item">
            <PhoneIcon className="icon-xs" />
            {contact.phone}
          </span>
        </div>

        <div className="hero-actions no-print">
          <button type="button" className="btn btn-primary" onClick={onPrint}>
            <PrinterIcon className="icon-sm" />
            <span>Download / Print Resume</span>
          </button>

          <button type="button" className="btn btn-secondary" onClick={onCopyEmail}>
            {copiedEmail ? (
              <>
                <CheckIcon className="icon-sm" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <CopyIcon className="icon-sm" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <div className="social-links">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon className="icon-sm" />
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <GitHubIcon className="icon-sm" />
            </a>
          </div>
        </div>
      </div>

      <div className="summary-block">
        <h2 className="sr-only">Executive Summary</h2>
        <p className="summary-text">{summary}</p>
      </div>

      <div className="metrics-grid" aria-label="Key career metrics">
        {metrics.map((metric) => (
          <div key={metric.label} className="metric-card">
            <span className="metric-value">{metric.value}</span>
            <span className="metric-label">{metric.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
