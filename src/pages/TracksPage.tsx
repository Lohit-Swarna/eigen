import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { recordId, tracks } from '../data/tracks'
import { useProgress } from '../lib/progress'
import { Footer } from './Home'

export default function TracksPage() {
  useEffect(() => {
    document.title = 'Language tracks · Manifold'
  }, [])
  const rec = useProgress((s) => s.lessons)
  const open = tracks.filter((t) => t.status === 'open')
  const planned = tracks.filter((t) => t.status === 'planned')
  return (
    <>
      <div className="frame">
        <section className="masthead tracks-mast" aria-labelledby="tracks-h">
          <div>
            <span className="label">Language tracks</span>
            <h1 id="tracks-h">
              Learn a language by <em>watching it work</em>.
            </h1>
          </div>
          <div className="tracks-lede">
            <p>Each lesson starts from a real situation (a ticket counter, a payments ledger, a delivery app), draws what the language does with it, and ends with problems checked right here in the page.</p>
            <p className="label">Separate from the book. New lessons are added over time.</p>
          </div>
        </section>
        <section className="section">
          <div className="track-grid">
            {open.map((t) => {
              const done = t.lessons.filter((l) => rec[recordId(t.id, l.id)]?.completed).length
              return (
                <Link key={t.id} to={`/track/${t.id}`} className="track-card">
                  <div className="track-name">{t.name}</div>
                  <p>{t.tagline}</p>
                  <div className="track-meta">
                    <span>{t.lessons.length} lessons</span>
                    <span>{t.run === 'live' ? 'runs in the page' : 'stepped through'}</span>
                    {done > 0 && <span className="signal">{done} finished</span>}
                  </div>
                  <div className="track-bar" aria-hidden="true">
                    <span style={{ width: `${t.lessons.length ? (done / t.lessons.length) * 100 : 0}%` }} />
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
        {planned.length > 0 && (
          <section className="section" aria-labelledby="planned-h">
            <div className="section-head">
              <h2 id="planned-h">Coming next</h2>
              <p>Tracks being prepared, in rough order.</p>
            </div>
            <ol className="toc">
              {planned.map((t, i) => (
                <li key={t.id}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="t">
                    {t.name}: {t.tagline}
                  </span>
                  <span className="leader" aria-hidden="true" />
                  <span className="s">In preparation</span>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
      <Footer />
    </>
  )
}
