
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'

import ProjectGallery from '../components/ProjectGallery'
import { projects } from '../data/projects'

export default function ProjectDetailsPage() {
  const { id } = useParams()

  const projectIndex = projects.findIndex(
    (item) => item.id === id
  )

  const project = projects[projectIndex]

  if (!project) {
    return (
      <section className="project-not-found container">
        <p className="eyebrow">FORMA / ПРОЕКТЫ</p>

        <h1>Проект не найден.</h1>

        <Link to="/projects" className="text-link">
          <ArrowLeft size={17} />
          Вернуться к проектам
        </Link>
      </section>
    )
  }

  const nextProject = projects[
    (projectIndex + 1) % projects.length
  ]

  return (
    <article className="project-detail">
      <div className="container">
        <div className="project-detail__breadcrumb">
          <Link to="/projects" className="text-link">
            <ArrowLeft size={16} />
            Все проекты
          </Link>

          <span>
            / {project.number}
          </span>
        </div>

        <header className="project-detail__header">
          <div>
            <p className="eyebrow project-detail__eyebrow">
              {project.type} / КОНЦЕПТУАЛЬНАЯ РАБОТА
            </p>

            <h1 className="project-detail__title">
              {project.title}<span>.</span>
            </h1>
          </div>

          <p className="project-detail__lead">
            {project.description}
          </p>
        </header>

        <ProjectGallery
          images={project.gallery}
          projectTitle={project.title}
        />


        <section className="project-specs">
          <div className="project-spec">
            <span>ТИП ПРОСТРАНСТВА</span>
            <strong>{project.type}</strong>
          </div>

          <div className="project-spec">
            <span>СТИЛИСТИКА</span>
            <strong>{project.style}</strong>
          </div>

          <div className="project-spec">
            <span>ГЛАВНЫЙ АКЦЕНТ</span>
            <strong>{project.accent}</strong>
          </div>

          <div className="project-spec">
            <span>ФОРМАТ</span>
            <strong>Концепция</strong>
          </div>
        </section>


        <section className="project-story">
          <div className="project-story__label">
            <p className="eyebrow">02 / ИДЕЯ ПРОЕКТА</p>
          </div>

          <div className="project-story__content">
            <h2>Идея проекта</h2>

            <p className="project-story__lead">
              {project.brief}
            </p>

            <p>{project.concept}</p>
          </div>
        </section>

        <section className="project-features">
          <p className="eyebrow">03 / КЛЮЧЕВЫЕ РЕШЕНИЯ</p>

          <h2>Основа концепции.</h2>

          <div className="project-features__grid">
            {project.features.map((feature, index) => (
              <div
                className="project-feature"
                key={feature}
              >
                <span>
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h3>{feature}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="project-next">
          <div>
            <p className="eyebrow">СЛЕДУЮЩИЙ ПРОЕКТ</p>

            <h2>{nextProject.title}</h2>

            <p>{nextProject.type} / {nextProject.area}</p>
          </div>

          <Link
            to={`/projects/${nextProject.id}`}
            className="project-next__link"
            aria-label={`Следующий проект: ${nextProject.title}`}
          >
            <ArrowUpRight size={28} />
          </Link>
        </section>
      </div>
    </article>
  )
}
