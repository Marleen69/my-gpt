import GPTInput from '../components/GPTInput.jsx'

export default function AIChat() {
  return (
    <div className="space-y-8 animate-fadeUp">
      <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-soft backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink/60">
          ИИ Чат
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-ink">Мини-чат с GPT</h1>
        <p className="mt-3 text-ink/70">
          Отправьте вопрос и получите быстрый ответ. Сейчас подключён демонстрационный
          обработчик, который можно заменить на реальный API.
        </p>
      </div>
      <GPTInput />
    </div>
  )
}

