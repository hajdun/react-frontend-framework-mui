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
        <header style={{
            background: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            position: 'sticky',
            top: 0,
            zIndex: 100,
        }}>
            <div style={{
                maxWidth: '960px',
                margin: '0 auto',
                padding: 'var(--space-3) var(--space-4)',
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-6)',
            }}>
                <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontWeight: 600, fontSize: 'var(--text-sm)' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-label="ProcratiTask logo">
                        <circle cx="12" cy="12" r="10" stroke="var(--color-primary)" strokeWidth="2" />
                        <path d="M12 7v5l3 3" stroke="var(--color-primary)" strokeWidth="2" strokeLinecap="round" />
                        <path d="M8 17l1-1" stroke="var(--color-text-muted)" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    ProcratiTask
                </NavLink>

                <nav style={{ display: 'flex', gap: 'var(--space-1)', flex: 1 }}>
                    {[
                        { to: '/', label: 'Home', end: true },
                        { to: '/tasks', label: 'My Tasks' },
                        { to: '/excuses', label: 'Excuses' },
                        { to: '/about', label: 'About' },
                    ].map(({ to, label, end }) => (
                        <NavLink
                            key={to}
                            to={to}
                            end={end}
                            style={({ isActive }) => ({
                                padding: 'var(--space-1) var(--space-3)',
                                borderRadius: 'var(--radius-md)',
                                fontSize: 'var(--text-sm)',
                                color: isActive ? 'var(--color-primary)' : 'var(--color-text-muted)',
                                background: isActive ? 'oklch(from var(--color-primary) l c h / 0.08)' : 'transparent',
                                fontWeight: isActive ? 500 : 400,
                            })}
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <button
                    onClick={onToggleTheme}
                    aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '36px',
                        height: '36px',
                        borderRadius: 'var(--radius-md)',
                        color: 'var(--color-text-muted)',
                        flexShrink: 0,
                    }}
                >
                    {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
                </button>
            </div>
        </header>
    )
}