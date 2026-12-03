
import { useEffect, useRef, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react'

export default function ProjectGallery({
  images = [],
  projectTitle,
}) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)

  const closeButtonRef = useRef(null)

  const imageCount = images.length

  // Защита от некорректного индекса при изменении галереи.
  const safeActiveIndex = Math.min(
    activeIndex,
    Math.max(imageCount - 1, 0)
  )

  const activeImage = images[safeActiveIndex]

  const openGallery = (index) => {
    setActiveIndex(index)
    setIsOpen(true)
  }

  const closeGallery = () => {
    setIsOpen(false)
  }

  const showPrevious = () => {
    setActiveIndex(
      (safeActiveIndex - 1 + imageCount) % imageCount
    )
  }

  const showNext = () => {
    setActiveIndex(
      (safeActiveIndex + 1) % imageCount
    )
  }

  // Keyboard navigation and background scroll locking.
  useEffect(() => {
    if (!isOpen) {
      return undefined
    }

    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement

    document.body.style.overflow = 'hidden'

    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }

      if (event.key === 'ArrowLeft' && imageCount > 1) {
        event.preventDefault()

        setActiveIndex((current) =>
          (current - 1 + imageCount) % imageCount
        )
      }

      if (event.key === 'ArrowRight' && imageCount > 1) {
        event.preventDefault()

        setActiveIndex((current) =>
          (current + 1) % imageCount
        )
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)

      document.body.style.overflow = previousOverflow

      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus()
      }
    }
  }, [isOpen, imageCount])

  // Если фотографий нет, галерею не отображаем.
  if (imageCount === 0) {
    return null
  }

  return (
    <>
      <section
        className="project-gallery"
        aria-label={`Галерея проекта ${projectTitle}`}
      >
        {/* GALLERY HEADER */}

        <div className="project-gallery__heading">
          <p className="eyebrow">
            {imageCount === 1
              ? '01 / ВИЗУАЛЬНЫЙ ОБРАЗ'
              : '01 / ГАЛЕРЕЯ ПРОЕКТА'}
          </p>

          <span>
            {String(imageCount).padStart(2, '0')}{' '}
            {imageCount === 1
              ? 'ФОТОГРАФИЯ'
              : 'ФОТОГРАФИИ'}
          </span>
        </div>

        {/* GALLERY GRID */}

        <div
          className={`project-gallery__grid ${
            imageCount === 1
              ? 'project-gallery__grid--single'
              : ''
          }`}
        >
          {images.map((image, index) => (
            <button
              type="button"
              className={`project-gallery__item project-gallery__item--${index + 1}`}
              key={image.src}
              onClick={() => openGallery(index)}
              aria-label={`Открыть фотографию: ${image.caption}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />

              <span className="project-gallery__caption">
                {image.caption}
              </span>

              <span className="project-gallery__zoom">
                <Maximize2
                  size={19}
                  strokeWidth={1.6}
                />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* LIGHTBOX */}

      {isOpen && activeImage && (
        <div
          className="project-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Просмотр фотографий: ${projectTitle}`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeGallery()
            }
          }}
        >
          {/* CLOSE BUTTON */}

          <button
            ref={closeButtonRef}
            type="button"
            className="project-lightbox__close"
            onClick={closeGallery}
            aria-label="Закрыть галерею"
          >
            <X
              size={25}
              strokeWidth={1.5}
            />
          </button>

          <div className="project-lightbox__content">

            {/* TOP BAR */}

            <div className="project-lightbox__top">
              <span>{projectTitle}</span>

              <span>
                {String(safeActiveIndex + 1).padStart(2, '0')}
                {' / '}
                {String(imageCount).padStart(2, '0')}
              </span>
            </div>

            {/* IMAGE VIEWER */}

            <div className="project-lightbox__stage">

              {imageCount > 1 && (
                <button
                  type="button"
                  className="project-lightbox__arrow project-lightbox__arrow--left"
                  onClick={showPrevious}
                  aria-label="Предыдущая фотография"
                >
                  <ChevronLeft size={28} />
                </button>
              )}

              <figure className="project-lightbox__figure">
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                />

                <figcaption>
                  {activeImage.caption}
                </figcaption>
              </figure>

              {imageCount > 1 && (
                <button
                  type="button"
                  className="project-lightbox__arrow project-lightbox__arrow--right"
                  onClick={showNext}
                  aria-label="Следующая фотография"
                >
                  <ChevronRight size={28} />
                </button>
              )}

            </div>

            {/* FOOTER */}

            <div className="project-lightbox__footer">

              {/* THUMBNAILS: ONLY FOR MULTIPLE IMAGES */}

              {imageCount > 1 && (
                <div className="project-lightbox__thumbnails">
                  {images.map((image, index) => (
                    <button
                      key={image.src}
                      type="button"
                      className={`project-lightbox__thumbnail ${
                        safeActiveIndex === index
                          ? 'project-lightbox__thumbnail--active'
                          : ''
                      }`}
                      onClick={() => setActiveIndex(index)}
                      aria-label={`Показать фотографию ${index + 1}`}
                      aria-current={
                        safeActiveIndex === index
                          ? 'true'
                          : undefined
                      }
                    >
                      <img
                        src={image.src}
                        alt=""
                      />
                    </button>
                  ))}
                </div>
              )}

              <span className="project-lightbox__hint">
                {imageCount > 1
                  ? 'ESC — ЗАКРЫТЬ · ← → — ПЕРЕКЛЮЧИТЬ'
                  : 'ESC — ЗАКРЫТЬ'}
              </span>

            </div>
          </div>
        </div>
      )}
    </>
  )
}
