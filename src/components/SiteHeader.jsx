
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const navigation = [
  { label: 'Проекты', to: '/projects' },
  { label: 'Услуги', to: '/services' },
  { label: 'О бюро', to: '/about' },
  { label: 'Контакты', to: '/contacts' },
]

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  const { pathname } = useLocation()
  const isHome = pathname === '/'

  // Определяем положение страницы
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const headerClasses = [
    'site-header',
    !isHome && 'site-header--inner',
    isHome && isScrolled && 'site-header--scrolled',
    isMenuOpen && 'site-header--menu-open',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={headerClasses}>
      <div className="site-header__inner container">
        <Link
          className="site-brand"
          to="/"
          aria-label="FORMA — главная"
          onClick={() => setIsMenuOpen(false)}
        >
          FORMA<span>.</span>
        </Link>

        <nav
          id="main-navigation"
          className={`site-nav ${
            isMenuOpen ? 'site-nav--open' : ''
          }`}
          aria-label="Главная навигация"
        >
          {navigation.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `site-nav__link ${
                  isActive ? 'active' : ''
                }`
              }
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <NavLink
          className="site-header__cta"
          to="/contacts"
        >
          Обсудить проект
          <ArrowUpRight size={16} strokeWidth={1.6} />
        </NavLink>

        <button
          type="button"
          className="site-header__menu-button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={
            isMenuOpen ? 'Закрыть меню' : 'Открыть меню'
          }
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
        >
          {isMenuOpen ? (
            <X size={25} strokeWidth={1.5} />
          ) : (
            <Menu size={25} strokeWidth={1.5} />
          )}
        </button>
      </div>
    </header>
  )
}
