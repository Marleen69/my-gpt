import { useState } from 'react'

export default function DataForm({ onAdd }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue('')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Введите заметку или идею..."
          className="h-28 flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-accent focus:bg-white focus:shadow-[0_0_0_4px_rgba(124,58,237,0.12)]"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-xl bg-ink px-5 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-black disabled:opacity-50"
        >
          Сохранить
        </button>
      </div>
    </form>
  )
}

