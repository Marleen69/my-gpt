import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Support from './pages/Support.jsx'
import About from './pages/About.jsx'
import AIChat from './pages/AIChat.jsx'

const navItems = [
  { to: '/', label: 'Главная' },
  { to: '/support', label: 'Поддержка' },
  { to: '/about', label: 'О нас' },
  { to: '/ai-chat', label: 'ИИ Чат' },
]

function App() {
  return (
    <Router>
      <div className="min-h-screen text-ink">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <NavLink
              to="/"
              className="text-lg font-semibold tracking-tight text-ink"
            >
              Minimal<span className="text-accent">Flow</span>
            </NavLink>
            <nav className="flex gap-2 text-sm font-medium">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 transition-all ${
                      isActive
                        ? 'bg-ink text-white shadow-soft'
                        : 'text-ink/70 hover:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-16 pt-10 lg:pt-14">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/support" element={<Support />} />
            <Route path="/about" element={<About />} />
            <Route path="/ai-chat" element={<AIChat />} />
          </Routes>
        </main>

        <footer className="border-t border-slate-200 bg-white/70">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-5 text-sm text-ink/70">
            <span>Минималистичный опыт · React + Three.js</span>
            <span>Создано для демо GPT</span>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App
