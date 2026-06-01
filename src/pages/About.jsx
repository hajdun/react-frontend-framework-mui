export default function About() {
    return (
        <div >
            <h1 >About ProcratiTask</h1>
            <p >
                A productivity app for the terminally unproductive.
            </p>

            <div >
                {[
                    { q: 'What is ProcratiTask?', a: 'ProcratiTask is the leading platform for managing tasks you have no intention of completing. Founded in "someday," incorporated in "later."' },
                    { q: 'Who is this for?', a: 'Anyone who has ever opened a task manager, added three items, then closed the tab and watched TV instead.' },
                    { q: 'How is this different from other tools?', a: 'Most tools guilt you into working. We celebrate the art of strategic delay.' },
                ].map(({ q, a }) => (
                    <div key={q} >
                        <h2 >{q}</h2>
                        <p >{a}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}