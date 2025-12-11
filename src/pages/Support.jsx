export default function Support() {
  return (
    <div className="space-y-8 animate-fadeUp">
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-soft backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">
          Поддержка
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">Мы рядом, чтобы помочь</h1>
        <p className="mt-3 text-ink/70">
          Опишите проблему или идею — мы ответим так же внимательно, как ИИ на соседней
          странице. Здесь может быть интеграция с формой тикетов или email.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          { title: 'Быстрый старт', text: 'Проверка подключения, установка и базовые FAQ.' },
          { title: 'Живой контакт', text: 'Свяжитесь по почте или в чате для приоритетной помощи.' },
          { title: 'Обновления', text: 'Узнайте о свежих релизах и новых функциях интерфейса.' },
          { title: 'Гайды', text: 'Сборник практик по работе с 3D, анимациями и хранением данных.' },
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

