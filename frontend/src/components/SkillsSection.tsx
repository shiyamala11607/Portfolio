import type { LanguageItem, SkillGroup } from '../data/profile'

interface SkillsSectionProps {
  skills: SkillGroup[]
  competencies: string[]
  languages: LanguageItem[]
}

export function SkillsSection({
  skills,
  competencies,
  languages,
}: SkillsSectionProps) {
  return (
    <section id="skills" className="section">
      <div className="section-header">
        <span className="section-kicker">Capabilities</span>
        <h2 className="section-title">Technical Skills &amp; Competencies</h2>
      </div>

      <div className="skills-bento-grid">
        {skills.map((group) => (
          <div key={group.category} className="surface-card skill-card">
            <h3 className="skill-card-heading">{group.category}</h3>
            <div className="tag-list">
              {group.items.map((item) => (
                <span key={item} className="tag tag-accent">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="competency-lang-grid">
        <div className="surface-card sub-panel">
          <h3 className="sub-panel-title">Core Competencies</h3>
          <div className="tag-list">
            {competencies.map((comp) => (
              <span key={comp} className="tag">
                {comp}
              </span>
            ))}
          </div>
        </div>

        <div className="surface-card sub-panel">
          <h3 className="sub-panel-title">Languages</h3>
          <div className="lang-pills">
            {languages.map((lang) => (
              <div key={lang.name} className="lang-pill">
                <span className="lang-name">{lang.name}</span>
                <span className="lang-level">{lang.proficiency}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
