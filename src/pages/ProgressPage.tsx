import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { chapters, subjectById, subjects } from '../data/curriculum'
import { devlog } from '../data/devlog'
import { Footer } from './Home'

export default function ProgressPage() {
  useEffect(() => {
    document.title = 'Progress · Manifold'
  }, [])
  const live = chapters.filter((c) => c.status === 'live')
  const next = chapters.filter((c) => c.status === 'next')
  return (
    <>
      <div className="doc">
        <h1>
          Progress <span className="grad-text">tracker</span>
        </h1>
        <p>Manifold is built in the open, a little every day. Here is where it stands.</p>
        <div className="stat-row">
          <div className="stat">
            <div className="v">{live.length}</div>
            <div className="k">chapters live</div>
          </div>
          <div className="stat">
            <div className="v">{next.length}</div>
            <div className="k">up next</div>
          </div>
          <div className="stat">
            <div className="v">{chapters.length}</div>
            <div className="k">mapped so far</div>
          </div>
          <div className="stat">
            <div className="v">{devlog.length}</div>
            <div className="k">build days</div>
          </div>
        </div>

        <h2>By subject</h2>
        <table>
          <thead>
            <tr>
              <th>Subject</th>
              <th>Live</th>
              <th style={{ width: '45%' }}>Coverage</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((s) => {
              const all = chapters.filter((c) => c.subject === s.id)
              const done = all.filter((c) => c.status === 'live').length
              return (
                <tr key={s.id}>
                  <td>
                    <span className="dot" style={{ background: s.color, marginRight: 8 }} />
                    {s.name}
                  </td>
                  <td className="mono">
                    {done} / {all.length}
                  </td>
                  <td>
                    <div className="bar">
                      <span style={{ width: `${(done / all.length) * 100}%` }} />
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>

        <h2>Completed chapters</h2>
        <table>
          <thead>
            <tr>
              <th>Chapter</th>
              <th>Subject</th>
              <th>Released</th>
            </tr>
          </thead>
          <tbody>
            {live.map((c) => (
              <tr key={c.id}>
                <td>
                  <Link to={`/chapter/${c.id}`}>{c.title}</Link>
                </td>
                <td>{subjectById(c.subject).name}</td>
                <td className="mono">{c.released}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Up next</h2>
        <ul>
          {next.map((c) => (
            <li key={c.id}>
              <strong style={{ color: 'var(--text)' }}>{c.title}</strong> · {subjectById(c.subject).name}
            </li>
          ))}
        </ul>

        <h2>Daily development log</h2>
        {devlog.map((d) => (
          <div className="phase" key={d.date}>
            <span className="chip mono">{d.date}</span>
            <h3 style={{ marginTop: 10 }}>{d.title}</h3>
            {d.chapters.length > 0 && (
              <p style={{ margin: '0 0 6px' }}>
                Chapters:{' '}
                {d.chapters.map((id, i) => {
                  const ch = chapters.find((c) => c.id === id)
                  return (
                    <span key={id}>
                      {i > 0 && ' · '}
                      {ch ? <Link to={`/chapter/${id}`}>{ch.title}</Link> : id}
                    </span>
                  )
                })}
              </p>
            )}
            <ul style={{ margin: 0 }}>
              {d.notes.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Footer />
    </>
  )
}
