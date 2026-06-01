import { useState, useEffect, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Header from "./components/Header"
import Home from "./pages/Home"
import Excuses from "./pages/Excuses"
import About from "./pages/About"


function RootLayout() {

  const [theme, setTheme] = useState(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
    return 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark')


  return (
    <div >
      <Header onToggleTheme={toggleTheme} theme={theme} />
      <main style={{ maxWidth: '960px', margin: '0 auto', padding: 'var(--space-8) var(--space-4)' }}>
        <Outlet />
      </main>
    </div>
  )
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,   // ← wraps everything
    children: [
      { index: true, element: <Home /> },
      { path: '/', element: <Home /> },
      { path: '/excuses', element: <Excuses /> },
      { path: '/about', element: <About /> }]
  },
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
