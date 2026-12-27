import { Suspense, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { recordId, trackById } from '../data/tracks'
import { useProgress } from '../lib/progress'
import { trackComponents } from '../tracks/registry'
import { Footer } from './Home'
import { JourneyMap } from '../components/JourneyMap'
import { LessonGate } from '../components/LessonGate'
import { lessonUnlocked } from '../lib/access'

export function TrackIndex() {
  const { track = '' } = useParams()
  const t = trackById(track)
  const rec = useProgress((s) => s.lessons)
  const practice = useProgress((s) => s.practice)
  useEffect(() => {
    document.title = `${t?.name ?? 'Track'} · Eigen`
  }, [t?.name])
  if (!t || t.status !== 'open') return <Missing />
  return (
    <>
      <div className="frame">
        <section className="chapter-head">
          <div>
            <div className="running">
              <Link className="label" to="/">
                All languages
              </Link>
            </div>
            <h1>{t.name}</h1>
          </div>
          <div>
            <p className="lede">{t.tagline}</p>
            <dl>
              <dt>Lessons</dt>
              <dd>{t.lessons.length}</dd>
              <dt>Code</dt>
              <dd>{t.runNote}</dd>
            </dl>
          </div>
        </section>
        <section className="section">
          <JourneyMap track={t} />
        </section>
        <section className="section">
          <ol className="toc track-toc">
            {t.lessons.map((l, i) => {
              const ids = t.lessons.map((x) => x.id)
              const head = l.part && l.part !== t.lessons[i - 1]?.part ? l.part : null
              const r = rec[recordId(t.id, l.id)]
              const solved = Object.entries(practice).filter(([k, v]) => v && k.startsWith(recordId(t.id, l.id) + ':')).length
              const open = lessonUnlocked(rec, t.id, ids, i)
              return (
                <li key={l.id} className={head ? 'with-part' : undefined} data-part={head ?? undefined}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="t">
                    {open ? <Link to={`/track/${t.id}/${l.id}`}>{l.title}</Link> : <span className="locked-title">{l.title}</span>}
                    <span className="world">{l.world}</span>
                  </span>
                  <span className="leader" aria-hidden="true" />
                  <span className={'s open' + (r?.completed ? ' read' : !open ? ' locked' : r?.seen.length ? ' started' : '')}>
                    {r?.completed ? 'Finished' : !open ? 'Locked' : r?.seen.length ? 'Started' : 'Open'}
                    {solved > 0 ? ` · ${solved} solved` : ''}
                  </span>
                </li>
              )
            })}
          </ol>
        </section>
      </div>
      <Footer />
    </>
  )
}

function Missing() {
  return (
    <div className="frame doc">
      <div className="doc-grid">
        <span className="label">Not here yet</span>
        <div className="body">
          <h1>This track isn’t open yet.</h1>
          <Link className="btn solid" to="/">
            See the open tracks
          </Link>
        </div>
      </div>
    </div>
  )
}

export function TrackLessonPage() {
  const { track = '', lesson = '' } = useParams()
  const Comp = trackComponents[`${track}/${lesson}`]
  const t = trackById(track)
  const rec = useProgress((s) => s.lessons)
  if (!Comp || !t?.lessons.some((l) => l.id === lesson)) return <Missing />
  const ids = t.lessons.map((l) => l.id)
  const i = ids.indexOf(lesson)
  if (!lessonUnlocked(rec, track, ids, i)) {
    // the first lesson not yet finished is where the reader picks up
    const at = ids.findIndex((_, k) => !lessonUnlocked(rec, track, ids, k + 1))
    const here = t.lessons[Math.max(0, at)]
    return (
      <>
        <div className="frame doc">
          <div className="doc-grid">
            <span className="label">Locked</span>
            <div className="body account gate">
              <p className="label gate-next">Lesson {i + 1}: {t.lessons[i].title}</p>
              <h1>One lesson at a time.</h1>
              <p>Each lesson opens once you’ve finished the one before it: every scene seen and every practice problem solved. You’re up to {here.title}.</p>
              <Link className="btn solid" to={`/track/${track}/${here.id}`}>
                Continue with {here.title}
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </>
    )
  }
  return (
    <>
      <LessonGate id={recordId(track, lesson)} title={t.lessons.find((l) => l.id === lesson)?.title}>
        <Suspense fallback={<div className="loading">Loading lesson</div>}>
          <Comp key={track + lesson} />
        </Suspense>
      </LessonGate>
      <Footer />
    </>
  )
}
