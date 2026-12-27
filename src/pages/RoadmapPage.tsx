import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { chapters } from '../data/curriculum'
import { phases } from '../data/roadmap'
import { Footer } from './Home'

export default function RoadmapPage() {
  useEffect(() => {
    document.title = 'Roadmap · Manifold'
  }, [])
  return (
    <>
      <div className="doc">
        <h1>
          The <span className="grad-text">roadmap</span>
        </h1>
        <p>
          Manifold grows continuously, one chapter at a time. Every chapter on the <Link to="/">map</Link> is planned in advance with its prerequisites and textbook foundations, so new chapters slot into an existing structure. The roadmap never really ends: {chapters.length} chapters are mapped today, and the map keeps expanding.
        </p>
        {phases.map((p) => (
          <div className="phase" key={p.id}>
            <span className={'chip ' + (p.status === 'done' ? 'status-live' : p.status === 'active' ? 'status-next' : '')}>
              {p.id} · {p.status === 'done' ? 'Done' : p.status === 'active' ? 'In progress' : 'Upcoming'}
            </span>
            <h3 style={{ marginTop: 10 }}>{p.title}</h3>
            <p style={{ margin: '0 0 8px' }}>{p.goal}</p>
            <ul style={{ margin: 0 }}>
              {p.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
        <h2>Design principles</h2>
        <ul>
          <li>
            <strong>Story before symbols.</strong> Every chapter opens with a scene, then plays, then formalises.
          </li>
          <li>
            <strong>Honest simulations.</strong> What you see is computed live from tested code, never faked.
          </li>
          <li>
            <strong>Original explanations.</strong> Textbooks are foundations and further reading; no text or figures are copied.
          </li>
          <li>
            <strong>Works for everyone.</strong> Text alternatives for every scene, keyboard access, reduced-motion support and a lite mode for weaker devices.
          </li>
        </ul>
      </div>
      <Footer />
    </>
  )
}
