import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useProgress } from '../../lib/progress'
import { checkPython, tracePython } from '../../lib/python/runtime'
import type { PyObject, Trace, TraceStep } from '../../lib/python/types'
import { At, C, Crate, Stage, T, Tag } from '../picture/kit'

type Test = { expr: string; expect: string } | { stdout: string }
export interface TraceChallenge {
  goal: string
  starter: string
  tests: Test[]
  hint: string
  win: string
  /** Patterns the code must use, with what to say when one is missing. */
  needs?: [RegExp, string][]
  /** A drawing behind the memory picture that reacts to a variable's value (its repr). */
  scene?: (get: (name: string) => string | undefined) => ReactNode
}

const FILL: Record<string, string> = { int: C.blueSoft, float: C.ochreSoft, str: C.sageSoft, bool: C.redSoft, list: C.paper, dict: C.paper, NoneType: C.paper3 }
const TAGC = [C.red, C.blue, C.sage, C.ochre, C.ink2]
const cut = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + '…' : s)

/** How wide each box of a list should be, so its items fit. */
export const cellW = (o: PyObject, objects: Record<string, PyObject>) => Math.min(110, Math.max(54, 14 + Math.max(0, ...(o.items ?? []).slice(0, 8).map((r) => (objects[r]?.repr ?? '').length)) * 8.6))

function Obj({ o, objects, x, y }: { o: PyObject; objects: Record<string, PyObject>; x: number; y: number }) {
  if (o.type === 'list' || o.type === 'tuple') {
    const items = o.items ?? []
    const w = cellW(o, objects)
    return (
      <g>
        {items.slice(0, 8).map((ref, i) => (
          <g key={i} className="play-pop">
            <rect x={x + i * w} y={y} width={w} height={54} fill={C.paper} stroke={C.ink} strokeWidth={1.3} />
            <T x={x + i * w + w / 2} y={y + 34} size={14} mono>
              {cut(objects[ref]?.repr ?? '?', 12)}
            </T>
            <T x={x + i * w + w / 2} y={y + 72} size={11} c={C.ink3} mono>
              {i}
            </T>
          </g>
        ))}
        {!items.length && (
          <T x={x + 40} y={y + 34} size={16} mono c={C.ink3}>
            [ ]
          </T>
        )}
        <T x={x + Math.max(1, Math.min(8, items.length)) * w + 10} y={y + 32} size={11} c={C.ink3} mono anchor="start">
          {`${o.label ?? o.type} · ${o.len ?? items.length}`}
        </T>
      </g>
    )
  }
  if (o.type === 'dict') {
    const pairs = o.pairs ?? []
    return (
      <g>
        {pairs.slice(0, 5).map(([k, v], i) => (
          <g key={i}>
            <rect x={x} y={y + i * 30} width={110} height={30} fill={C.paper3} stroke={C.ink} strokeWidth={1.1} />
            <rect x={x + 110} y={y + i * 30} width={90} height={30} fill={C.paper} stroke={C.ink} strokeWidth={1.1} />
            <T x={x + 55} y={y + i * 30 + 20} size={13} mono>
              {cut(objects[k]?.repr ?? k, 11)}
            </T>
            <T x={x + 155} y={y + i * 30 + 20} size={13} mono>
              {cut(objects[v]?.repr ?? v, 9)}
            </T>
          </g>
        ))}
      </g>
    )
  }
  if (o.type === 'function') {
    const name = /function (\w+)/.exec(o.repr ?? '')?.[1] ?? 'f'
    return <Crate x={x} y={y} value={`${cut(name, 12)}()`} kind="a function" w={170} h={64} size={16} fill={C.ochreSoft} />
  }
  const text = o.repr ?? o.type
  return <Crate x={x} y={y} value={cut(text, 12)} kind={o.label ?? o.type} w={150} h={64} size={text.length > 7 ? 16 : 24} fill={FILL[o.type] ?? C.paper} />
}

export function Memory({ step, order, scene }: { step?: TraceStep; order: string[]; scene?: ReactNode }) {
  const g = step?.frames.find((f) => f.name === 'Global')
  const names = (g?.names ?? []).filter((n) => !n.name.startsWith('_'))
  const refs: string[] = []
  for (const n of order) {
    const r = names.find((x) => x.name === n)?.ref
    if (r && !refs.includes(r)) refs.push(r)
  }
  // Flow the values left to right, wrapping to a new row when one won't fit.
  const sizeOf = (r: string) => {
    const o = step?.objects[r]
    if (!o) return { w: 150, h: 64 }
    if (o.type === 'list' || o.type === 'tuple') return { w: Math.max(1, Math.min(8, o.items?.length ?? 0)) * cellW(o, step!.objects) + 70, h: 80 }
    if (o.type === 'dict') return { w: 210, h: Math.max(1, Math.min(5, o.pairs?.length ?? 0)) * 30 }
    return { w: o.type === 'function' ? 170 : 150, h: 64 }
  }
  const spots: { x: number; y: number }[] = []
  {
    let x = 30
    let y = 70
    let rowH = 0
    for (const r of refs) {
      const { w, h } = sizeOf(r)
      if (x > 30 && x + w > 620) {
        x = 30
        y += rowH + 62
        rowH = 0
      }
      spots.push({ x, y })
      x += w + 40
      rowH = Math.max(rowH, h)
    }
  }
  const pos = (i: number) => spots[i]
  const per = new Map<string, number>()
  return (
    <Stage label="Your program's names and values">
      {scene}
      {refs.map((r, i) => {
        const o = step?.objects[r]
        if (!o) return null
        const p = pos(i)
        if (p.y > 360) return null
        return (
          <At key={r} x={0} y={0}>
            <Obj o={o} objects={step!.objects} x={p.x} y={p.y} />
          </At>
        )
      })}
      {order.map((n, k) => {
        const r = names.find((x) => x.name === n)?.ref
        const i = r ? refs.indexOf(r) : -1
        if (i < 0 || !spots[i] || spots[i].y > 360) return null
        const c = per.get(r!) ?? 0
        per.set(r!, c + 1)
        const p = pos(i)
        return (
          <At key={n} x={p.x + 10 + c * 14} y={p.y - 40 - c * 30}>
            <Tag x={0} y={0} text={n} c={TAGC[k % TAGC.length]} />
          </At>
        )
      })}
      {!refs.length && (
        <T x={320} y={200} size={16} c={C.ink3}>
          Your names and values appear here
        </T>
      )}
    </Stage>
  )
}

/** Real Python as you type: the memory picture, which lines ran and how often, and challenges to solve. */
export function LiveTrace({ id, challenges }: { id: string; challenges: TraceChallenge[] }) {
  const solvedMap = useProgress((s) => s.practice)
  const solve = useProgress((s) => s.solve)
  const key = (i: number) => `${id}:play${i}`
  const [at, setAt] = useState(Math.max(0, challenges.findIndex((_, i) => !solvedMap[key(i)])))
  const [codes, setCodes] = useState(() => challenges.map((c) => c.starter))
  const [trace, setTrace] = useState<Trace | null>(null)
  const [ranCode, setRanCode] = useState('')
  const [status, setStatus] = useState<'idle' | 'starting' | 'running' | 'ready'>('idle')
  const [step, setStep] = useState<number | null>(null)
  const [fresh, setFresh] = useState<number | null>(null)
  const [hint, setHint] = useState(false)
  const [failed, setFailed] = useState<string | null>(null)
  const c = challenges[at]
  const code = codes[at]
  const solved = !!solvedMap[key(at)]
  const timer = useRef<number | undefined>(undefined)
  const seq = useRef(0)

  useEffect(() => {
    const n = ++seq.current
    const t = window.setTimeout(async () => {
      setStatus((s) => (s === 'idle' ? 'starting' : 'running'))
      try {
        const tr = await tracePython(code)
        if (n !== seq.current) return
        setTrace(tr)
        setRanCode(code)
        setStep(null)
        setStatus('ready')
        if (!tr.error && !solvedMap[key(at)]) {
          const r = await checkPython(code, c.tests)
          if (n !== seq.current) return
          const miss = (c.needs ?? []).find(([re]) => !re.test(code))
          if (!r.error && r.tests.every((x) => x.ok) && miss) setFailed(miss[1])
          else if (!r.error && r.tests.every((x) => x.ok)) {
            solve(key(at), true)
            setFresh(at)
            setFailed(null)
          } else setFailed('the result isn’t right yet.')
        }
      } catch (e) {
        if (n === seq.current) {
          setStatus('ready')
          setFailed(String(e))
        }
      }
    }, 700)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [code, at])

  const steps = useMemo(() => (trace?.steps ?? []).filter((s) => s.event === 'line' || s.event === 'end'), [trace])
  const last = steps[steps.length - 1]
  const shown = step === null ? last : steps[step]
  const order = useMemo(() => {
    const seen: string[] = []
    for (const s of steps) for (const n of s.frames.find((f) => f.name === 'Global')?.names ?? []) if (!seen.includes(n.name) && !n.name.startsWith('_')) seen.push(n.name)
    return seen
  }, [steps])
  // How many times each line ran, up to the step on show.
  const runs = useMemo(() => {
    const m = new Map<number, number>()
    const upto = step === null ? steps.length : step + 1
    for (let i = 0; i < upto; i++) if (steps[i].event === 'line') m.set(steps[i].line, (m.get(steps[i].line) ?? 0) + 1)
    return m
  }, [steps, step])
  const get = (n: string) => {
    const s = shown
    const ref = s?.frames.find((f) => f.name === 'Global')?.names.find((x) => x.name === n)?.ref
    return ref ? s!.objects[ref]?.repr : undefined
  }

  const play = () => {
    window.clearInterval(timer.current)
    let k = 0
    setStep(0)
    timer.current = window.setInterval(() => {
      k++
      if (k >= steps.length) {
        window.clearInterval(timer.current)
        setStep(null)
      } else setStep(k)
    }, 650)
  }
  useEffect(() => () => window.clearInterval(timer.current), [])
  const go = (i: number) => {
    window.clearInterval(timer.current)
    setStep(null)
    setFresh(null)
    setHint(false)
    setFailed(null)
    setAt(i)
  }
  const lines = code.split('\n')
  const stale = ranCode !== code
  const nowLine = step === null ? null : shown?.line
  const nSolved = challenges.filter((_, i) => solvedMap[key(i)]).length
  const error = trace?.error ?? shown?.error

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
            <div className="play-gutter runs" aria-hidden>
              {lines.map((ln, i) => {
                const n = runs.get(i + 1) ?? 0
                const blank = !ln.trim() || ln.trim().startsWith('#')
                return (
                  <div key={i} className={`${i + 1 === nowLine ? 'now' : ''}${!blank && !n && !stale && trace ? ' skip' : ''}`} title={n ? `ran ${n} ${n === 1 ? 'time' : 'times'}` : undefined}>
                    <span className="n">{i + 1}</span>
                    <span className="x">{!blank && n > 1 && !stale ? `×${n}` : ''}</span>
                  </div>
                )
              })}
            </div>
            <textarea spellCheck={false} aria-label="Your Python" value={code} rows={Math.max(7, lines.length + 1)} onChange={(e) => setCodes((cs) => cs.map((x, i) => (i === at ? e.target.value : x)))} />
          </div>
          {status === 'starting' ? (
            <p className="play-out">Starting Python…</p>
          ) : error ? (
            <p className="play-err">{error}</p>
          ) : (
            <p className="play-out">
              <span className="label">output</span> {(shown?.stdout ?? '').trim().split('\n').slice(-4).join('  ·  ') || '—'}
            </p>
          )}
          <p className="play-legend">
            <span className="x">×3</span> ran three times · <span className="skip">dim</span> never ran
          </p>
          <div className="play-actions">
            <button className="btn small" onClick={play} disabled={!steps.length || stale}>
              Replay line by line
            </button>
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
          {failed && !solved && !error && !stale && <p className="play-hint muted">Not yet: {failed}</p>}
        </div>
        <div className="play-right">
          <div className="pic-canvas">
            <Memory step={shown} order={order} scene={c.scene?.(get)} />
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
