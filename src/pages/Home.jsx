import { useNavigate } from 'react-router-dom'

export default function Home() {
    const navigate = useNavigate()

    return (
        <div>
            <h1 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)' }}>
                Welcome to ProcratiTask
            </h1>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-8)' }}>
                The world's most sophisticated system for organizing tasks you will never do.
            </p>

            <div style={{ display: 'grid', gap: 'var(--space-4)', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', marginBottom: 'var(--space-8)' }}>
                {[
                    { emoji: '📋', title: 'Task Queue', desc: 'Add tasks and watch them age gracefully like fine cheese.' },
                    { emoji: '🧠', title: 'Excuse Generator', desc: 'Professional-grade reasons why today is not the right day.' },
                    { emoji: '📊', title: 'Productivity Stats', desc: 'Detailed analytics on how little you have accomplished.' },
                ].map(({ emoji, title, desc }) => (
                    <div key={title} style={{
                        background: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-lg)',
                        padding: 'var(--space-6)',
                        boxShadow: 'var(--shadow-sm)',
                    }}>
                        <div style={{ fontSize: '1.5rem', marginBottom: 'var(--space-3)' }}>{emoji}</div>
                        <h2 style={{ fontSize: 'var(--text-lg)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>{title}</h2>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{desc}</p>
                    </div>
                ))}
            </div>

            <button
                onClick={() => navigate('/tasks')}
                style={{
                    background: 'var(--color-primary)',
                    color: '#fff',
                    padding: 'var(--space-3) var(--space-6)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 500,
                }}
                onMouseOver={e => e.currentTarget.style.background = 'var(--color-primary-hover)'}
                onMouseOut={e => e.currentTarget.style.background = 'var(--color-primary)'}
            >
                Start Procrastinating Professionally →
            </button>
        </div>
    )
}