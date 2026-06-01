import { useState } from 'react'

const EXCUSES = [
    "Mercury is in retrograde and my productivity algorithm is recalibrating.",
    "I work best under pressure, and I don't feel enough pressure yet.",
    "I need to finish reorganizing my desktop icons first.",
    "My coffee isn't the right temperature for deep focus.",
    "I'm waiting for a sign from the universe, and it hasn't arrived yet.",
    "I'll do it after this one more YouTube video. Or the next one.",
    "My chair isn't ergonomically optimized for this specific task.",
    "The task deserves my full attention, which I'll have next Monday.",
    "I read an article that said multitasking is bad, so I'm doing nothing instead.",
    "I need to research the optimal way to start before I can begin.",
]

export default function Excuses() {
    const [excuse, setExcuse] = useState(null)
    const [copied, setCopied] = useState(false)

    const generate = () => {
        const random = EXCUSES[Math.floor(Math.random() * EXCUSES.length)]
        setExcuse(random)
        setCopied(false)
    }

    const copy = () => {
        navigator.clipboard.writeText(excuse)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div>
            <h1 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)' }}>Excuse Generator</h1>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-8)' }}>
                Professionally crafted reasons to delay any task. For personal use only.
            </p>

            <button
                onClick={generate}
                style={{
                    background: 'var(--color-primary)',
                    color: '#fff',
                    padding: 'var(--space-3) var(--space-6)',
                    borderRadius: 'var(--radius-md)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 500,
                    marginBottom: 'var(--space-6)',
                    display: 'block',
                }}
                onMouseOver={e => e.currentTarget.style.background = 'var(--color-primary-hover)'}
                onMouseOut={e => e.currentTarget.style.background = 'var(--color-primary)'}
            >
                Generate Excuse
            </button>

            {excuse && (
                <div style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-lg)',
                    padding: 'var(--space-6)',
                    boxShadow: 'var(--shadow-md)',
                    marginBottom: 'var(--space-4)',
                }}>
                    <p style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-4)' }}>"{excuse}"</p>
                    <button
                        onClick={copy}
                        style={{
                            border: '1px solid var(--color-border)',
                            padding: 'var(--space-2) var(--space-4)',
                            borderRadius: 'var(--radius-md)',
                            fontSize: 'var(--text-xs)',
                            color: copied ? 'var(--color-primary)' : 'var(--color-text-muted)',
                            background: 'var(--color-surface-offset)',
                        }}
                    >
                        {copied ? 'Copied!' : 'Copy to clipboard'}
                    </button>
                </div>
            )}
        </div>
    )
}