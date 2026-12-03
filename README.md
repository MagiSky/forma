# FORMA — Architecture & Interior Design

🌐 **[Открыть сайт FORMA](https://magisky.github.io/forma/)**

**FORMA** — концептуальный многостраничный сайт архитектурного бюро. Проект создан как демонстрационная работа для портфолио веб-разработчика: он показывает, как может выглядеть сайт студии, которая занимается архитектурным проектированием и дизайном интерьеров.

> FORMA — вымышленная концепция. Представленные интерьерные работы являются демонстрационными концепциями, а не подтверждёнными коммерческими заказами или реализованными объектами.

[Русская версия](#о-проекте) · [English](#english)

## О проекте

Сайт объединяет редакционный визуальный стиль, крупную интерьерную фотографию, спокойную типографику и адаптивную компоновку. Основная задача интерфейса — представить концепцию бюро, показать каталог интерьерных работ и дать посетителю возможность изучить каждую концепцию отдельно.

### Разделы сайта

- **Главная:** полноэкранный первый экран, подход бюро, избранные проекты, направления работы и этапы процесса.
- **Проекты:** каталог из 16 самостоятельных интерьерных концепций с фильтрами по типу пространства — гостиные, спальни и кухни.
- **Страница проекта:** название, описание идеи, характеристики и ключевые решения. Изображения открываются в полноэкранном просмотре; переключение доступно, когда для проекта добавлено несколько изображений.
- **Услуги:** дизайн интерьера, архитектурное проектирование, 3D-визуализация и авторский надзор.
- **О бюро:** философия, подход к материалам и основные принципы проектирования.
- **Контакты:** демонстрационная форма с проверкой введённых данных на стороне браузера.

### Функциональность

- Клиентская маршрутизация между страницами.
- Фильтрация каталога проектов по категориям.
- Динамическое формирование карточек и детальных страниц из общего набора данных.
- Полноэкранный просмотр изображений, закрытие по `Escape` и переключение клавишами `←` / `→`, когда доступно несколько изображений.
- Закреплённая навигация с отдельным состоянием для главной страницы и внутренних разделов.
- Адаптивная вёрстка для настольных экранов, планшетов и смартфонов.
- Клиентская проверка полей демонстрационной контактной формы.

**Ограничения демонстрационной версии:** сайт статический. Форма контактов не отправляет и не сохраняет заявки. Backend, база данных, авторизация и административная панель не входят в проект.

## Технологии

- React
- JavaScript (ES modules)
- Vite
- React Router (`HashRouter`)
- CSS — собственная дизайн-система на CSS-переменных и адаптивных правилах
- Lucide React — иконки
- Cormorant Garamond и Manrope — типографика
- ESLint — статический анализ кода
- GitHub Actions и GitHub Pages — сборка и публикация демонстрационной версии

## Локальный запуск

Требуется установленный Node.js и npm.

```bash
npm install
npm run dev
```

Vite выведет локальный адрес в терминале.

### Проверка проекта

```bash
npm run lint
npm run build
npm run preview
```

Production-сборка создаётся в каталоге `dist/`.

## Публикация на GitHub Pages

Проект настроен для публикации в репозитории `forma` по адресу вида `https://<username>.github.io/forma/`.

1. В `vite.config.js` указан `base: '/forma/'`.
2. В настройках репозитория GitHub Pages выберите **Settings → Pages → Source → GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` устанавливает зависимости, выполняет `npm run build` и публикует каталог `dist/`.
4. Каждый push в ветку `main` запускает новую сборку и публикацию.

Если репозиторий называется иначе, значение `base` в `vite.config.js` и путь публикации нужно изменить соответственно.

## Структура проекта

```text
public/
  images/
    hero/
    projects/
    services/
    about/
src/
  components/
  data/
  pages/
  styles/
  App.jsx
  main.jsx
.github/
  workflows/
    deploy.yml
```

## Контент и права использования

Фотографии и визуальные материалы должны использоваться с соблюдением условий лицензий и требований авторов. Концептуальные названия и описания в каталоге созданы для демонстрации интерфейса и не подтверждают факт выполнения реальных архитектурных или интерьерных работ.

---

## English

FORMA is a concept website for a fictional architecture and interior design studio. It was built as a web-development portfolio project to demonstrate a polished multi-page interface, responsive layouts, project filtering, reusable React components and image viewing.

### Main features

- Responsive home page with an editorial hero section.
- Portfolio catalog with 16 independent interior concepts and category filters.
- Individual project detail pages generated from structured data.
- Full-screen image viewer with keyboard controls when multiple images are available.
- Services, studio concept and contact pages.
- Client-side validation in a demo contact form.
- GitHub Actions workflow for building and deploying the static site to GitHub Pages.

### Tech stack

React, JavaScript, Vite, React Router, CSS, Lucide React and ESLint.

### Demo limitations

FORMA is a static front-end demo. The contact form does not submit or store data. There is no backend, database, authentication or admin panel. All studio and project content is fictional and presented for demonstration purposes only.
