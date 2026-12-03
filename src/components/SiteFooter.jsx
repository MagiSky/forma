
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top container">
        <div>
          <p className="site-footer__eyebrow eyebrow">
            ОБСУДИМ ВАШ ПРОЕКТ
          </p>

          <h2 className="site-footer__title">
            Хорошее пространство
            начинается с диалога.
          </h2>
        </div>

        <Link
          to="/contacts"
          className="button button--light"
        >
          Связаться с нами
          <ArrowUpRight size={17} strokeWidth={1.5} />
        </Link>
      </div>

      <div className="site-footer__bottom container">
        <Link className="site-brand" to="/">
          FORMA<span>.</span>
        </Link>

        <p className="site-footer__note">
          Демонстрационный проект веб-портфолио
        </p>

        <p className="site-footer__note">
          © {new Date().getFullYear()} FORMA
        </p>
      </div>
    </footer>
  )
}
