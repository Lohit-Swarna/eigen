import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { book, partOf, readingOrder, topicByLesson, topicIndex } from '../data/curriculum'
import { allGroups } from '../data/groups'
import { Practice, type PracticeItem } from './Practice'
import { useFinishWhenSolved } from '../lib/access'
import { useProgress } from '../lib/progress'
import { Check } from './Check'

export interface CheckDef {
  question: ReactNode
  options: ReactNode[]
  /** Index of the right option. */
  answer: number
  explain: ReactNode
}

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
export interface LessonHead {
  /** small labels above the title */
  running: ReactNode[]
  title: string
  summary: string
  minutes: number
  /** the definition-list rows under the summary, after reading time and scenes */
  facts: [string, ReactNode][]
  /** figure numbers read Fig. {figNo}.{scene} */
  figNo: number | string
  prev: { to: string; title: string } | null
  next: { to: string; title: string; label?: string }
  /** the closing note under the lesson */
  source: ReactNode
  /** what to award marks against */
  groups: () => Record<string, string[]>
}

export function ChapterShell(props: ShellProps) {
  const topic = topicByLesson(props.id)
  const lesson = topic?.lesson
  const part = topic ? partOf(topic.book) : null
  const order = readingOrder()
  const at = order.findIndex((x) => x.lesson?.id === props.id)
  const prev = at > 0 ? order[at - 1] : null
  const next = at >= 0 && at < order.length - 1 ? order[at + 1] : null
  const head: LessonHead = {
    running: [
      <>
        Book {part?.numeral} · {part?.title}
      </>,
      <>
        Topic {topic ? topicIndex(topic) : ''}: {topic?.title}
      </>,
    ],
    title: lesson?.title ?? 'Lesson',
    summary: lesson?.summary ?? '',
    minutes: lesson?.minutes ?? 10,
    facts: [
      [
        'Book',
        <>
          <em>{book.title}</em>, {book.author}
        </>,
      ],
    ],
    figNo: (at >= 0 ? at : 0) + 1,
    prev: prev ? { to: `/chapter/${prev.lesson!.id}`, title: prev.lesson!.title } : null,
    next: next ? { to: `/chapter/${next.lesson!.id}`, title: next.lesson!.title } : { to: '/', title: 'Contents', label: 'Back to' },
    source: (
      <>
        This lesson accompanies the topic <em>{topic?.title}</em> in Book {part?.numeral}, <em>{part?.title}</em>, of {book.author}’s <em>{book.title}</em>. The explanation, figures and code here are Eigen’s own, written to be read alongside the book.
      </>
    ),
    groups: allGroups,
  }
  return <LessonShell {...props} head={head} />
}

export interface ShellProps {
  id: string
  steps: Step[]
  stage: (active: number) => ReactNode
  takeaways: string[]
  exercises?: ReactNode[]
  /** Quick multiple-choice checks shown after the summary; counted in the reader's record. */
  checks?: CheckDef[]
  after?: ReactNode
  hint?: string
  /** Practice problems graded in the page; counted in the reader's record. */
  practice?: PracticeItem[]
}

export function LessonShell(props: ShellProps & { head: LessonHead }) {
  const { head } = props
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLElement | null)[]>([])
  const endRef = useRef<HTMLElement | null>(null)
  const seeScene = useProgress((s) => s.seeScene)
  const award = useProgress((s) => s.award)
  const record = useProgress((s) => s.lessons[props.id])

  // Every scene the reader reaches is recorded in this browser.
  useEffect(() => {
    seeScene(props.id, active, props.steps.length)
  }, [props.id, active, props.steps.length, seeScene])

  // Reaching the end, with every practice problem solved, finishes the lesson.
  const [endSeen, setEndSeen] = useState(false)
  const count = props.practice?.length ?? 0
  const finish = useCallback(() => award(head.groups()), [award, head.groups])
  const { solved, done } = useFinishWhenSolved(props.id, head.title, count, endSeen, finish)
  useEffect(() => {
    const el = endRef.current
    if (!el) return
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) setEndSeen(true)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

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
    document.title = `${head.title} · Eigen`
    window.scrollTo(0, 0)
  }, [head.title])

  const figNo = head.figNo
  const goTo = (i: number) => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const current = props.steps[active]

  return (
    <article className="frame">
      <header className="chapter-head">
        <div>
          <div className="running">
            {head.running.map((r, i) => (
              <span className="label" key={i}>
                {r}
              </span>
            ))}
          </div>
          <h1>{head.title}</h1>
        </div>
        <div>
          <p className="lede">{head.summary}</p>
          <dl>
            <dt>Reading time</dt>
            <dd>About {head.minutes} minutes</dd>
            <dt>Scenes</dt>
            <dd>{props.steps.length}, the last one is yours to play with</dd>
            {head.facts.map(([k, v]) => (
              <Fragment key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </Fragment>
            ))}
            {props.practice && (
              <>
                <dt>Practice</dt>
                <dd>{props.practice.length} problems, checked in the page</dd>
              </>
            )}
          </dl>
        </div>
      </header>

      <nav className="scene-index" aria-label="Scenes">
        {props.steps.map((s, i) => (
          <button key={i} className={record?.seen.includes(i) ? 'seen' : undefined} aria-label={`Scene ${i + 1}: ${s.title}`} aria-current={i === active ? 'step' : undefined} onClick={() => goTo(i)}>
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
              <span className="caption-text" key={active}>
                {current?.caption ?? current?.title}
              </span>
            </span>
            <span className="label">{props.hint ?? 'Drag to turn'}</span>
          </div>
          <div className="figure-frame">
            <span className="scene-sweep" key={active} aria-hidden="true" />
            <div className="scene">{props.stage(active)}</div>
          </div>
        </aside>
      </div>

      <section className="chapter-end" aria-labelledby="summary-h" ref={endRef}>
        <h2 id="summary-h">
          Summary
          {record?.completed && <span className="label done-stamp">Read {record.completed}</span>}
        </h2>
        <ul>
          {props.takeaways.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>
      {props.checks && props.checks.length > 0 && (
        <section className="chapter-end" aria-labelledby="checks-h">
          <h2 id="checks-h">Check yourself</h2>
          <div className="checks">
            {props.checks.map((c, i) => (
              <Check key={i} id={`${props.id}:${i}`} {...c} />
            ))}
          </div>
        </section>
      )}
      {props.practice && props.practice.length > 0 && (
        <section className="chapter-end" aria-labelledby="practice-h">
          <h2 id="practice-h">Practice</h2>
          <div className="practice">
            {props.practice.map((p, i) => (
              <Practice key={i} id={`${props.id}:p${i}`} n={i + 1} item={p} />
            ))}
          </div>
        </section>
      )}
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
        <h2 id="src-h">{head.groups === allGroups ? 'In the book' : 'About this track'}</h2>
        <p style={{ color: 'var(--ink-2)', margin: 0, maxWidth: '44rem' }}>{head.source}</p>
      </section>
      <nav className="pager" aria-label="Lessons">
        {head.prev ? (
          <Link to={head.prev.to}>
            <span className="label">Previous</span>
            <span className="t">{head.prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {head.next.to.startsWith('/track/') && !head.next.label && !done ? (
          <div className="pager-locked" aria-live="polite">
            <span className="label">Next lesson locked</span>
            <span className="t">{count > 0 ? `Solve every practice problem to open ${head.next.title}. ${solved} of ${count} solved.` : `Reach the end to open ${head.next.title}.`}</span>
          </div>
        ) : (
          <Link to={head.next.to}>
            <span className="label">{head.next.label ?? 'Next'}</span>
            <span className="t">{head.next.title}</span>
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
