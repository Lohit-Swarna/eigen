import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { book, partOf, readingOrder, topicByLesson, topicIndex } from '../data/curriculum'

export interface Step {
  title: string
  body: ReactNode
  /** Figure caption for this scene; defaults to the scene title. */
  caption?: string
}

/**
 * The lesson engine. A running head and title, then a two-column spread:
 * the narrative on the left (one section per scene) and a sticky figure on
 * the right that redraws itself for whichever scene is being read.
 * The lesson ends with a summary, exercises and links to its neighbours.
 */
export function ChapterShell(props: {
  id: string
  steps: Step[]
  stage: (active: number) => ReactNode
  takeaways: string[]
  exercises?: ReactNode[]
  after?: ReactNode
  hint?: string
}) {
  const topic = topicByLesson(props.id)
  const lesson = topic?.lesson
  const part = topic ? partOf(topic.book) : null
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    refs.current.forEach((el) => el && io.observe(el))
    return () => io.disconnect()
  }, [props.steps.length])

  useEffect(() => {
    document.title = `${lesson?.title ?? 'Lesson'} · Manifold`
    window.scrollTo(0, 0)
  }, [lesson?.title])

  const order = readingOrder()
  const at = order.findIndex((x) => x.lesson?.id === props.id)
  const prev = at > 0 ? order[at - 1] : null
  const next = at >= 0 && at < order.length - 1 ? order[at + 1] : null
  const figNo = (at >= 0 ? at : 0) + 1
  const goTo = (i: number) => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const current = props.steps[active]

  return (
    <article className="frame">
      <header className="chapter-head">
        <div>
          <div className="running">
            <span className="label">
              Book {part?.numeral} · {part?.title}
            </span>
            <span className="label">Topic {topic ? topicIndex(topic) : ''}: {topic?.title}</span>
          </div>
          <h1>{lesson?.title}</h1>
        </div>
        <div>
          <p className="lede">{lesson?.summary}</p>
          <dl>
            <dt>Reading time</dt>
            <dd>About {lesson?.minutes} minutes</dd>
            <dt>Scenes</dt>
            <dd>{props.steps.length}, the last one is yours to play with</dd>
            <dt>Book</dt>
            <dd>
              <em>{book.title}</em>, {book.author}
            </dd>
          </dl>
        </div>
      </header>

      <nav className="scene-index" aria-label="Scenes">
        {props.steps.map((s, i) => (
          <button key={i} aria-label={`Scene ${i + 1}: ${s.title}`} aria-current={i === active ? 'step' : undefined} onClick={() => goTo(i)}>
            {String(i + 1).padStart(2, '0')}
          </button>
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
                refs.current[i] = el
              }}
              aria-labelledby={`step-${i}`}
            >
              <div className="step-inner">
                <div className="step-mark">
                  <span className="sec">§{i + 1}</span>
                </div>
                <h2 id={`step-${i}`}>{s.title}</h2>
                {s.body}
              </div>
            </section>
          ))}
        </div>
        <aside className="figure" aria-label="Figure">
          <div className="figure-meta">
            <span>
              <b>
                Fig. {figNo}.{active + 1}
              </b>
              {current?.caption ?? current?.title}
            </span>
            <span className="label">{props.hint ?? 'Drag to turn'}</span>
          </div>
          <div className="figure-frame">{props.stage(active)}</div>
        </aside>
      </div>

      <section className="chapter-end" aria-labelledby="summary-h">
        <h2 id="summary-h">Summary</h2>
        <ul>
          {props.takeaways.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>
      {props.exercises && (
        <section className="chapter-end" aria-labelledby="ex-h">
          <h2 id="ex-h">Exercises</h2>
          <ol>
            {props.exercises.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ol>
        </section>
      )}
      {props.after}
      <section className="chapter-end" aria-labelledby="src-h">
        <h2 id="src-h">In the book</h2>
        <p style={{ color: 'var(--ink-2)', margin: 0, maxWidth: '44rem' }}>
          This lesson accompanies the topic <em>{topic?.title}</em> in Book {part?.numeral}, <em>{part?.title}</em>, of {book.author}’s <em>{book.title}</em>. The explanation, figures and code here are Manifold’s own, written to be read alongside the book.
        </p>
      </section>
      <nav className="pager" aria-label="Lessons">
        {prev ? (
          <Link to={`/chapter/${prev.lesson!.id}`}>
            <span className="label">Previous</span>
            <span className="t">{prev.lesson!.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/chapter/${next.lesson!.id}`}>
            <span className="label">Next</span>
            <span className="t">{next.lesson!.title}</span>
          </Link>
        ) : (
          <Link to="/">
            <span className="label">Back to</span>
            <span className="t">Contents</span>
          </Link>
        )}
      </nav>
    </article>
  )
}

export const Try = ({ children }: { children: ReactNode }) => (
  <p className="try">
    <span>{children}</span>
  </p>
)
export const Aside = ({ children }: { children: ReactNode }) => <div className="aside">{children}</div>
/** Back-compat alias used by older lessons. */
export const Callout = Aside
