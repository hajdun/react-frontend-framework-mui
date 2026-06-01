import { useState, useEffect, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import Header from "./components/Header"
import Home from "./pages/Home"
import Excuses from "./pages/Excuses"
import About from "./pages/About"
import BasePage from "./components/BasePage"


const router = createBrowserRouter([
  {
    path: '/',
    element: <BasePage />,   // ← wraps everything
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
