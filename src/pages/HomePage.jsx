
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import Hero from '../components/Hero'
import FeaturedProjects from '../components/FeaturedProjects'
import ServicesPreview from '../components/ServicesPreview'
import ProcessSection from '../components/ProcessSection'

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* INTRODUCTION */}

      <section
        className="intro-section container"
        id="approach"
      >
        <div className="intro-section__label">
          <p className="eyebrow">
            01 / НАШ ПОДХОД
          </p>
        </div>

        <div className="intro-section__grid">
          <h2 className="intro-section__title">
            Мы начинаем
            не с мебели.
            <br />
            <em>Мы начинаем с человека.</em>
          </h2>

          <div className="intro-section__aside">
            <p className="intro-section__text">
              FORMA — концепция архитектурного бюро,
              для которого пространство является
              продолжением образа жизни человека.

              Мы соединяем эстетику, функциональность
              и внимание к деталям, чтобы создавать
              гармоничную среду для жизни и работы.
            </p>

            <Link to="/about" className="text-link">
              Познакомиться с бюро
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}

      <FeaturedProjects />

      {/* PRINCIPLES */}

      <section className="principles-section">
        <div className="container">
          <p className="eyebrow">
            03 / ПРИНЦИПЫ РАБОТЫ
          </p>

          <h2 className="principles-section__heading">
            Пространство должно
            быть продуманным.
          </h2>

          <div className="principles-grid">
            <article className="principle-card">
              <span className="principle-card__number">
                01
              </span>

              <h3 className="principle-card__title">
                Индивидуальность
              </h3>

              <p className="principle-card__text">
                Каждый проект начинается с понимания
                потребностей, привычек и характера
                будущего пространства.
              </p>
            </article>

            <article className="principle-card">
              <span className="principle-card__number">
                02
              </span>

              <h3 className="principle-card__title">
                Функциональность
              </h3>

              <p className="principle-card__text">
                Планировка, материалы и освещение
                подчиняются единой идее и ежедневному
                удобству использования.
              </p>
            </article>

            <article className="principle-card">
              <span className="principle-card__number">
                03
              </span>

              <h3 className="principle-card__title">
                Внимание к деталям
              </h3>

              <p className="principle-card__text">
                Целостность интерьера складывается
                из точных решений, пропорций
                и тщательно подобранных деталей.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <ServicesPreview />

      {/* PROCESS */}

      <ProcessSection />
    </>
  )
}
