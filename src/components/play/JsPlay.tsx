import { useEffect, useMemo, useRef, useState } from 'react'
import { useProgress } from '../../lib/progress'
import { runJs, type JsResult } from '../../lib/js/run'
import type { TraceStep } from '../../lib/python/types'
import { Memory } from './LiveTrace'

export interface JsChallenge {
  goal: string
  starter: string
  tests: { expr: string; expect: string }[]
  needs?: [RegExp, string][]
  hint: string
  win: string
}

/** The names a program declares at the top level: let, const, var and function. */
export function declared(code: string): string[] {
  const out: string[] = []
  const re = /^(?:let|const|var)\s+([A-Za-z_$][\w$]*)|^function\s+([A-Za-z_$][\w$]*)|^(?:let|const|var)\s+\{([^}]*)\}|^(?:let|const|var)\s+\[([^\]]*)\]/gm
  for (const m of code.matchAll(re)) {
    if (m[1] || m[2]) out.push((m[1] ?? m[2])!)
    for (const part of (m[3] ?? m[4] ?? '').split(',')) {
      const n = part.split(':').pop()!.split('=')[0].trim()
      if (/^[A-Za-z_$][\w$]*$/.test(n)) out.push(n)
    }
  }
  return [...new Set(out)]
}

/** JavaScript as you type: the values your names hold, drawn, and challenges to solve. */
export function JsPlay({ id, challenges }: { id: string; challenges: JsChallenge[] }) {
  const solvedMap = useProgress((s) => s.practice)
  const solve = useProgress((s) => s.solve)
  const key = (i: number) => `${id}:play${i}`
  const [at, setAt] = useState(Math.max(0, challenges.findIndex((_, i) => !solvedMap[key(i)])))
  const [codes, setCodes] = useState(() => challenges.map((c) => c.starter))
  const [res, setRes] = useState<JsResult | null>(null)
  const [fresh, setFresh] = useState<number | null>(null)
  const [hint, setHint] = useState(false)
  const [note, setNote] = useState<string | null>(null)
  const c = challenges[at]
  const code = codes[at]
  const solved = !!solvedMap[key(at)]
  const seq = useRef(0)
  const names = useMemo(() => declared(code), [code])

  useEffect(() => {
    const n = ++seq.current
    const t = window.setTimeout(async () => {
      const r = await runJs(code, c.tests, 3000, names)
      if (n !== seq.current) return
      setRes(r)
      if (solvedMap[key(at)]) return
      const miss = (c.needs ?? []).find(([re]) => !re.test(code))
      if (!r.error && r.tests.every((x) => x.ok)) {
        if (miss) setNote(miss[1])
        else {
          solve(key(at), true)
          setFresh(at)
          setNote(null)
        }
      } else setNote(r.error ? null : 'the result isn’t right yet.')
    }, 500)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, at])

  const step: TraceStep | undefined = res?.snap ? { line: 0, event: 'end', frames: [{ name: 'Global', names: res.snap.names }], objects: res.snap.objects, stdout: res.stdout, error: res.error } : undefined
  const go = (i: number) => {
    setFresh(null)
    setHint(false)
    setNote(null)
    setAt(i)
  }
  const nSolved = challenges.filter((_, i) => solvedMap[key(i)]).length
  const lines = code.split('\n')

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
            <div className="play-gutter" aria-hidden>
              {lines.map((_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea spellCheck={false} aria-label="Your JavaScript" value={code} rows={Math.max(7, lines.length + 1)} onChange={(e) => setCodes((cs) => cs.map((x, i) => (i === at ? e.target.value : x)))} />
          </div>
          {res?.error ? (
            <p className="play-err">{res.error}</p>
          ) : (
            <p className="play-out">
              <span className="label">console</span> {(res?.stdout ?? '').trim().split('\n').slice(-4).join('  ·  ') || '—'}
            </p>
          )}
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
          {note && !solved && <p className="play-hint muted">Not yet: {note}</p>}
        </div>
        <div className="play-right">
          <div className="pic-canvas">
            <Memory step={step} order={res?.snap?.names.map((n) => n.name) ?? []} />
          </div>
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
