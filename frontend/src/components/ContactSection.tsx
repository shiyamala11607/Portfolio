import type { ContactLinks } from '../data/profile'
import {
  CheckIcon,
  CopyIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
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
      <div className="contact-banner">
        <div className="contact-banner-copy">
          <span className="section-kicker contact-kicker">Get In Touch</span>
          <h2 className="contact-heading">Let&apos;s build something impactful together</h2>
          <p className="contact-subtext">
            {name} is actively seeking Software Engineer and entry-level developer roles in{' '}
            {contact.location} or remote teams.
          </p>
        </div>

        <div className="contact-actions">
          <a href={`mailto:${contact.email}`} className="btn btn-primary">
            <MailIcon className="icon-sm" />
            <span>Send Email</span>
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

          <a href={`tel:${contact.phone}`} className="btn btn-ghost">
            <PhoneIcon className="icon-sm" />
            <span>{contact.phone}</span>
          </a>

          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <LinkedInIcon className="icon-sm" />
            <span>LinkedIn</span>
          </a>

          <button type="button" className="btn btn-ghost" onClick={onPrint}>
            <PrinterIcon className="icon-sm" />
            <span>Resume PDF</span>
          </button>
        </div>
      </div>
    </section>
  )
}
