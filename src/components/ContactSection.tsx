import type { ContactLinks } from '../data/profile'
import {
  CheckIcon,
  CopyIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  PrinterIcon,
} from './Icons'

interface ContactSectionProps {
  name: string
  contact: ContactLinks
  copiedEmail: boolean
  onCopyEmail: () => void
  onPrint: () => void
}

export function ContactSection({
  name,
  contact,
  copiedEmail,
  onCopyEmail,
  onPrint,
}: ContactSectionProps) {
  return (
    <section id="contact" className="section no-print">
      <div className="contact-card card">
        <div className="contact-copy">
          <span className="section-kicker">Get in Touch</span>
          <h2 className="contact-heading">Interested in working together?</h2>
          <p className="contact-subtext">
            I&apos;m currently open to senior full-stack, platform, and technical leadership roles.
            Reach out directly via email or download a print-ready PDF copy of my resume.
          </p>
        </div>

        <div className="contact-actions">
          <a href={`mailto:${contact.email}`} className="btn btn-primary">
            <MailIcon className="icon-sm" />
            <span>Email {name.split(' ')[0]}</span>
          </a>

          <button type="button" className="btn btn-secondary" onClick={onCopyEmail}>
            {copiedEmail ? (
              <>
                <CheckIcon className="icon-sm" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <CopyIcon className="icon-sm" />
                <span>{contact.email}</span>
              </>
            )}
          </button>

          <button type="button" className="btn btn-ghost" onClick={onPrint}>
            <PrinterIcon className="icon-sm" />
            <span>Print PDF</span>
          </button>

          <div className="contact-socials">
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <LinkedInIcon className="icon-sm" />
              <span>LinkedIn</span>
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <GitHubIcon className="icon-sm" />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
