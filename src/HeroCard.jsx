import { useEffect, useState } from 'react'
import { Icon } from './art.jsx'

const LOG = [1042, 1041, 1040]
const STEPS = 3

// The animated "order comes in, everything happens" card on the home page.
export default function HeroCard({ card }) {
  // step: -1 = idle, 0..2 = running that step, 3 = all done
  const [step, setStep] = useState(-1)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setStep(STEPS); return }
    const wait = step === -1 ? 900 : step < STEPS ? 1200 : 3200
    const t = setTimeout(() => setStep(step === STEPS ? -1 : step + 1), wait)
    return () => clearTimeout(t)
  }, [step])

  return (
    <div className="hero-card" aria-hidden="true">
      <p className="hc-title"><Icon name="flow" />{card.title}</p>
      <ol className="flow">
        {card.flow.map((label, i) => (
          <li key={i} className={step > i ? 'done' : step === i ? 'active' : ''}>
            <span className="node-ico">{step > i ? '✓' : ''}</span>
            {label}
          </li>
        ))}
      </ol>
      <div className="feed">
        {LOG.map((id) => (
          <div key={id} className="feed-row">
            <span className="feed-ok">✓</span>
            <span className="feed-text">{card.order(id)}</span>
            <span className="feed-tags">{card.tags.map((g) => <em key={g}>{g}</em>)}</span>
          </div>
        ))}
      </div>
      <p className="hc-note"><span className="ok" /> {card.note}</p>
    </div>
  )
}
