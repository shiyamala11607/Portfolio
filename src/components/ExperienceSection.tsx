import type { ExperienceItem } from '../data/profile'
import { BriefcaseIcon, ExternalLinkIcon } from './Icons'

interface ExperienceSectionProps {
  experience: ExperienceItem[]
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section id="experience" className="section">
      <div className="section-header">
        <div className="section-heading-group">
          <span className="section-kicker">Career History</span>
          <h2 className="section-title">
            <BriefcaseIcon className="section-icon no-print" />
            Professional Experience
          </h2>
        </div>
      </div>

      <div className="timeline">
        {experience.map((item) => (
          <article key={item.id} className="timeline-item card">
            <div className="timeline-header">
              <div>
                <h3 className="role-title">{item.role}</h3>
                <div className="company-row">
                  {item.companyUrl ? (
                    <a
                      href={item.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="company-name company-link"
                    >
                      <span>{item.company}</span>
                      <ExternalLinkIcon className="icon-xs no-print" />
                    </a>
                  ) : (
                    <span className="company-name">{item.company}</span>
                  )}
                  <span className="dot-sep" aria-hidden="true">•</span>
                  <span className="company-location">{item.location}</span>
                </div>
              </div>

              <div className="period-badge">
                <span className="period-text">{item.period}</span>
                <span className="employment-type no-print">{item.type}</span>
              </div>
            </div>

            <p className="role-summary">{item.summary}</p>

            <ul className="achievement-list">
              {item.achievements.map((achievement, index) => (
                <li key={index} className="achievement-item">
                  {achievement}
                </li>
              ))}
            </ul>

            <div className="tag-list" aria-label={`Technologies used at ${item.company}`}>
              {item.technologies.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
