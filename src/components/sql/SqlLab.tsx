import { useEffect, useRef, useState } from 'react'
import type { Database } from 'sql.js'
import { openDb, run, type RunResult } from '../../lib/sql/engine'
import { lessonsByBook } from '../../data/curriculum'
import { useProgress } from '../../lib/progress'

export function ResultTable({ set, max = 50 }: { set: RunResult['sets'][number]; max?: number }) {
  return (
    <div className="sql-result">
      <table>
        <thead>
          <tr>
            {set.columns.map((c, i) => (
              <th key={i}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {set.rows.slice(0, max).map((r, i) => (
            <tr key={i}>
              {r.map((v, k) => (
                <td key={k} className={typeof v === 'number' ? 'num' : v === null ? 'null' : undefined}>
                  {v === null ? 'NULL' : String(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="sql-count">
        {set.rows.length} row{set.rows.length === 1 ? '' : 's'}
        {set.rows.length > max ? `, first ${max} shown` : ''}
      </div>
    </div>
  )
}

/**
 * A SQL editor over a small database that lives in the page (SQLite in
 * WebAssembly). Each run starts from the same data, so nothing can break.
 */
export function SqlLab({ setup, initial, onResult, label = 'SQL', autorun }: { setup: string; initial: string; onResult?: (r: RunResult) => void; label?: string; autorun?: boolean }) {
  const [code, setCode] = useState(initial)
  const [res, setRes] = useState<RunResult | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')
  const db = useRef<Database | null>(null)
  const ranPython = useProgress((s) => s.ranPython)
  const award = useProgress((s) => s.award)
  useEffect(() => {
    setCode(initial)
    setRes(null)
  }, [initial])
  useEffect(() => () => db.current?.close(), [])
  useEffect(() => {
    if (autorun) void go(initial, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autorun, initial, setup])

  const go = async (text = code, counts = true) => {
    setStatus('loading')
    try {
      db.current?.close()
      db.current = await openDb(setup)
      const r = run(db.current, text)
      setRes(r)
      setStatus('idle')
      onResult?.(r)
      if (counts) {
        ranPython()
        award(lessonsByBook())
      }
    } catch (e) {
      setStatus('error')
      setRes({ sets: [], error: 'SQL could not start in this browser. ' + String(e).slice(0, 120), changed: 0 })
    }
  }
  const last = res?.sets[res.sets.length - 1]
  return (
    <div className="sql-lab">
      <div className="code" style={{ margin: 0, borderTop: 0, display: 'flex', flexDirection: 'column' }}>
        <textarea
          className="code-editor"
          rows={Math.min(12, Math.max(4, code.split('\n').length + 1))}
          value={code}
          spellCheck={false}
          aria-label={`${label} code`}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') void go()
          }}
        />
        <div className="code-bar">
          <span>{status === 'loading' ? 'Running…' : 'SQLite, running in this page. Ctrl + Enter to run.'}</span>
          <button className="btn small solid" onClick={() => void go()} disabled={status === 'loading'}>
            Run →
          </button>
        </div>
      </div>
      <div className="sql-out" aria-live="polite">
        {res?.error && <div className="sql-error">{res.error}</div>}
        {last && <ResultTable set={last} />}
        {res && !res.error && !last && <div className="sql-count">Done. {res.changed ? `${res.changed} rows changed.` : 'No rows returned.'}</div>}
        {!res && <div className="sql-count">Press Run to see the result here.</div>}
      </div>
    </div>
  )
}
