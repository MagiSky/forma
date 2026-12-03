
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { services } from '../data/services'
import ServiceFeature from '../components/ServiceFeature'

export default function ServicesPage() {
  const scrollToServices = (event) => {
    event.preventDefault()

    document
      .getElementById('services-list')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
  }

  return (
    <div className="services-page">

      {/* INTRODUCTION */}

      <section className="services-page__intro">
        <div className="container">
          <p className="eyebrow services-page__eyebrow">
            FORMA / НАПРАВЛЕНИЯ РАБОТЫ
          </p>

          <div className="services-page__hero">
            <h1 className="services-page__title">
              От идеи
              <br />
              до <em>пространства.</em>
            </h1>

            <div className="services-page__hero-aside">
              <p>
                Создаём продуманные архитектурные
                решения и интерьеры, объединяя
                эстетику, функциональность
                и внимание к деталям.
              </p>

              <Link
                to="/contacts"
                className="button button--dark"
              >
                Обсудить проект
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="services-page__intro-bottom">
            <p className="eyebrow">
              АРХИТЕКТУРА · ИНТЕРЬЕРЫ · РЕАЛИЗАЦИЯ
            </p>

            <a
              href="#services-list"
              onClick={scrollToServices}
              className="text-link"
            >
              Наши направления
              <ArrowDown size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES LIST */}

      <section
        className="services-page__list"
        id="services-list"
      >
        <div className="container">
          <div className="services-page__list-heading">
            <p className="eyebrow">
              НАШИ ВОЗМОЖНОСТИ
            </p>

            <p>
              Четыре направления, объединённые
              единым подходом к проектированию.
            </p>
          </div>

          <div className="service-features">
            {services.map((service, index) => (
              <ServiceFeature
                service={service}
                index={index}
                key={service.id}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="services-page__cta">
        <div className="container">
          <p className="eyebrow">
            СЛЕДУЮЩИЙ ШАГ
          </p>

          <div className="services-page__cta-content">
            <h2>
              У вашей идеи
              <br />
              есть <em>пространство.</em>
            </h2>

            <div>
              <p>
                Расскажите нам о будущей задаче.
                Вместе определим подходящее направление
                и обсудим возможные решения.
              </p>

              <Link
                to="/contacts"
                className="button button--light"
              >
                Связаться с нами
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
