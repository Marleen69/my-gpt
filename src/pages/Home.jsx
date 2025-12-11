import { Link } from 'react-router-dom'
import MinimalScene from '../3d/MinimalScene.jsx'
import DataForm from '../components/DataForm.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export default function Home() {
  const [entries, setEntries] = useLocalStorage('userEntries', [])

  const handleAddEntry = (text) => {
    const item = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now(),
      text,
      createdAt: new Date().toISOString(),
    }
    setEntries((prev) => [item, ...prev])
  }

  return (
    <div className="space-y-14 lg:space-y-16 animate-fadeUp">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-ink/70 shadow-soft">
            Минимализм · 3D · GPT
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
            Чистый интерфейс с лёгкими анимациями и живой 3D-сценой.
          </h1>
          <p className="text-lg text-ink/70">
            Реактивные страницы, плавная навигация, сохранение заметок и отдельный
            GPT-чат в одном месте.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/ai-chat"
              className="inline-flex items-center justify-center rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-black"
            >
              Перейти в ИИ Чат
            </Link>
            <a
              href="#notes"
              className="inline-flex items-center justify-center rounded-xl border border-ink/10 bg-white px-5 py-3 text-sm font-semibold text-ink/80 shadow-soft transition hover:-translate-y-0.5 hover:border-ink/20 hover:text-ink"
            >
              Сохранить заметку
            </a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-6 rounded-[32px] bg-gradient-to-br from-accent/10 via-white to-cyan-100 blur-2xl" />
          <div className="relative">
            <MinimalScene />
          </div>
        </div>
      </section>

      <section className="grid gap-8 rounded-3xl bg-white/70 p-8 shadow-soft backdrop-blur lg:grid-cols-3">
        {[
          { title: 'Плавная маршрутизация', text: 'React Router с плавными переходами между страницами.' },
          { title: 'Хранение локальных данных', text: 'localStorage сохраняет заметки даже после перезагрузки.' },
          { title: 'UI на Tailwind', text: 'Современный clean UI, адаптив и лёгкие тени.' },
        ].map((item) => (
          <div key={item.title} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
            <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
            <p className="mt-2 text-sm text-ink/70">{item.text}</p>
          </div>
        ))}
      </section>

      <section id="notes" className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">
              Ваши данные
            </p>
            <h2 className="text-2xl font-semibold text-ink">Форма ввода и карточки</h2>
          </div>
          <span className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
            localStorage
          </span>
        </div>

        <DataForm onAdd={handleAddEntry} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {entries.length === 0 && (
            <div className="col-span-full rounded-2xl border border-dashed border-slate-200 bg-white/70 p-8 text-center text-ink/60 shadow-sm">
              Начните с добавления первой карточки — данные сохранятся автоматически.
            </div>
          )}
          {entries.map((entry) => (
            <article
              key={entry.id}
              className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="text-sm text-ink/60">
                {new Date(entry.createdAt).toLocaleString()}
              </div>
              <p className="text-base leading-relaxed text-ink">{entry.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}

