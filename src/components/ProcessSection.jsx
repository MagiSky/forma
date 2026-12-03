
const steps = [
  {
    number: '01',
    title: 'Знакомство',
    description:
      'Обсуждаем ваши пожелания, задачи, образ жизни и особенности будущего пространства.',
  },
  {
    number: '02',
    title: 'Концепция',
    description:
      'Формируем направление проекта, планировочные решения и визуальную идею.',
  },
  {
    number: '03',
    title: 'Проектирование',
    description:
      'Подготавливаем чертежи, спецификации, визуализации и необходимые материалы.',
  },
  {
    number: '04',
    title: 'Реализация',
    description:
      'Сопровождаем воплощение проекта и помогаем сохранить целостность первоначальной идеи.',
  },
]

export default function ProcessSection() {
  return (
    <section className="process-section">
      <div className="container">
        <div className="process-section__heading">
          <div>
            <p className="eyebrow process-section__label">
              05 / ПРОЦЕСС
            </p>

            <h2 className="process-section__title">
              От замысла
              <br />
              к результату.
            </h2>
          </div>

          <p className="process-section__intro">
            Прозрачный процесс работы позволяет
            двигаться последовательно и сохранять
            внимание к каждой детали.
          </p>
        </div>

        <div className="process-grid">
          {steps.map((step) => (
            <article
              className="process-step"
              key={step.number}
            >
              <span className="process-step__number">
                {step.number}
              </span>

              <h3 className="process-step__title">
                {step.title}
              </h3>

              <p className="process-step__description">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
