import { Suspense, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { recordId, trackById } from '../data/tracks'
import { useProgress } from '../lib/progress'
import { trackComponents } from '../tracks/registry'
import { Footer } from './Home'
import { LessonGate } from '../components/LessonGate'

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
              <Link className="label" to="/tracks">
                Language tracks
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
          <ol className="toc track-toc">
            {t.lessons.map((l, i) => {
              const head = l.part && l.part !== t.lessons[i - 1]?.part ? l.part : null
              const r = rec[recordId(t.id, l.id)]
              const solved = Object.entries(practice).filter(([k, v]) => v && k.startsWith(recordId(t.id, l.id) + ':')).length
              return (
                <li key={l.id} className={head ? 'with-part' : undefined} data-part={head ?? undefined}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="t">
                    <Link to={`/track/${t.id}/${l.id}`}>{l.title}</Link>
                    <span className="world">{l.world}</span>
                  </span>
                  <span className="leader" aria-hidden="true" />
                  <span className={'s open' + (r?.completed ? ' read' : r?.seen.length ? ' started' : '')}>
                    {r?.completed ? 'Read' : r?.seen.length ? 'Started' : 'Open'}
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
          <Link className="btn solid" to="/tracks">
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
  if (!Comp || !t?.lessons.some((l) => l.id === lesson)) return <Missing />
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
