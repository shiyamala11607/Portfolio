import type { ProjectItem } from '../data/profile'
import { GlobeIcon } from './Icons'

interface ProjectsSectionProps {
  projects: ProjectItem[]
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="section">
      <div className="section-header">
        <span className="section-kicker">Featured Work</span>
        <h2 className="section-title">Academic Projects &amp; Website</h2>
      </div>

      <div className="projects-showcase-grid">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className={`surface-card project-showcase-card ${index === 0 ? 'project-featured' : ''} ${project.sectionLabel === 'Website' ? 'project-card-wide' : ''}`}
          >
            <div className="project-card-top">
              <span className="project-kind-pill">
                {project.sectionLabel === 'Website' && (
                  <GlobeIcon className="icon-xs no-print" />
                )}
                <span>{project.sectionLabel}</span>
              </span>
              {project.subtitle && (
                <span className="project-subtitle-badge">{project.subtitle}</span>
              )}
            </div>

            <h3 className="project-card-title">{project.title}</h3>

            <ul className="project-bullets">
              {project.highlights.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>

            <div className="tag-list project-tags">
              {project.technologies.map((tech) => (
                <span key={tech} className="tag tag-accent">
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
