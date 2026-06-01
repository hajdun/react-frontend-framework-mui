import { Routes, Route } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Tasks from './pages/Tasks.jsx'
import Excuses from './pages/Excuses.jsx'
import About from './pages/About.jsx'

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
    return 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <>
      <Header theme={theme} onToggleTheme={toggleTheme} />
      <main style={{ maxWidth: '960px', margin: '0 auto', padding: 'var(--space-8) var(--space-4)' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/excuses" element={<Excuses />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
    </>
  )
}