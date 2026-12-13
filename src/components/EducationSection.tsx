import type { EducationItem } from '../data/profile'
import { GraduationCapIcon } from './Icons'

interface EducationSectionProps {
  education: EducationItem[]
}

export function EducationSection({ education }: EducationSectionProps) {
  return (
    <section id="education" className="section">
      <div className="section-header">
        <span className="section-kicker">Academic Background</span>
        <h2 className="section-title">
          <GraduationCapIcon className="section-icon no-print" />
          <span>Education</span>
        </h2>
      </div>

      <div className="education-grid">
        {education.map((item) => (
          <article
            key={item.id}
            className={`edu-card surface-card ${item.isPrimary ? 'edu-card-featured' : ''}`}
          >
            <div className="edu-card-top">
              <span className="edu-badge">{item.score}</span>
              {item.period && <span className="edu-period">{item.period}</span>}
            </div>
            <h3 className="edu-title">{item.level}</h3>
            <p className="edu-school">{item.institution}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
