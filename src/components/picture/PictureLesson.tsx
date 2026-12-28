import { lazy, Suspense, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { allGroups } from '../../data/groups'
import { findTrackLesson, recordId } from '../../data/tracks'
import { useFinishWhenSolved } from '../../lib/access'
import { useProgress } from '../../lib/progress'
import { Practice, type PracticeItem } from '../Practice'
import { highlightAs, type Lang } from '../python/highlight'
import type { FramesPicture } from './frames'

/** One step of a picture: which code line it matches and one short note. */
export interface Beat {
  line?: number
  note: string
}

/** A daily-life scene that plays in beats, drawn with the picture kit. */
export interface PicScene {
  title: string
  /** one sentence, at most two */
  say: string
  picture: (beat: number) => ReactNode
  beats: Beat[]
  /** short code the beats step through */
  code?: string
  lang?: Lang
  /** an optional second view, such as the traced Python memory */
  inside?: ReactNode
  insideLabel?: string
  /** stop and ask the reader to predict what happens next */
  guess?: Guess
}

/** A prediction: the scene pauses at beat `at` and asks what comes next. */
export interface Guess {
  at: number
  q: string
  options: string[]
  answer: number
  /** one line shown after the pick */
  why?: string
}

export interface Example {
  /** where you meet it in daily life */
  where: string
  code: string
}

export interface PictureLessonProps {
  track: string
  lesson: string
  scenes: PicScene[]
  examples?: Example[]
  lab?: { node: ReactNode; prompt: string }
  /** A hands-on playground shown right after the scenes. */
  play?: { title: string; prompt: string; node: ReactNode; count?: number }
  remember: string[]
  practice?: PracticeItem[]
  /** predictions keyed by scene index (0-based) */
  guesses?: Record<number, Guess>
}

/** Options in a fixed but varied order, so the right one isn't always first. */
function mix(g: Guess): Guess {
  let h = 0
  for (const ch of g.q) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  const order = g.options.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    h = (h * 1103515245 + 12345) >>> 0
    const j = h % (i + 1)
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return {
    ...g,
    options: order.map((i) => g.options[i]),
    answer: order.indexOf(g.answer),
  }
}

const World3D = lazy(() => import('./World3D'))

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Scene({ s, n, lang, onSeen, onGuess }: { s: PicScene; n: number; lang: Lang; onSeen: () => void; onGuess: (right: boolean) => void }) {
  const last = s.beats.length - 1
  const g = s.guess && s.guess.at < last ? mix(s.guess) : undefined
  const [b, setB] = useState(0)
  const [pick, setPick] = useState<number | null>(null)
  const waiting = !!g && pick === null && b === g.at
  const [playing, setPlaying] = useState(false)
  const [view, setView] = useState<'picture' | 'world' | 'inside'>('picture')
  const world = (s.picture as Partial<FramesPicture>).frames ? (s.picture as FramesPicture) : null
  const started = useRef(false)
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          onSeen()
          if (!started.current) {
            started.current = true
            if (reduced()) setB(g ? g.at : last)
            else setPlaying(true)
          }
        }
      },
      { threshold: 0.55 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [onSeen, last, g])

  useEffect(() => {
    if (!playing) return
    if (waiting) {
      setPlaying(false)
      return
    }
    if (b >= last) {
      setPlaying(false)
      return
    }
    const id = window.setTimeout(() => setB((v) => Math.min(last, v + 1)), 1700)
    return () => window.clearTimeout(id)
  }, [playing, b, last, waiting])

  const choose = (i: number) => {
    if (!g) return
    setPick(i)
    onGuess(i === g.answer)
    window.setTimeout(() => (reduced() ? setB(last) : (setB((v) => Math.min(last, v + 1)), setPlaying(true))), 900)
  }

  const beat = s.beats[b]
  const lines = s.code ? s.code.replace(/\n$/, '').split('\n') : []
  return (
    <section className="pic-scene" ref={ref} aria-labelledby={`pic-${n}`}>
      <div className="pic-stage">
        {(s.inside || world) && (
          <div className="pic-tabs" role="tablist">
            <button role="tab" aria-selected={view === 'picture'} onClick={() => setView('picture')}>
              Picture
            </button>
            {world && (
              <button role="tab" aria-selected={view === 'world'} onClick={() => setView('world')}>
                3D
              </button>
            )}
            {s.inside && (
              <button role="tab" aria-selected={view === 'inside'} onClick={() => setView('inside')}>
                {s.insideLabel ?? 'Inside the computer'}
              </button>
            )}
          </div>
        )}
        <div className="pic-canvas">
          {view === 'picture' ? (
            s.picture(b)
          ) : view === 'world' && world ? (
            <Suspense fallback={<div className="w3 w3-loading">Building the 3D table…</div>}>
              <World3D frames={world.frames} beat={b} label={world.label} />
            </Suspense>
          ) : (
            s.inside
          )}
          {view !== 'inside' && g && pick !== null && (
            <div className={'pic-guess-result ' + (pick === g.answer ? 'ok' : 'no')} aria-live="polite">
              {pick === g.answer ? '✓ You called it' : `You guessed “${g.options[pick]}”. Watch.`}
            </div>
          )}
        </div>
        {view !== 'inside' && waiting && g && (
          <div className="pic-guess" role="group" aria-label="Predict what happens next">
            <p className="pic-guess-q">
              <span className="label">Your guess</span>
              {g.q}
            </p>
            <div className="pic-guess-options">
              {g.options.map((o, i) => (
                <button key={i} className="btn small" onClick={() => choose(i)}>
                  {o}
                </button>
              ))}
            </div>
          </div>
        )}
        {view !== 'inside' && !waiting && (
          <div className="pic-note" aria-live="polite">
            <span className="pic-count">
              {b + 1}/{s.beats.length}
            </span>
            {beat?.note}
            {g && pick !== null && b > g.at && g.why ? <span className="pic-why"> {g.why}</span> : null}
          </div>
        )}
      </div>
      <div className="pic-side">
        <span className="pic-n">{String(n).padStart(2, '0')}</span>
        <h2 id={`pic-${n}`}>{s.title}</h2>
        <p className="pic-say">{s.say}</p>
        {lines.length > 0 && (
          <pre className="pic-code">
            {lines.map((l, i) => (
              <div key={i} className={'pic-line' + (view !== 'inside' && beat?.line === i + 1 ? ' on' : '')}>
                <span className="ln">{i + 1}</span>
                <span>{highlightAs(l, s.lang ?? lang)}</span>
              </div>
            ))}
          </pre>
        )}
        {view !== 'inside' && s.beats.length > 1 && (
          <div className="pic-controls">
            <button className="btn small" aria-label="Previous step" disabled={waiting} onClick={() => (setPlaying(false), setB(Math.max(0, b - 1)))}>
              ←
            </button>
            <button className="btn small" disabled={waiting} onClick={() => (b >= last ? (setB(0), setPlaying(true)) : setPlaying(!playing))}>
              {b >= last ? 'Replay' : playing ? 'Pause' : 'Play'}
            </button>
            <button className="btn small" aria-label="Next step" disabled={waiting} onClick={() => (setPlaying(false), setB(Math.min(last, b + 1)))}>
              →
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

const LANG: Record<string, Lang> = {
  python: 'python',
  sql: 'sql',
  javascript: 'js',
  rust: 'rust',
  go: 'go',
  rattle: 'rust',
  agents: 'python',
}

/** A lesson told in pictures: each idea is a daily-life scene, then the code, then practice. */
export function PictureLesson({ track, lesson, scenes, examples, lab, play, remember, practice, guesses }: PictureLessonProps) {
  const found = findTrackLesson(track, lesson)
  const id = recordId(track, lesson)
  const seeScene = useProgress((s) => s.seeScene)
  const award = useProgress((s) => s.award)
  const answer = useProgress((s) => s.answer)
  const nGuess = scenes.filter((sc, i) => sc.guess ?? guesses?.[i]).length
  const rightGuesses = useProgress((s) => scenes.filter((_, i) => s.checks[`${id}:g${i}`] === true).length)
  const record = useProgress((s) => s.lessons[id])
  const endRef = useRef<HTMLElement | null>(null)
  const title = found?.lesson.title ?? ''
  const [endSeen, setEndSeen] = useState(false)
  const count = practice?.length ?? 0
  const finish = useCallback(() => award(allGroups()), [award])
  const { solved, done, total } = useFinishWhenSolved(id, title, count, endSeen, finish, play?.count ?? 0)

  useEffect(() => {
    document.title = `${title} · Eigen`
    window.scrollTo(0, 0)
  }, [title])

  useEffect(() => {
    const el = endRef.current
    if (!el) return
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) setEndSeen(true)
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  if (!found) return null
  const { track: t, lesson: l, index } = found
  const prev = index > 0 ? t.lessons[index - 1] : null
  const next = index < t.lessons.length - 1 ? t.lessons[index + 1] : null
  const lang = LANG[track] ?? 'python'

  return (
    <article className="frame pic-lesson">
      <header className="pic-head">
        <div className="running">
          <Link className="label" to={`/track/${t.id}`}>
            {t.name}
          </Link>
          <span className="label">
            Lesson {index + 1} of {t.lessons.length}
          </span>
          {record?.completed && <span className="label signal">Finished</span>}
        </div>
        <h1>{l.title}</h1>
        <p className="lede">{l.summary}</p>
      </header>

      {scenes.map((s, i) => (
        <Scene key={i} s={guesses?.[i] ? { ...s, guess: guesses[i] } : s} n={i + 1} lang={lang} onSeen={() => seeScene(id, i, scenes.length + 1)} onGuess={(ok) => answer(`${id}:g${i}`, ok)} />
      ))}

      {play && (
        <section className="pic-block pic-play">
          <h2 className="label">Play with it</h2>
          <h3 className="pic-play-title">{play.title}</h3>
          <p className="pic-say">{play.prompt}</p>
          {play.node}
        </section>
      )}

      {examples && examples.length > 0 && (
        <section className="pic-block">
          <h2 className="label">Where you’ll meet it</h2>
          <div className="pic-examples">
            {examples.map((e, i) => (
              <figure key={i}>
                <figcaption>{e.where}</figcaption>
                <pre className="pic-code small">
                  {e.code
                    .replace(/\n$/, '')
                    .split('\n')
                    .map((ln, k) => (
                      <div key={k} className="pic-line">
                        <span>{highlightAs(ln, lang)}</span>
                      </div>
                    ))}
                </pre>
              </figure>
            ))}
          </div>
        </section>
      )}

      {lab && (
        <section className="pic-block pic-lab">
          <h2 className="label">Your turn</h2>
          <p className="pic-say">{lab.prompt}</p>
          <div className="pic-lab-frame">{lab.node}</div>
        </section>
      )}

      <section className="pic-block" ref={endRef}>
        <h2 className="label">Remember</h2>
        {nGuess > 0 && (
          <p className="pic-score">
            You called {rightGuesses} of {nGuess} {nGuess === 1 ? 'scene' : 'scenes'} before they played.
          </p>
        )}
        <ul className="pic-remember">
          {remember.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </section>

      {practice && practice.length > 0 && (
        <section className="pic-block">
          <h2 className="label">Practice</h2>
          <div className="practice">
            {practice.map((p, i) => (
              <Practice key={i} id={`${id}:p${i}`} n={i + 1} item={p} />
            ))}
          </div>
        </section>
      )}

      <nav className="pager" aria-label="Lessons">
        {prev ? (
          <Link to={`/track/${t.id}/${prev.id}`}>
            <span className="label">Previous</span>
            <span className="t">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && !done ? (
          <div className="pager-locked" aria-live="polite">
            <span className="label">Next lesson locked</span>
            <span className="t">{total > 0 ? `Solve every ${play?.count ? 'challenge and practice problem' : 'practice problem'} to open ${next.title}. ${solved} of ${total} solved.` : `Reach the end to open ${next.title}.`}</span>
          </div>
        ) : (
          <Link to={next ? `/track/${t.id}/${next.id}` : `/track/${t.id}`}>
            <span className="label">{next ? 'Next' : 'Back to'}</span>
            <span className="t">{next ? next.title : `The ${t.name} track`}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
