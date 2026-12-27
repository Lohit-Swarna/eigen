import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { books, chapterById, chapters, subjectById } from '../data/curriculum'

export interface Step {
  title: string
  body: ReactNode
}

/**
 * The chapter engine: a hero, a scroll-driven narrative on the left, a sticky
 * live stage on the right, and an outro with takeaways and sources. The stage
 * receives the index of the step the reader is on, so the scene can change
 * its camera, layers and parameters as the story moves.
 */
export function ChapterShell(props: {
  id: string
  steps: Step[]
  stage: (active: number) => ReactNode
  takeaways: string[]
  exercises?: string[]
}) {
  const meta = chapterById(props.id)
  const subject = meta ? subjectById(meta.subject) : null
  const [active, setActive] = useState(0)
  const stepRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    stepRefs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [props.steps.length])

  useEffect(() => {
    document.title = `${meta?.title ?? 'Chapter'} · Manifold`
    window.scrollTo(0, 0)
  }, [meta?.title])

  const nextUp = chapters.filter((ch) => ch.prerequisites.includes(props.id)).slice(0, 4)
  const goTo = (i: number) => stepRefs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })

  return (
    <article className="chapter">
      <header className="chapter-hero">
        <div className="crumbs">
          <Link to="/">Map</Link>
          <span>/</span>
          {subject && (
            <span className="chip">
              <span className="dot" style={{ background: subject.color }} /> {subject.name}
            </span>
          )}
        </div>
        <h1>{meta?.title}</h1>
        <p className="lede">{meta?.summary}</p>
        <div className="meta">
          {meta?.minutes && <span className="chip">≈ {meta.minutes} min</span>}
          <span className="chip">{props.steps.length} scenes</span>
          <span className="chip">Scroll to play · drag to orbit</span>
        </div>
      </header>

      <nav className="progress-rail" aria-label="Scenes">
        {props.steps.map((s, i) => (
          <button key={i} aria-label={`Scene ${i + 1}: ${s.title}`} aria-current={i === active ? 'step' : undefined} onClick={() => goTo(i)} />
        ))}
      </nav>

      <div className="scrolly">
        <div className="scrolly-text">
          {props.steps.map((s, i) => (
            <section
              key={i}
              className={'step' + (i === active ? ' active' : '')}
              data-step={i}
              ref={(el) => {
                stepRefs.current[i] = el
              }}
              aria-labelledby={`step-${i}`}
            >
              <div className="step-card">
                <div className="step-num">
                  SCENE {String(i + 1).padStart(2, '0')} / {String(props.steps.length).padStart(2, '0')}
                </div>
                <h2 id={`step-${i}`}>{s.title}</h2>
                {s.body}
              </div>
            </section>
          ))}
        </div>
        <div className="scrolly-stage">{props.stage(active)}</div>
      </div>

      <section className="chapter-outro" aria-label="Chapter summary">
        <div className="outro-box">
          <h3>What to remember</h3>
          <ul>
            {props.takeaways.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </div>
        {props.exercises && (
          <div className="outro-box">
            <h3>Try it yourself</h3>
            <ul>
              {props.exercises.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="outro-box">
          <h3>Go deeper</h3>
          <ul>
            {meta?.foundations.map((r, i) => (
              <li key={i}>
                <em>{books[r.book].title}</em>, {books[r.book].authors}, {r.where}
              </li>
            ))}
          </ul>
          {nextUp.length > 0 && (
            <>
              <h3 style={{ marginTop: 18 }}>Where this leads</h3>
              <ul>
                {nextUp.map((ch) => (
                  <li key={ch.id}>
                    {ch.status === 'live' ? <Link to={`/chapter/${ch.id}`}>{ch.title}</Link> : ch.title}
                    {ch.status !== 'live' && <span style={{ color: 'var(--text-3)' }}> · coming soon</span>}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </article>
  )
}

export const Try = ({ children }: { children: ReactNode }) => <div className="try">{children}</div>
export const Callout = ({ children }: { children: ReactNode }) => <div className="callout">{children}</div>
