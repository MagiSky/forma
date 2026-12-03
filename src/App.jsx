
import { useLayoutEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'

import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailsPage from './pages/ProjectDetailsPage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import ContactsPage from './pages/ContactsPage'
import PlaceholderPage from './pages/PlaceholderPage'


// Возвращает пользователя в начало при смене страницы
function ScrollToTop() {
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    })
  }, [pathname])

  return null
}

function App() {
  return (
    <div className="site-shell">
      <ScrollToTop />

      <SiteHeader />

      <main>
        <Routes>
          <Route
            path="/"
            element={<HomePage />}
          />

          <Route
            path="/projects"
            element={<ProjectsPage />}
          />

          <Route
            path="/projects/:id"
            element={<ProjectDetailsPage />}
          />

          <Route
            path="/services"
            element={<ServicesPage />}
          />

          <Route
            path="/about"
            element={<AboutPage />}
          />

          <Route
            path="/contacts"
            element={<ContactsPage />}
          />

          <Route
            path="*"
            element={
              <PlaceholderPage
                title="Страница не найдена"
                description="Такой страницы пока не существует."
              />
            }
          />
        </Routes>
      </main>

      <SiteFooter />
    </div>
  )
}

export default App
