import { NavLink } from 'react-router-dom'

const SunIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="5" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
)

const MoonIcon = () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
)

export default function Header({ theme, onToggleTheme }) {
    return (
        <header >
            <div >
                <NavLink to="/" >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="ProcratiTask logo">
                        <circle cx="12" cy="12" r="10" stroke="var(--color-primary)" strokeWidth="2" />
                        <path d="M12 7v5l3 3" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" />
                        <path d="M8 17l1-1" stroke="var(--color-text-muted)" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    ProcratiTask
                </NavLink>

                <nav >
                    {[
                        { to: '/', label: 'Home', end: true },
                        { to: '/excuses', label: 'Excuses' },
                        { to: '/about', label: 'About' },
                    ].map(({ to, label, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}

                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <button
                    onClick={onToggleTheme}
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}

                >
                    {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                </button>
            </div>
        </header>
    )
}