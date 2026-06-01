import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Header from "./components/Header"
import Home from "./pages/Home"
import Excuses from "./pages/Excuses"
import About from "./pages/About"


function RootLayout() {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100dvh',
    }}>
      <Header />
      <main style={{ flex: 1 }}>   {/* ← this grows to fill all available space */}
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
