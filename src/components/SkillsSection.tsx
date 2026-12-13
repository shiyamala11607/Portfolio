import type { SkillGroup } from '../data/profile'

interface SkillsSectionProps {
  skills: SkillGroup[]
}

export function SkillsSection({ skills }: SkillsSectionProps) {
  return (
    <section id="skills" className="section">
      <div className="section-header">
        <div className="section-heading-group">
          <span className="section-kicker">Technical Stack</span>
          <h2 className="section-title">Core Skills &amp; Competencies</h2>
        </div>
      </div>

      <div className="skills-grid">
        {skills.map((group) => (
          <div key={group.category} className="skill-card card">
            <h3 className="skill-category">{group.category}</h3>
            <p className="skill-desc no-print">{group.description}</p>
            <div className="tag-list">
              {group.items.map((skill) => (
                <span key={skill} className="tag tag-skill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
