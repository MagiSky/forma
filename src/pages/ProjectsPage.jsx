
import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

const filters = [
  { label: 'Все проекты', value: 'all' },
  { label: 'Гостиные', value: 'living' },
  { label: 'Спальни', value: 'bedroom' },
  { label: 'Кухни', value: 'kitchen' },
]

function getProjectWord(count) {
  if (count % 10 === 1 && count % 100 !== 11) {
    return 'ПРОЕКТ'
  }

  if (
    [2, 3, 4].includes(count % 10) &&
    ![12, 13, 14].includes(count % 100)
  ) {
    return 'ПРОЕКТА'
  }

  return 'ПРОЕКТОВ'
}

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredProjects = projects.filter((project) => {
    return (
      activeFilter === 'all' ||
      project.category === activeFilter
    )
  })

  return (
    <section className="projects-page">
      <div className="container">
        <div className="projects-page__intro">
          <p className="eyebrow projects-page__eyebrow">
            FORMA / ПОРТФОЛИО
          </p>

          <h1 className="projects-page__title">
            Наши
            <br />
            проекты<span>.</span>
          </h1>

          <div className="projects-page__intro-bottom">
            <p className="projects-page__description">
              Коллекция самостоятельных интерьерных
              концепций, объединённых вниманием
              к пространству, деталям и образу жизни.
            </p>

            <p className="projects-page__disclaimer">
              Все представленные работы являются
              демонстрационными концепциями.
            </p>
          </div>
        </div>

        <div className="projects-toolbar">
          <div
            className="projects-filters"
            aria-label="Фильтр проектов"
          >
            {filters.map((filter) => (
              <button
                type="button"
                key={filter.value}
                className={`projects-filter ${
                  activeFilter === filter.value
                    ? 'projects-filter--active'
                    : ''
                }`}
                onClick={() => setActiveFilter(filter.value)}
                aria-pressed={activeFilter === filter.value}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <span className="projects-count">
            {String(filteredProjects.length).padStart(2, '0')}{' '}
            {getProjectWord(filteredProjects.length)}
          </span>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-catalog-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                project={project}
                variant="catalog"
                key={project.id}
              />
            ))}
          </div>
        ) : (
          <div className="projects-empty">
            <p>В этой категории пока нет проектов.</p>
          </div>
        )}
      </div>
    </section>
  )
}
