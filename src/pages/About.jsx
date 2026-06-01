export default function About() {
    return (
        <div style={{ maxWidth: '640px' }}>
            <h1 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)' }}>About ProcratiTask</h1>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-6)' }}>
                A productivity app for the terminally unproductive.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {[
                    { q: 'What is ProcratiTask?', a: 'ProcratiTask is the leading platform for managing tasks you have no intention of completing. Founded in "someday," incorporated in "later."' },
                    { q: 'Who is this for?', a: 'Anyone who has ever opened a task manager, added three items, then closed the tab and watched TV instead.' },
                    { q: 'How is this different from other tools?', a: 'Most tools guilt you into working. We celebrate the art of strategic delay.' },
                ].map(({ q, a }) => (
                    <div key={q} style={{
                        background: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        padding: 'var(--space-4) var(--space-6)',
                    }}>
                        <h2 style={{ fontSize: 'var(--text-base)', fontWeight: 600, marginBottom: 'var(--space-2)' }}>{q}</h2>
                        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)' }}>{a}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}