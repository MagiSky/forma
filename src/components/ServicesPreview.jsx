
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { services } from '../data/services'

export default function ServicesPreview() {
  return (
    <section className="services-preview">
      <div className="container services-preview__layout">
        <div className="services-preview__intro">
          <p className="eyebrow services-preview__label">
            04 / НАПРАВЛЕНИЯ
          </p>

          <h2 className="services-preview__title">
            От первой
            <br />
            идеи до
            <br />
            <em>реализации.</em>
          </h2>

          <p className="services-preview__description">
            Продумываем каждую часть проекта,
            объединяя архитектуру, эстетику
            и повседневный комфорт.
          </p>

          <Link
            to="/services"
            className="text-link"
          >
            Все услуги
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="services-list">
          {services.map((service) => (
            <Link
              to="/services"
              className="service-row"
              key={service.number}
            >
              <span className="service-row__number">
                {service.number}
              </span>

              <div className="service-row__content">
                <h3 className="service-row__title">
                  {service.title}
                </h3>

                <p className="service-row__description">
                  {service.description}
                </p>
              </div>

              <span className="service-row__arrow">
                <ArrowUpRight size={21} strokeWidth={1.5} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
