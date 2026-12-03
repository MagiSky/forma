
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function AboutPage() {
  const base = import.meta.env.BASE_URL

  return (
    <div className="about-page">

      {/* INTRODUCTION */}

      <section className="about-intro container">
        <p className="eyebrow about-intro__eyebrow">
          FORMA / О БЮРО
        </p>

        <div className="about-intro__main">
          <h1 className="about-intro__title">
            Мы проектируем
            <br />
            <em>для жизни.</em>
          </h1>

          <div className="about-intro__aside">
            <p>
              Пространство — это не только архитектура,
              материалы и предметы. Это среда,
              которая становится частью повседневной жизни.
            </p>

            <Link to="/projects" className="text-link">
              Познакомиться с проектами
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="about-intro__bottom">
          <p className="eyebrow">
            АРХИТЕКТУРА · ИНТЕРЬЕРЫ · ИНДИВИДУАЛЬНОСТЬ
          </p>

          <a
            href="#philosophy"
            className="text-link"
            onClick={(event) => {
              event.preventDefault()

              document
                .getElementById('philosophy')
                ?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
            }}
          >
            Наша философия
            <ArrowDown size={16} />
          </a>
        </div>
      </section>

      {/* STUDIO IMAGE */}

      <section className="about-visual container">
        <div className="about-visual__image">
          <img
            src={`${base}images/about/studio-space.jpg`}
            alt="Рабочее пространство архитектурной студии"
          />
        </div>

        <div className="about-visual__caption">
          <span>01 / ПРОСТРАНСТВО ДЛЯ ИДЕЙ</span>
          <span>FORMA — ДЕМОНСТРАЦИОННАЯ КОНЦЕПЦИЯ</span>
        </div>
      </section>

      {/* PHILOSOPHY */}

      <section
        className="about-philosophy container"
        id="philosophy"
      >
        <div className="about-philosophy__label">
          <p className="eyebrow">
            02 / НАША ФИЛОСОФИЯ
          </p>
        </div>

        <div className="about-philosophy__content">
          <h2>
            Не следуем
            <br />
            стилю.
            <br />
            Ищем <em>смысл.</em>
          </h2>

          <p className="about-philosophy__lead">
            Мы верим, что хороший интерьер начинается
            с понимания человека, а не с выбора
            красивых предметов.
          </p>

          <p>
            У каждого пространства есть свои особенности:
            архитектура, естественное освещение,
            окружающая среда и сценарии повседневной жизни.
            Именно они становятся отправной точкой
            проектирования.
          </p>

          <p>
            Нам близок подход, в котором эстетика
            не существует отдельно от функциональности.
            Форма, пропорции, фактуры и свет работают
            вместе, создавая цельное пространство.
          </p>
        </div>
      </section>

      {/* MATERIALS */}

      <section className="about-materials">
        <div className="container about-materials__grid">
          <div className="about-materials__visual">
            <img
              src={`${base}images/about/materials-board.jpg`}
              alt="Образцы натурального камня, дерева и отделочных материалов"
              loading="lazy"
              decoding="async"
            />

            <span className="about-materials__image-label">
              03 / МАТЕРИАЛЫ И ФАКТУРЫ
            </span>
          </div>

          <div className="about-materials__content">
            <p className="eyebrow">
              ВНИМАНИЕ К ДЕТАЛЯМ
            </p>

            <h2>
              Целое
              <br />
              складывается
              <br />
              <em>из деталей.</em>
            </h2>

            <p className="about-materials__description">
              Материалы, оттенки и текстуры формируют
              характер пространства. Мы рассматриваем
              их не как отдельные элементы декора,
              а как части единой композиции.
            </p>

            <p className="about-materials__description">
              Натуральное дерево, камень, мягкие
              поверхности и работа со светом помогают
              создавать интерьеры, которые остаются
              выразительными без лишней сложности.
            </p>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}

      <section className="about-values">
        <div className="container">
          <div className="about-values__heading">
            <p className="eyebrow">
              04 / ПРИНЦИПЫ
            </p>

            <h2>
              Три основы
              <br />
              каждого решения.
            </h2>
          </div>

          <div className="about-values__grid">
            <article className="about-value">
              <span>01</span>

              <h3>Контекст</h3>

              <p>
                Учитываем особенности объекта,
                окружающую среду и задачи,
                которые должно решать пространство.
              </p>
            </article>

            <article className="about-value">
              <span>02</span>

              <h3>Баланс</h3>

              <p>
                Ищем равновесие между визуальной
                выразительностью, удобством
                и функциональностью.
              </p>
            </article>

            <article className="about-value">
              <span>03</span>

              <h3>Целостность</h3>

              <p>
                Объединяем архитектуру, материалы,
                освещение и детали общей концепцией.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="about-cta">
        <div className="container about-cta__inner">
          <p className="eyebrow">
            ДАВАЙТЕ СОЗДАДИМ ЧТО-ТО ВМЕСТЕ
          </p>

          <div className="about-cta__content">
            <h2>
              У каждого
              пространства
              <br />
              есть <em>своя история.</em>
            </h2>

            <div className="about-cta__aside">
              <p>
                Расскажите нам о своей идее.
                Обсудим задачу и подумаем,
                каким может стать ваше пространство.
              </p>

              <Link
                to="/contacts"
                className="button button--light"
              >
                Обсудить проект
                <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
