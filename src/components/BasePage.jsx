import { useState, useEffect, useMemo } from "react"
import ResponsiveAppBar from "../components/ResponsiveAppBar"
import { Outlet } from "react-router-dom"
import { createTheme, ThemeProvider } from '@mui/material/styles';

const lightTheme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#3594f2' },
        background: { default: '#ffffff' },
    },
});

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: { main: '#7f7f7f' },
        background: { default: '#121212' },
    },
});

function BasePage() {

    const [mode, setMode] = useState(() => {
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
        return 'light'
    })


    const toggleTheme = () => setMode(t => t === 'dark' ? 'light' : 'dark')

    const theme = useMemo(() => (mode === 'light' ? lightTheme : darkTheme), [mode]);


    return (
        <ThemeProvider theme={theme}>
            <div >
                <ResponsiveAppBar onToggleTheme={toggleTheme} theme={theme} mode={mode} />
                <main style={{ maxWidth: '960px', margin: '0 auto', padding: 'var(--space-8) var(--space-4)' }}>
                    <Outlet />
                </main>
            </div>
        </ThemeProvider>
    )
}

export default BasePage