import type { Database } from 'sql.js'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useProgress } from '../../lib/progress'
import { openDb, run, type ResultSet } from '../../lib/sql/engine'

export interface TableChallenge {
  goal: string
  starter: string
  /** The WHERE condition whose rows count as the right answer. */
  expect: string
  hint: string
  win: string
}

/** The WHERE part of a single-table query, or null when there is none. */
export function whereOf(q: string): string | null {
  const m = /\bwhere\b([\s\S]*?)(?=\border\s+by\b|\bgroup\s+by\b|\blimit\b|;|$)/i.exec(q.replace(/--[^\n]*/g, ''))
  return m ? m[1].trim() : null
}

/**
 * Type a query; the table lights up the rows your WHERE lets through,
 * as you type. Solve each challenge by lighting exactly the right rows.
 */
export function TableLight({ id, setup, name, columns, rows, challenges }: { id: string; setup: string; name: string; columns: string[]; rows: (string | number | null)[][]; challenges: TableChallenge[] }) {
  const solvedMap = useProgress((s) => s.practice)
  const solve = useProgress((s) => s.solve)
  const key = (i: number) => `${id}:play${i}`
  const [at, setAt] = useState(Math.max(0, challenges.findIndex((_, i) => !solvedMap[key(i)])))
  const [codes, setCodes] = useState(() => challenges.map((c) => c.starter))
  const [db, setDb] = useState<Database | null>(null)
  const [hint, setHint] = useState(false)
  const [fresh, setFresh] = useState<number | null>(null)
  const [q, setQ] = useState(codes[at])
  const c = challenges[at]
  const code = codes[at]
  const solved = !!solvedMap[key(at)]

  useEffect(() => {
    let live = true
    openDb(setup).then((d) => live && setDb(d))
    return () => {
      live = false
    }
  }, [setup])
  // Re-run shortly after typing stops.
  useEffect(() => {
    const t = window.setTimeout(() => setQ(code), 250)
    return () => window.clearTimeout(t)
  }, [code])

  const ids = (cond: string | null): { set: Set<number>; error: string | null } => {
    if (!db) return { set: new Set(), error: null }
    const r = run(db, `SELECT rowid FROM ${name}${cond ? ` WHERE ${cond}` : ''}`)
    if (r.error) return { set: new Set(), error: r.error }
    return { set: new Set((r.sets[0]?.rows ?? []).map((x) => Number(x[0]))), error: null }
  }
  const lit = useMemo(() => ids(whereOf(q)), [db, q]) // eslint-disable-line react-hooks/exhaustive-deps
  const want = useMemo(() => ids(c.expect), [db, c.expect]) // eslint-disable-line react-hooks/exhaustive-deps
  const result: { set?: ResultSet; error: string | null } = useMemo(() => {
    if (!db || !q.trim()) return { error: null }
    const r = run(db, q)
    return { set: r.sets[0], error: r.error }
  }, [db, q])
  const ok = !!db && !result.error && !lit.error && lit.set.size === want.set.size && [...want.set].every((x) => lit.set.has(x)) && /\bwhere\b/i.test(q)

  const done = useRef(false)
  useEffect(() => {
    if (!ok || solved) return
    const t = window.setTimeout(() => {
      solve(key(at), true)
      setFresh(at)
    }, 500)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ok, solved, at])
  done.current = solved

  const go = (i: number) => {
    setAt(i)
    setHint(false)
    setFresh(null)
    setQ(codes[i])
  }
  const nSolved = challenges.filter((_, i) => solvedMap[key(i)]).length
  const error = result.error ?? lit.error

  return (
    <div className="play">
      <div className="play-head">
        <div className="play-chips" role="tablist">
          {challenges.map((_, i) => (
            <button key={i} role="tab" aria-selected={i === at} className={`play-chip${i === at ? ' on' : ''}${solvedMap[key(i)] ? ' done' : ''}`} onClick={() => go(i)}>
              {solvedMap[key(i)] ? '★' : i + 1}
            </button>
          ))}
          <span className="play-count">
            {nSolved} of {challenges.length} solved
          </span>
        </div>
        <p className="play-goal">{c.goal}</p>
      </div>
      <div className="play-grid">
        <div className="play-left">
          <div className="play-editor">
            <textarea spellCheck={false} aria-label="Your SQL" value={code} rows={Math.max(6, code.split('\n').length + 1)} onChange={(e) => setCodes((cs) => cs.map((x, i) => (i === at ? e.target.value : x)))} />
          </div>
          {error ? <p className="play-err">{error}</p> : <p className="play-out"><span className="label">lit up</span> {lit.set.size} of {rows.length} rows{ok ? ', exactly the right ones' : ''}</p>}
          <div className="play-actions">
            <button className="btn small ghost" onClick={() => setCodes((cs) => cs.map((x, i) => (i === at ? c.starter : x)))}>
              Reset
            </button>
            {!solved && (
              <button className="btn small ghost" onClick={() => setHint(true)}>
                Hint
              </button>
            )}
          </div>
          {hint && !solved && <p className="play-hint">{c.hint}</p>}
          {result.set && (
            <div className="tl-result">
              <span className="label">Your result</span>
              <table>
                <thead>
                  <tr>
                    {result.set.columns.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.set.rows.slice(0, 8).map((r, i) => (
                    <tr key={i}>
                      {r.map((v, j) => (
                        <td key={j}>{String(v)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        <div className="play-right">
          <table className="tl-table">
            <thead>
              <tr>
                {columns.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => {
                const on = lit.set.has(i + 1)
                const wrong = ok ? false : on && want.set.size > 0 && !want.set.has(i + 1)
                return (
                  <tr key={i} className={on ? (ok ? 'on win' : wrong ? 'on off-target' : 'on') : 'dim'} style={{ transitionDelay: `${i * 18}ms` }}>
                    {r.map((v, j) => (
                      <td key={j} className={v === null ? 'null' : undefined}>
                        {v === null ? 'NULL' : String(v)}
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
          {(solved || fresh === at) && (
            <div className={`play-win${fresh === at ? ' fresh' : ''}`} role="status">
              <span className="play-burst" aria-hidden>
                {Array.from({ length: 12 }, (_, i) => (
                  <i key={i} style={{ ['--a' as string]: `${i * 30}deg` }} />
                ))}
              </span>
              <strong>Solved.</strong> {c.win}
              {at < challenges.length - 1 && (
                <button className="btn small" onClick={() => go(at + 1)}>
                  Next challenge →
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
