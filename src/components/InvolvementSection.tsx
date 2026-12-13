import type { CertificateItem, ExtracurricularItem } from '../data/profile'
import { AwardIcon } from './Icons'

interface InvolvementSectionProps {
  extracurricular: ExtracurricularItem[]
  certificates: CertificateItem[]
}

export function InvolvementSection({
  extracurricular,
  certificates,
}: InvolvementSectionProps) {
  return (
    <section id="achievements" className="section">
      <div className="section-header">
        <span className="section-kicker">Campus &amp; Recognition</span>
        <h2 className="section-title">Extracurriculars &amp; Certificates</h2>
      </div>

      <div className="achievements-grid">
        <div className="surface-card achievement-panel">
          <h3 className="panel-heading">Extracurricular Involvement</h3>
          <div className="involvement-cards">
            {extracurricular.map((item) => (
              <article key={item.id} className="involvement-card">
                <div className="involvement-top">
                  <h4 className="involvement-role">{item.role}</h4>
                  {item.organization && (
                    <span className="involvement-org">{item.organization}</span>
                  )}
                </div>
                <p className="involvement-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="surface-card achievement-panel">
          <h3 className="panel-heading">
            <AwardIcon className="icon-sm panel-icon no-print" />
            <span>Certificates &amp; Awards</span>
          </h3>
          <ul className="cert-cards-list">
            {certificates.map((cert, index) => (
              <li key={cert.id} className="cert-card-item">
                <span className="cert-index no-print">0{index + 1}</span>
                <span className="cert-title">{cert.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
