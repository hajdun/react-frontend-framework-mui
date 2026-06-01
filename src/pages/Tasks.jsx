import { useState } from 'react'

const SAMPLE_TASKS = [
    { id: 1, text: 'Reply to that email from 3 weeks ago', age: 21, done: false },
    { id: 2, text: 'Fix the bug that only happens on Tuesdays', age: 7, done: false },
    { id: 3, text: 'Read the 47 unread articles I bookmarked', age: 90, done: false },
    { id: 4, text: 'Actually start the thesis introduction', age: 14, done: false },
]

export default function Tasks() {
    const [tasks, setTasks] = useState(SAMPLE_TASKS)
    const [input, setInput] = useState('')

    const addTask = () => {
        if (!input.trim()) return
        setTasks(t => [...t, { id: Date.now(), text: input.trim(), age: 0, done: false }])
        setInput('')
    }

    const toggleDone = (id) => setTasks(t => t.map(task => task.id === id ? { ...task, done: !task.done } : task))
    const deleteTask = (id) => setTasks(t => t.filter(task => task.id !== id))

    return (
        <div>
            <h1 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-2)' }}>My Tasks</h1>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-6)' }}>
                {tasks.filter(t => !t.done).length} tasks patiently waiting for your attention.
            </p>

            <div style={{ display: 'flex', gap: 'var(--space-2)', marginBottom: 'var(--space-6)' }}>
                <input
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && addTask()}
                    placeholder="Add a task you won't do..."
                    style={{
                        flex: 1,
                        padding: 'var(--space-3) var(--space-4)',
                        background: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-text)',
                        outline: 'none',
                    }}
                />
                <button
                    onClick={addTask}
                    style={{
                        background: 'var(--color-primary)',
                        color: '#fff',
                        padding: 'var(--space-3) var(--space-4)',
                        borderRadius: 'var(--radius-md)',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 500,
                    }}
                >
                    Add
                </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                {tasks.map(task => (
                    <div key={task.id} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-3)',
                        padding: 'var(--space-4)',
                        background: 'var(--color-surface)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        boxShadow: 'var(--shadow-sm)',
                        opacity: task.done ? 0.5 : 1,
                    }}>
                        <input
                            type="checkbox"
                            checked={task.done}
                            onChange={() => toggleDone(task.id)}
                            style={{ width: '16px', height: '16px', accentColor: 'var(--color-primary)', flexShrink: 0 }}
                        />
                        <span style={{
                            flex: 1,
                            fontSize: 'var(--text-sm)',
                            textDecoration: task.done ? 'line-through' : 'none',
                            color: task.done ? 'var(--color-text-muted)' : 'var(--color-text)',
                        }}>
                            {task.text}
                        </span>
                        {task.age > 0 && (
                            <span style={{
                                fontSize: 'var(--text-xs)',
                                color: task.age > 30 ? '#bb653b' : 'var(--color-text-faint)',
                                background: task.age > 30 ? 'oklch(from #bb653b l c h / 0.1)' : 'var(--color-surface-offset)',
                                padding: 'var(--space-1) var(--space-2)',
                                borderRadius: 'var(--radius-full)',
                                whiteSpace: 'nowrap',
                            }}>
                                {task.age}d old
                            </span>
                        )}
                        <button
                            onClick={() => deleteTask(task.id)}
                            aria-label="Delete task"
                            style={{ color: 'var(--color-text-faint)', fontSize: 'var(--text-sm)', padding: 'var(--space-1)' }}
                        >
                            ✕
                        </button>
                    </div>
                ))}
            </div>

            {tasks.length === 0 && (
                <div style={{ textAlign: 'center', padding: 'var(--space-16)', color: 'var(--color-text-muted)' }}>
                    <div style={{ fontSize: '2rem', marginBottom: 'var(--space-3)' }}>🎉</div>
                    <p>No tasks! Either you finished everything, or you deleted them. Both are valid.</p>
                </div>
            )}
        </div>
    )
}