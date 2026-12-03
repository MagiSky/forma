
import { useState } from 'react'
import { ArrowDown, ArrowUpRight, Check, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

import { parsePhoneNumberFromString } from 'libphonenumber-js/max'
import isEmail from 'validator/lib/isEmail'

function FieldError({ id, message }) {
  if (!message) return null

  return (
    <p
      className="contact-form__field-error"
      id={id}
      role="alert"
    >
      {message}
    </p>
  )
}

export default function ContactsPage() {
  const [status, setStatus] = useState('idle')
  const [errors, setErrors] = useState({})

  const clearError = (field) => {
    setStatus('idle')

    setErrors((previous) => {
      const next = { ...previous }

      delete next[field]

      if (field === 'email' || field === 'phone') {
        delete next.contact
      }

      return next
    })
  }

  const validatePhone = (value) => {
    try {
      const phone = parsePhoneNumberFromString(
        value,
        'RU',
        { extract: false }
      )

      return Boolean(phone && phone.isValid())
    } catch {
      return false
    }
  }

  const validateEmail = (value) => {
    return isEmail(value, {
      allow_display_name: false,
      require_display_name: false,
      allow_utf8_local_part: true,
      require_tld: true,
      allow_ip_domain: false,
      allow_underscores: false,
      ignore_max_length: false,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    const name = String(formData.get('name') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const phone = String(formData.get('phone') || '').trim()
    const projectType = String(
      formData.get('projectType') || ''
    ).trim()
    const message = String(
      formData.get('message') || ''
    ).trim()

    const nextErrors = {}

    // NAME

    if (name.length < 2) {
      nextErrors.name =
        'Имя должно содержать минимум 2 символа.'
    }

    // CONTACT METHODS

    if (!email && !phone) {
      nextErrors.contact =
        'Укажите электронную почту или номер телефона.'
    }

    // EMAIL

    if (email && !validateEmail(email)) {
      nextErrors.email =
        'Введите корректный email, например name@example.com.'
    }

    // PHONE

    if (phone && !validatePhone(phone)) {
      nextErrors.phone =
        'Номер не соответствует формату телефонной нумерации. Проверьте код страны и цифры.'
    }

    // PROJECT TYPE

    if (!projectType) {
      nextErrors.projectType =
        'Выберите направление проекта.'
    }

    // MESSAGE

    if (message.length < 10) {
      nextErrors.message =
        'Описание должно содержать минимум 10 символов.'
    }

    // FORM RESULT

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('invalid')

      const firstInvalidField = [
        'name',
        'email',
        'phone',
        'projectType',
        'message',
      ].find((field) => nextErrors[field])

      const targetId = nextErrors.contact
        ? 'contact-email'
        : `contact-${firstInvalidField}`

      document.getElementById(targetId)?.focus()

      return
    }

    // DEMO MODE:
    // Data is validated but is not transmitted or stored.

    setStatus('demo')
  }

  return (
    <div className="contacts-page">

      {/* PAGE INTRO */}

      <section className="contacts-intro container">
        <p className="eyebrow contacts-intro__eyebrow">
          FORMA / КОНТАКТЫ
        </p>

        <div className="contacts-intro__main">
          <h1 className="contacts-intro__title">
            Давайте
            <br />
            создадим
            <br />
            <em>что-то вместе.</em>
          </h1>

          <div className="contacts-intro__aside">
            <p>
              Каждый проект начинается с идеи.
              Расскажите нам о своей — обсудим
              возможные решения и найдём подходящее
              направление работы.
            </p>

            <a
              href="#contact-form"
              className="text-link"
              onClick={(event) => {
                event.preventDefault()

                document
                  .getElementById('contact-form')
                  ?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  })
              }}
            >
              Перейти к заявке
              <ArrowDown size={16} />
            </a>
          </div>
        </div>

        <div className="contacts-intro__bottom">
          <p className="eyebrow">
            АРХИТЕКТУРА · ИНТЕРЬЕРЫ · ПРОЕКТИРОВАНИЕ
          </p>

          <span className="contacts-intro__index">
            01 — 02
          </span>
        </div>
      </section>

      {/* CONTACT FORM */}

      <section
        className="contacts-main"
        id="contact-form"
      >
        <div className="container contacts-main__grid">

          <div className="contacts-form-column">
            <p className="eyebrow contacts-form__eyebrow">
              01 / ВАША ИДЕЯ
            </p>

            <h2 className="contacts-form__title">
              Расскажите
              <br />
              о проекте.
            </h2>

            <p className="contacts-form__description">
              Заполните небольшую форму, чтобы
              обозначить основные детали будущей задачи.
            </p>

            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              {/* NAME */}

              <div className="contact-form__field">
                <label htmlFor="contact-name">
                  Как к вам обращаться *
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Ваше имя"
                  autoComplete="name"
                  minLength={2}
                  maxLength={80}
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={
                    errors.name ? 'contact-name-error' : undefined
                  }
                  onChange={() => clearError('name')}
                />

                <FieldError
                  id="contact-name-error"
                  message={errors.name}
                />
              </div>

              {/* EMAIL AND PHONE */}

              <fieldset
                className="contact-form__contacts"
                aria-describedby={
                  errors.contact ? 'contact-method-error' : undefined
                }
              >
                <legend>
                  Как с вами связаться? *
                </legend>

                <div className="contact-form__contact-grid">

                  <div className="contact-form__field">
                    <label htmlFor="contact-email">
                      Электронная почта
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      inputMode="email"
                      placeholder="name@example.com"
                      autoComplete="email"
                      maxLength={254}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? 'contact-email-error' : undefined
                      }
                      onChange={() => clearError('email')}
                    />

                    <FieldError
                      id="contact-email-error"
                      message={errors.email}
                    />
                  </div>

                  <div className="contact-form__field">
                    <label htmlFor="contact-phone">
                      Телефон
                    </label>

                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      placeholder="+7 999 123-45-67"
                      autoComplete="tel"
                      maxLength={25}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={
                        errors.phone ? 'contact-phone-error' : undefined
                      }
                      onChange={() => clearError('phone')}
                    />

                    <FieldError
                      id="contact-phone-error"
                      message={errors.phone}
                    />
                  </div>

                </div>

                <p className="contact-form__hint">
                  Укажите хотя бы один способ связи.
                  Российские номера можно вводить с +7 или 8.
                  Международные — с кодом страны.
                </p>

                <FieldError
                  id="contact-method-error"
                  message={errors.contact}
                />
              </fieldset>

              {/* PROJECT TYPE */}

              <div className="contact-form__field">
                <label htmlFor="contact-type">
                  Направление проекта *
                </label>

                <select
                  id="contact-type"
                  name="projectType"
                  defaultValue=""
                  required
                  aria-invalid={Boolean(errors.projectType)}
                  aria-describedby={
                    errors.projectType
                      ? 'contact-type-error'
                      : undefined
                  }
                  onChange={() => clearError('projectType')}
                >
                  <option value="" disabled>
                    Выберите направление
                  </option>

                  <option value="interior">
                    Дизайн интерьера
                  </option>

                  <option value="architecture">
                    Архитектурное проектирование
                  </option>

                  <option value="visualization">
                    3D-визуализация
                  </option>

                  <option value="supervision">
                    Авторский надзор
                  </option>

                  <option value="other">
                    Другое
                  </option>
                </select>

                <FieldError
                  id="contact-type-error"
                  message={errors.projectType}
                />
              </div>

              {/* AREA */}

              <div className="contact-form__field">
                <label htmlFor="contact-area">
                  Площадь объекта
                </label>

                <input
                  id="contact-area"
                  name="area"
                  type="text"
                  placeholder="Например, 120 м²"
                  maxLength={40}
                />
              </div>

              {/* MESSAGE */}

              <div className="contact-form__field">
                <label htmlFor="contact-message">
                  Расскажите о своей идее *
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Опишите задачу, пожелания или особенности объекта..."
                  rows={5}
                  minLength={10}
                  maxLength={2000}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message
                      ? 'contact-message-error'
                      : undefined
                  }
                  onChange={() => clearError('message')}
                />

                <FieldError
                  id="contact-message-error"
                  message={errors.message}
                />
              </div>

              {/* FORM STATUS */}

              {status === 'demo' && (
                <div
                  className="contact-form__notice contact-form__notice--demo"
                  role="status"
                  aria-live="polite"
                >
                  <Check size={19} />

                  <div>
                    <strong>
                      Данные прошли проверку формата.
                    </strong>

                    <p>
                      Это демонстрационная версия.
                      Данные не отправлены и не сохранены.
                    </p>
                  </div>
                </div>
              )}

              <p className="contact-form__disclaimer">
                Демонстрационный режим. Не вводите реальные
                персональные данные.
              </p>

              <button
                type="submit"
                className="button button--dark contact-form__submit"
              >
                Проверить заявку
                <ArrowUpRight size={17} />
              </button>
            </form>
          </div>

          {/* SIDE PANEL */}

          <aside className="contacts-aside">
            <div className="contacts-aside__top">
              <p className="eyebrow">
                02 / КАК МЫ РАБОТАЕМ
              </p>

              <h2>
                Сначала
                <br />
                идея.
                <br />
                Затем <em>форма.</em>
              </h2>

              <p className="contacts-aside__description">
                Нам важно понять не только то,
                каким вы хотите видеть пространство,
                но и какие задачи оно должно решать.
              </p>
            </div>

            <div className="contacts-aside__steps">
              <div className="contacts-aside__step">
                <span>01</span>
                <div>
                  <h3>Знакомство</h3>
                  <p>
                    Изучаем первоначальную идею
                    и ваши пожелания.
                  </p>
                </div>
              </div>

              <div className="contacts-aside__step">
                <span>02</span>
                <div>
                  <h3>Обсуждение</h3>
                  <p>
                    Определяем направление и основные
                    задачи будущего проекта.
                  </p>
                </div>
              </div>

              <div className="contacts-aside__step">
                <span>03</span>
                <div>
                  <h3>Планирование</h3>
                  <p>
                    Обсуждаем возможный формат
                    дальнейшей работы.
                  </p>
                </div>
              </div>
            </div>

            <div className="contacts-aside__bottom">
              <MessageCircle size={23} strokeWidth={1.4} />

              <p>
                У каждого пространства есть потенциал.
                Давайте найдём его вместе.
              </p>
            </div>
          </aside>

        </div>
      </section>

      {/* FINAL CTA */}

      <section className="contacts-bottom">
        <div className="container contacts-bottom__inner">
          <p className="eyebrow">
            FORMA / АРХИТЕКТУРА И ИНТЕРЬЕРЫ
          </p>

          <div className="contacts-bottom__content">
            <h2>
              Пространство
              <br />
              начинается <em>с диалога.</em>
            </h2>

            <Link
              to="/projects"
              className="text-link contacts-bottom__link"
            >
              Посмотреть проекты
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
