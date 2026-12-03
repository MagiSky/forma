
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ServiceFeature({ service, index }) {
  const isReversed = index % 2 !== 0

  return (
    <article
      className={`service-feature ${
        isReversed ? 'service-feature--reverse' : ''
      }`}
      id={service.id}
    >
      <div className="service-feature__media">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          decoding="async"
        />

        <span className="service-feature__image-number">
          {service.number} / 04
        </span>
      </div>

      <div className="service-feature__content">
        <p className="eyebrow service-feature__eyebrow">
          {service.number} / {service.eyebrow}
        </p>

        <h2 className="service-feature__title">
          {service.title}<span>.</span>
        </h2>

        <p className="service-feature__lead">
          {service.lead}
        </p>

        <p className="service-feature__description">
          {service.description}
        </p>

        <div className="service-feature__included">
          <p className="service-feature__included-label">
            ЧТО ВХОДИТ
          </p>

          <ul>
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <Link
          to="/contacts"
          className="text-link service-feature__link"
        >
          Обсудить проект
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </article>
  )
}
