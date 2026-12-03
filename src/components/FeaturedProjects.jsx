
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function FeaturedProjects() {
  return (
    <section className="featured-section" id="projects">
      <div className="container">
        <div className="section-heading featured-section__heading">
          <div>
            <p className="eyebrow section-heading__label">
              02 / ИЗБРАННЫЕ ПРОЕКТЫ
            </p>

            <h2 className="section-heading__title">
              Пространства
              <br />
              с характером.
            </h2>
          </div>

          <Link to="/projects" className="text-link featured-section__all">
            Все проекты
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="projects-grid">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard
              project={project}
              key={project.id}
            />
          ))}
        </div>

        <Link
          to="/projects"
          className="text-link featured-section__mobile-link"
        >
          Все проекты
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  )
}
