export default function About() {
  return (
    <div className="space-y-8 animate-fadeUp">
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-soft backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">
          О нас
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">Современный продуктовый подход</h1>
        <p className="mt-3 text-ink/70">
          Мы создаём чистые интерфейсы с фокусом на скорость и эстетику. В основе — React,
          Tailwind, Three.js и продуманные UX-паттерны.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { title: 'Минимализм', text: 'Мы убираем шум и оставляем только то, что важно.' },
          { title: 'Технологичность', text: 'Используем современные библиотеки и анимации.' },
          { title: 'Гибкость', text: 'Компоненты готовы к масштабированию и адаптиву.' },
          { title: '3D-опыт', text: 'Интегрируем лёгкие сцены без перегрузки интерфейса.' },
          { title: 'Данные под контролем', text: 'localStorage + кастомные хуки для сохранения.' },
          { title: 'Чат с ИИ', text: 'Удобный мини-чат для быстрых ответов и экспериментов.' },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white/70 p-5 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

