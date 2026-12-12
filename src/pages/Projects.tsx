import PageHeader from '../components/PageHeader'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../content'
import { displayImage } from '../media'

const filters = ['electromechanical', 'software'] as const

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('electromechanical')
  const visibleProjects = projects.filter((project) => project.category === filter)
  return (
    <main className="page">
      <PageHeader />

      <div className="projects-heading">
        <h1 className="page-title">projects</h1>
        <div className="project-filters" role="group" aria-label="Filter projects">
          {filters.map((category) => (
            <button key={category} type="button" aria-pressed={filter === category} aria-controls="project-list" onClick={() => setFilter(category)}>
              {category}
            </button>
          ))}
        </div>
      </div>
      <p className="visually-hidden" role="status">{visibleProjects.length} projects shown</p>

      <ul className="project-grid" id="project-list">
        {visibleProjects.map((project) => {
          const tile = project.tile ?? (project.image ? { src: displayImage(project.image) } : undefined)
          return (
            <li key={project.slug}>
              <Link className={`project-tile${tile?.line ? ' project-tile--line' : ''}`} to={`/projects/${project.slug}`}>
                <div className={`project-tile-media${tile?.fit === 'contain' ? ' project-tile-media--contain' : ''}`}>
                  {tile ? (
                    <>
                      <img className="project-tile-color" src={tile.src} alt={project.title} loading="lazy" decoding="async" />
                      {tile.line && <img className="project-tile-drawing" src={tile.line} alt="" aria-hidden="true" loading="lazy" decoding="async" />}
                    </>
                  ) : null}
                </div>
                <div className="project-tile-text">
                  <h2>
                    {project.title} <span className="meta">{project.year}</span>
                  </h2>
                  <p>{project.blurb}</p>
                </div>
              </Link>
            </li>
          )
        })}
      </ul>
    </main>
  )
}
