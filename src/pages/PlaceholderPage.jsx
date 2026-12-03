
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PlaceholderPage({
  title,
  description,
  section,
}) {
  return (
    <section className="placeholder-page container">
      <p className="placeholder-page__eyebrow eyebrow">
        {section || 'РАЗДЕЛ В РАЗРАБОТКЕ'}
      </p>

      <h1 className="placeholder-page__title">
        {title}
      </h1>

      <p className="placeholder-page__text">
        {description}
      </p>

      <Link to="/" className="button button--dark">
        <ArrowLeft size={17} />
        На главную
      </Link>
    </section>
  )
}
