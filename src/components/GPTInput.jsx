import { useState } from 'react'
import { sendToAI } from '../utils/fakeApi.js'

export default function GPTInput() {
  const [prompt, setPrompt] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    const trimmed = prompt.trim()
    if (!trimmed || loading) return

    const userMessage = { id: Date.now(), role: 'user', content: trimmed }
    setMessages((prev) => [...prev, userMessage])
    setPrompt('')
    setLoading(true)

    try {
      const reply = await sendToAI(trimmed)
      const aiMessage = { id: Date.now() + 1, role: 'assistant', content: reply }
      setMessages((prev) => [...prev, aiMessage])
    } catch (error) {
      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: 'Не удалось получить ответ. Попробуйте ещё раз.',
      }
      setMessages((prev) => [...prev, aiMessage])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.metaKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-soft backdrop-blur">
      <div className="flex flex-col gap-4">
        <label className="text-sm font-semibold text-ink/80">
          Вопрос для ИИ
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Сформулируйте задачу, идею или запрос..."
          className="min-h-[140px] rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-accent focus:bg-white focus:shadow-[0_0_0_4px_rgba(124,58,237,0.12)]"
        />
        <div className="flex items-center justify-between">
          <p className="text-xs text-ink/60">
            ⏎ + ⌘ (Ctrl) — отправка. Ответ симулирован.
          </p>
          <button
            type="button"
            onClick={handleSend}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-accent/90 disabled:opacity-60"
          >
            {loading ? 'Отправка...' : 'Отправить ИИ'}
          </button>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3">
        {messages.length === 0 && (
          <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-6 text-center text-sm text-ink/60">
            Пока нет сообщений. Задайте первый вопрос.
          </div>
        )}
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-xl px-4 py-3 text-sm shadow-sm transition ${
              msg.role === 'user'
                ? 'bg-ink text-white'
                : 'bg-slate-50 text-ink border border-slate-200'
            }`}
          >
            <div className="mb-1 text-xs uppercase tracking-wide opacity-70">
              {msg.role === 'user' ? 'Вопрос' : 'Ответ ИИ'}
            </div>
            <div className="leading-relaxed">{msg.content}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

