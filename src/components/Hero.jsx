
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Hero() {
    return (
        <section
            className="hero"
            aria-labelledby="hero-title"
            style={{
                '--hero-image': `url("${import.meta.env.BASE_URL}images/hero/forma-hero.jpg")`,
            }}
        >
            <div className="hero__visual" aria-hidden="true" />

            <div className="hero__content">
                <p className="hero__eyebrow eyebrow">
                    АРХИТЕКТУРНОЕ БЮРО / ИНТЕРЬЕРЫ
                </p>

                <div className="hero__main">
                    <h1 className="hero__title" id="hero-title">
                        Пространство
                        <br />
                        начинается
                        <br />
                        <em>с идеи.</em>
                    </h1>

                    <div className="hero__aside">
                        <p className="hero__description">
                            Создаём архитектуру и интерьеры,
                            в которых эстетика поддерживает
                            повседневную жизнь.
                        </p>

                        <Link
                            to="/projects"
                            className="button button--light"
                        >
                            Смотреть проекты
                            <ArrowUpRight size={17} strokeWidth={1.5} />
                        </Link>
                    </div>
                </div>

                <div className="hero__bottom">
                    <p className="hero__signature">
                        АРХИТЕКТУРА И ИНТЕРЬЕРЫ
                        <br />
                        ОТ КОНЦЕПЦИИ ДО РЕАЛИЗАЦИИ
                    </p>

                    <a
                        className="hero__scroll"
                        href="#approach"
                        onClick={(event) => {
                            event.preventDefault()

                            document
                                .getElementById('approach')
                                ?.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start',
                                })
                        }}
                    >
                        Листайте ниже
                        <ArrowDown size={16} strokeWidth={1.5} />
                    </a>
                </div>
            </div>
        </section>
    )
}
