import { useNavigate } from 'react-router-dom'

export default function Home() {
    const navigate = useNavigate()

    const featureList = [
        { emoji: '🧠', title: 'Excuse Generator', desc: 'Professional-grade reasons why today is not the right day.' },
        { emoji: '📊', title: 'Productivity Stats', desc: 'Detailed analytics on how little you have accomplished.' },
    ]

    return (
        <div>
            <h1 >
                Welcome to ProcratiTask
            </h1>
            <p >
                The world's most sophisticated system for organizing tasks you will never do.
            </p>

            <div >
                {featureList.map(({ emoji, title, desc }) => (
                    <div key={title} >
                        <div >{emoji}</div>
                        <h2 >{title}</h2>
                        <p >{desc}</p>
                    </div>
                ))}
            </div>

            <button
                onClick={() => navigate('/excuses')}
            >
                Start Procrastinating Professionally →
            </button>
        </div>
    )
}