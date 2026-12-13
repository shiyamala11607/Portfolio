import { useState } from 'react'
import type { ProjectCategory, ProjectItem } from '../data/profile'
import { ExternalLinkIcon, GitHubIcon } from './Icons'

interface ProjectsSectionProps {
  projects: ProjectItem[]
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Systems', 'AI & Tooling']

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All')

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory)

  return (
    <section id="projects" className="section">
      <div className="section-header section-header-wrap">
        <div className="section-heading-group">
          <span className="section-kicker">Selected Work</span>
          <h2 className="section-title">Featured Projects &amp; Case Studies</h2>
        </div>

        <div className="filter-pills no-print" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`filter-pill ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map((project) => (
          <article key={project.id} className="project-card card">
            <div className="project-top">
              <div className="project-meta">
                <span className="project-category">{project.category}</span>
                <span className="project-year">{project.year}</span>
              </div>
              <div className="project-links no-print">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-icon-link"
                    aria-label={`${project.title} source repository`}
                    title="View Source"
                  >
                    <GitHubIcon className="icon-sm" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="project-icon-link"
                    aria-label={`${project.title} live demo`}
                    title="Live Demo"
                  >
                    <ExternalLinkIcon className="icon-sm" />
                  </a>
                )}
              </div>
            </div>

            <h3 className="project-title">{project.title}</h3>
            <p className="project-role">{project.role}</p>
            <p className="project-desc">{project.description}</p>

            <div className="project-impact">
              <span className="impact-label">Outcome:</span> {project.impact}
            </div>

            <div className="tag-list">
              {project.technologies.map((tech) => (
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
