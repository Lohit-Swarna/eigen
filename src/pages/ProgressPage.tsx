import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { book, parts, topics } from '../data/curriculum'
import { devlog } from '../data/devlog'
import { Footer } from './Home'
import { Record } from '../components/Record'
import { SHOW_BOOKS } from '../data/site'
import { recordId, tracks } from '../data/tracks'
import { useProgress } from '../lib/progress'

export default function ProgressPage() {
  useEffect(() => {
    document.title = 'Progress · Eigen'
  }, [])
  const live = topics.filter((x) => x.status === 'live')
  const next = topics.find((x) => x.status === 'next') ?? topics.find((x) => x.status === 'planned')
  return (
    <>
      <div className="frame doc">
        <div className="doc-grid">
          <span className="label">Progress</span>
          <div className="body">
            <h1>{SHOW_BOOKS ? 'How the school is growing.' : 'Your progress.'}</h1>
            <p>{SHOW_BOOKS ? <>Eigen’s first book is <em>{book.title}</em>, followed from the first page to the last alongside the language tracks.</> : 'Every lesson you finish, problem you solve and day you show up.'}</p>
          </div>
        </div>
        {SHOW_BOOKS && (
        <div className="figures">
          <div>
            <div className="v">{live.length}</div>
            <div className="k">topics with a lesson</div>
          </div>
          <div>
            <div className="v">{topics.length - live.length}</div>
            <div className="k">topics still to come</div>
          </div>
          <div>
            <div className="v">{parts.length}</div>
            <div className="k">books in the edition</div>
          </div>
          <div>
            <div className="v">{devlog.length}</div>
            <div className="k">entries in the log</div>
          </div>
        </div>

        )}
        <div className="doc-grid">
          <span className="label">Your record</span>
          <div className="body">
            <Record />
          </div>
        </div>

        {SHOW_BOOKS && (
          <>
        <div className="doc-grid">
          <span className="label">By book</span>
          <div className="body">
            <table>
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Lessons</th>
                  <th style={{ width: '40%' }}>Coverage</th>
                </tr>
              </thead>
              <tbody>
                {parts.map((p) => {
                  const all = topics.filter((x) => x.book === p.no)
                  const done = all.filter((x) => x.status === 'live').length
                  return (
                    <tr key={p.no}>
                      <td>
                        {p.numeral}. {p.title}
                      </td>
                      <td className="mono">
                        {done} / {all.length}
                      </td>
                      <td>
                        <div className="meter">
                          <span style={{ width: `${(done / all.length) * 100}%` }} />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {next && (
              <p className="note">
                Next up: Book {parts.find((p) => p.no === next.book)?.numeral}, <em>{next.title}</em>.
              </p>
            )}
          </div>
        </div>

        <div className="doc-grid" style={{ marginTop: 48 }}>
          <span className="label">Lessons</span>
          <div className="body">
            <table>
              <thead>
                <tr>
                  <th>Lesson</th>
                  <th>Book and topic</th>
                  <th>Published</th>
                </tr>
              </thead>
              <tbody>
                {live.map((x) => (
                  <tr key={x.id}>
                    <td>
                      <Link to={`/chapter/${x.lesson!.id}`}>{x.lesson!.title}</Link>
                    </td>
                    <td>
                      {parts.find((p) => p.no === x.book)?.numeral} · {x.title}
                    </td>
                    <td className="mono">{x.lesson!.released}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

          </>
        )}
        {!SHOW_BOOKS && <ByLanguage />}
        <div className="doc-grid" style={{ marginTop: 48 }}>
          <span className="label">Log</span>
          <div className="body">
            {devlog.filter((d) => SHOW_BOOKS || !/book|chapter/i.test(d.title + d.lessons.join(' '))).map((d, i) => (
              <div className="log-entry" key={i}>
                <span className="mono" style={{ color: 'var(--ink-3)' }}>
                  {d.date}
                </span>
                <div>
                  <h3 style={{ fontSize: 22, margin: '0 0 8px' }}>{d.title}</h3>
                  <ul style={{ margin: 0, paddingLeft: '1.1em', fontSize: 16 }}>
                    {d.notes.map((n) => (
                      <li key={n}>{n}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

function ByLanguage() {
  const rec = useProgress((s) => s.lessons)
  return (
    <div className="doc-grid">
      <span className="label">By language</span>
      <div className="body">
        <table>
          <thead>
            <tr>
              <th>Language</th>
              <th>Finished</th>
              <th style={{ width: '40%' }}>Progress</th>
            </tr>
          </thead>
          <tbody>
            {tracks
              .filter((t) => t.status === 'open')
              .map((t) => {
                const done = t.lessons.filter((l) => rec[recordId(t.id, l.id)]?.completed).length
                return (
                  <tr key={t.id}>
                    <td>
                      <Link to={`/track/${t.id}`}>{t.name}</Link>
                    </td>
                    <td className="mono">
                      {done} / {t.lessons.length}
                    </td>
                    <td>
                      <div className="meter">
                        <span style={{ width: `${t.lessons.length ? (done / t.lessons.length) * 100 : 0}%` }} />
                      </div>
                    </td>
                  </tr>
                )
              })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
