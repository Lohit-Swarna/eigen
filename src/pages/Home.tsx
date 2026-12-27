import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Stage } from '../components/Stage'
import { KnowledgeMap, type MapSelection } from '../components/KnowledgeMap'
import { ChapterArt } from '../components/ChapterArt'
import { chapterById, chapters, liveChapters, subjectById, subjects } from '../data/curriculum'
import { useQuality } from '../lib/quality'

function SelectionPanel({ selection, onClose }: { selection: MapSelection; onClose: () => void }) {
  const navigate = useNavigate()
  if (!selection) return null
  if (selection.kind === 'subject') {
    const s = subjectById(selection.id)
    const list = chapters.filter((c) => c.subject === s.id)
    const live = list.filter((c) => c.status === 'live').length
    return (
      <aside className="map-panel" aria-live="polite">
        <button className="close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <span className="chip">
          <span className="dot" style={{ background: s.color }} /> {live} of {list.length} chapters live
        </span>
        <h3>{s.name}</h3>
        <p>{s.tagline}</p>
        <ul>
          {list.map((c) => (
            <li key={c.id}>
              {c.status === 'live' ? (
                <button onClick={() => navigate(`/chapter/${c.id}`)}>{c.title} →</button>
              ) : (
                <span style={{ color: 'var(--text-2)' }}>{c.title}</span>
              )}
              <span className={'chip ' + (c.status === 'live' ? 'status-live' : c.status === 'next' ? 'status-next' : '')}>{c.status === 'live' ? 'Live' : c.status === 'next' ? 'Next up' : 'Planned'}</span>
            </li>
          ))}
        </ul>
      </aside>
    )
  }
  const ch = chapterById(selection.id)!
  const s = subjectById(ch.subject)
  return (
    <aside className="map-panel" aria-live="polite">
      <button className="close" onClick={onClose} aria-label="Close">
        ×
      </button>
      <span className="chip">
        <span className="dot" style={{ background: s.color }} /> {s.name}
      </span>{' '}
      <span className={'chip ' + (ch.status === 'live' ? 'status-live' : ch.status === 'next' ? 'status-next' : '')}>{ch.status === 'live' ? 'Live' : ch.status === 'next' ? 'Next up' : 'Planned'}</span>
      <h3>{ch.title}</h3>
      <p>{ch.summary}</p>
      {ch.prerequisites.length > 0 && (
        <p style={{ fontSize: 13.5 }}>Builds on: {ch.prerequisites.map((p) => chapterById(p)?.title).filter(Boolean).join(' · ')}</p>
      )}
      {ch.status === 'live' ? (
        <Link className="btn primary small" to={`/chapter/${ch.id}`}>
          Enter chapter →
        </Link>
      ) : (
        <p style={{ fontSize: 13.5, margin: 0 }}>This chapter is on the roadmap and hasn't been built yet.</p>
      )}
    </aside>
  )
}

export function Home() {
  const [selection, setSelection] = useState<MapSelection>(null)
  const webgl = useQuality((s) => s.webgl)
  const live = liveChapters()
  useEffect(() => {
    document.title = 'Manifold · A visual university for data science and AI'
  }, [])
  return (
    <>
      <section className="hero" aria-label="Knowledge map">
        <div className="hero-canvas">
          {webgl ? (
            <Stage label="A 3D galaxy of subjects and chapters. Use the curriculum list below for a text version." camera={{ position: [0, 9, 24], fov: 50 }} bloom={1.1}>
              <KnowledgeMap selection={selection} onSelect={setSelection} />
            </Stage>
          ) : (
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(80% 60% at 60% 40%, #1a1440, #05060b)' }} />
          )}
        </div>
        <div className="hero-overlay" style={{ opacity: selection ? 0.25 : 1, transition: 'opacity .4s' }}>
          <div className="hero-kicker">A visual university for data science & AI</div>
          <h1>
            See the <span className="grad-text">shape</span> of ideas.
          </h1>
          <p className="lede">
            Manifold teaches statistics, machine learning, deep learning and generative AI as places you can walk around: cinematic 3D scenes, live simulations and stories that turn equations into intuition.
          </p>
          <div className="hero-cta">
            <Link className="btn primary" to="/chapter/gradient-descent">
              Start with gradient descent →
            </Link>
            <a className="btn" href="#chapters">
              Browse chapters
            </a>
          </div>
        </div>
        <div className="legend" aria-label="Subjects">
          {subjects.map((s) => (
            <button key={s.id} onClick={() => setSelection({ kind: 'subject', id: s.id })}>
              <span className="dot" style={{ background: s.color }} />
              {s.name}
            </button>
          ))}
        </div>
        {!selection && webgl && <div className="hero-hint">Drag to orbit · click a star</div>}
        <SelectionPanel selection={selection} onClose={() => setSelection(null)} />
      </section>

      <section className="section" id="chapters">
        <div className="section-head">
          <div className="kicker">Live chapters</div>
          <h2>Start anywhere. Every chapter is a world.</h2>
          <p>Each chapter is a short film you control: scroll to move the story forward, drag to look around, and change the numbers to see the mathematics respond.</p>
        </div>
        <div className="card-grid">
          {live.map((ch) => {
            const s = subjectById(ch.subject)
            return (
              <Link key={ch.id} className="chapter-card" to={`/chapter/${ch.id}`}>
                <div className="art">
                  <ChapterArt id={ch.id} color={s.color} />
                </div>
                <div className="body">
                  <span className="chip">
                    <span className="dot" style={{ background: s.color }} /> {s.name}
                  </span>
                  <h3>{ch.title}</h3>
                  <p>{ch.summary}</p>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="section-head">
          <div className="kicker">How a chapter works</div>
          <h2>Story first. Then play. Then the maths.</h2>
        </div>
        <div className="pillars">
          <div className="pillar">
            <div className="num">01 · SEE</div>
            <h3>A story told in space</h3>
            <p>Every idea starts as a scene: a landscape, a shadow, a crowd of parallel worlds. The camera moves with the narrative, so you always know where to look.</p>
          </div>
          <div className="pillar">
            <div className="num">02 · PLAY</div>
            <h3>Live, honest simulations</h3>
            <p>Sliders change real computations: the optimiser really steps, the network really trains, the projection really solves the normal equations, in your browser.</p>
          </div>
          <div className="pillar">
            <div className="num">03 · FORMALISE</div>
            <h3>Equations that mean something</h3>
            <p>Once the picture is in your head, the notation arrives, tied to what you just saw, with pointers into the textbooks that go deeper.</p>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }} aria-labelledby="curr-h">
        <div className="section-head">
          <div className="kicker">The curriculum</div>
          <h2 id="curr-h">Seven subjects, one connected map.</h2>
          <p>
            New chapters are added continuously. See the <Link to="/roadmap">roadmap</Link> and the <Link to="/progress">progress log</Link>.
          </p>
        </div>
        <div className="curriculum">
          {subjects.map((s) => (
            <div className="subject-block" key={s.id}>
              <h3>
                <span className="dot" style={{ background: s.color, width: 12, height: 12 }} />
                {s.name}
              </h3>
              <p>{s.tagline}</p>
              <ol>
                {chapters
                  .filter((c) => c.subject === s.id)
                  .map((c) => (
                    <li key={c.id}>
                      {c.status === 'live' ? <Link to={`/chapter/${c.id}`}>{c.title}</Link> : <span className="muted">{c.title}</span>}
                      {c.status === 'live' ? <span className="chip status-live">Live</span> : c.status === 'next' ? <span className="chip status-next">Next</span> : null}
                    </li>
                  ))}
              </ol>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="inner">
        <div>
          <strong style={{ color: 'var(--text)' }}>Manifold</strong> · a continuously growing visual university for data science and AI.
        </div>
        <div>
          Conceptual foundations: ISLR, ESL, PRML, Deep Learning (Goodfellow et al.), Hands-On ML, AIMA, Sutton & Barto, Understanding Deep Learning. All explanations and visuals are original.
        </div>
      </div>
    </footer>
  )
}
