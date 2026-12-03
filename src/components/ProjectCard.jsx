
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ProjectCard({ project, variant = 'default' }) {
  return (
    <article className={`project-card project-card--${variant}`}>
      <Link
        to={`/projects/${project.id}`}
        className="project-card__link"
        aria-label={`Открыть концепцию: ${project.title}`}
      >
        <div className="project-card__media">
          <img
            className="project-card__image"
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            decoding="async"
          />

          <span className="project-card__badge">
            КОНЦЕПЦИЯ
          </span>

          <span className="project-card__arrow">
            <ArrowUpRight size={20} />
          </span>
        </div>

        <div className="project-card__info">
          <div>
            <p className="project-card__type">
              {project.type} / {project.style}
            </p>

            <h3 className="project-card__title">
              {project.title}
            </h3>
          </div>

          <span className="project-card__number">
            {project.number}
          </span>
        </div>
      </Link>
    </article>
  )
}
