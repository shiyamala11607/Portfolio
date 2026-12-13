import type { CertificationItem, EducationItem } from '../data/profile'
import { AwardIcon, GraduationCapIcon } from './Icons'

interface EducationSectionProps {
  education: EducationItem[]
  certifications: CertificationItem[]
}

export function EducationSection({
  education,
  certifications,
}: EducationSectionProps) {
  return (
    <section id="education" className="section">
      <div className="section-header">
        <div className="section-heading-group">
          <span className="section-kicker">Credentials</span>
          <h2 className="section-title">Education &amp; Certifications</h2>
        </div>
      </div>

      <div className="credentials-grid">
        <div className="credentials-col">
          {education.map((edu) => (
            <article key={edu.degree} className="card credential-card">
              <div className="credential-header">
                <div className="credential-title-row">
                  <GraduationCapIcon className="icon-md credential-icon no-print" />
                  <div>
                    <h3 className="credential-title">{edu.degree}</h3>
                    <p className="credential-org">
                      {edu.institution} • {edu.location}
                    </p>
                  </div>
                </div>
                <span className="period-text">{edu.period}</span>
              </div>

              <ul className="achievement-list">
                {edu.highlights.map((highlight, idx) => (
                  <li key={idx} className="achievement-item">
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="credentials-col">
          <div className="card credential-card">
            <div className="credential-title-row cert-heading-row">
              <AwardIcon className="icon-md credential-icon no-print" />
              <h3 className="credential-title">Licenses &amp; Certifications</h3>
            </div>

            <div className="cert-list">
              {certifications.map((cert) => (
                <div key={cert.name} className="cert-item">
                  <div className="cert-main">
                    <span className="cert-name">{cert.name}</span>
                    <span className="cert-issuer">
                      {cert.issuer}
                      {cert.credentialId ? ` • ID: ${cert.credentialId}` : ''}
                    </span>
                  </div>
                  <span className="period-text">{cert.year}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
