import { useState } from 'react'
import Button from '@mui/material/Button';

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
    "I accidentally joined a flash mob on my way to work. They were rehearsing a rather complex routine involving synchronized coffee brewing, and I got swept up in the creative chaos. It was very invigorating, but slightly delayed my commute.",
    "My car's GPS developed a sudden passion for amateur cartography and insisted on rerouting me through the scenic route, which apparently included a detour through a field of very opinionated alpacas. They had strong feelings about rush hour traffic.",
    "I was abducted by a flock of pigeons who mistook my shiny briefcase for a giant, portable breadcrumb dispenser. Negotiating my release involved a lot of flapping and a surprisingly detailed discussion about the optimal angle for scavenging.",
    "My dog ate my laptop."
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
            <h1 >Excuse Generator</h1>
            <p >
                Professionally crafted reasons to delay any task. For personal use only.
            </p>

            <Button variant="contained"
                onClick={generate}
            >
                Generate Excuse
            </Button>

            {excuse && (
                <div >
                    <p >"{excuse}"</p>
                    <Button variant="contained"
                        onClick={copy}

                    >
                        {copied ? 'Copied!' : 'Copy to clipboard'}
                    </Button>
                </div>
            )}
        </div>
    )
}