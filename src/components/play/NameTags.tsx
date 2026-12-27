import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useProgress } from '../../lib/progress'
import { At, C, Crate, Stage, T, Tag } from '../picture/kit'
import { run, show, type Snap, type Val } from './tiny'

export interface Challenge {
  /** What to make happen, in one line. */
  goal: string
  starter: string
  /** True when the final state (and the code) meets the goal. */
  check: (get: (name: string) => Val | undefined, s: Snap, code: string) => boolean
  hint: string
  /** Something drawn behind the crates that reacts to the state, like a bus filling up. */
  scene?: (get: (name: string) => Val | undefined) => ReactNode
  /** One line said when it’s solved. */
  win: string
}

const FILL: Record<Val['kind'], string> = { int: C.blueSoft, float: C.ochreSoft, str: C.sageSoft, bool: C.redSoft }
const TAGC = [C.red, C.blue, C.sage, C.ochre, C.ink2]

/** Where crate number `slot` sits on the stage. */
const spot = (slot: number) => ({ x: 40 + (slot % 3) * 200, y: 96 + Math.floor(slot / 3) * 130 })

function Picture({ snap, order, scene }: { snap?: Snap; order: string[]; scene?: ReactNode }) {
  const vals = snap?.vals ?? []
  const slotOf = new Map(vals.map((v, i) => [v.id, i]))
  const perCrate = new Map<number, number>()
  return (
    <Stage label="Your variables as name tags on value crates">
      {scene}
      {vals.map((v, i) => {
        const p = spot(i)
        const text = show(v)
        return (
          <At key={v.id} x={p.x} y={p.y}>
            <g className="play-pop">
              <Crate x={0} y={0} value={text.length > 9 ? text.slice(0, 8) + '…' : text} kind={v.kind} w={160} h={74} size={text.length > 6 ? 18 : 26} fill={FILL[v.kind]} />
            </g>
          </At>
        )
      })}
      {order.map((name, k) => {
        const id = snap?.names[name]
        if (id === undefined || !slotOf.has(id)) return null
        const n = perCrate.get(id) ?? 0
        perCrate.set(id, n + 1)
        const p = spot(slotOf.get(id)!)
        return (
          <At key={name} x={p.x + 14 + n * 0} y={p.y - 32 - n * 30}>
            <Tag x={0} y={0} text={name} c={TAGC[k % TAGC.length]} />
          </At>
        )
      })}
      {!vals.length && (
        <T x={320} y={200} size={16} c={C.ink3}>
          Type a line like seats = 40
        </T>
      )}
    </Stage>
  )
}

/** A playground: type Python on the left, watch name tags and value crates move on the right. */
export function NameTags({ id, challenges }: { id: string; challenges: Challenge[] }) {
  const solvedMap = useProgress((s) => s.practice)
  const solve = useProgress((s) => s.solve)
  const key = (i: number) => `${id}:play${i}`
  const firstOpen = Math.max(0, challenges.findIndex((_, i) => !solvedMap[key(i)]))
  const [at, setAt] = useState(firstOpen)
  const [codes, setCodes] = useState(() => challenges.map((c) => c.starter))
  const [step, setStep] = useState<number | null>(null)
  const [justWon, setJustWon] = useState<number | null>(null)
  const [showHint, setShowHint] = useState(false)
  const c = challenges[at]
  const code = codes[at]
  const result = useMemo(() => run(code), [code])
  // Hold mistakes back for a moment, so half-typed lines don't flash red.
  const [settled, setSettled] = useState(code)
  useEffect(() => {
    const t = window.setTimeout(() => setSettled(code), 700)
    return () => window.clearTimeout(t)
  }, [code])
  const error = settled === code ? result.error : undefined
  const snaps = result.snaps
  const shown = step === null ? snaps[snaps.length - 1] : snaps[Math.min(step, snaps.length - 1)]
  const order = useMemo(() => {
    const seen: string[] = []
    for (const s of snaps) for (const n of Object.keys(s.names)) if (!seen.includes(n)) seen.push(n)
    return seen
  }, [snaps])
  const final = snaps[snaps.length - 1]
  const getIn = (s?: Snap) => (n: string) => (s && n in s.names ? s.vals.find((v) => v.id === s.names[n]) : undefined)
  const ok = !result.error && !!final && c.check(getIn(final), final, code)
  const solved = !!solvedMap[key(at)]
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (!ok || solved) return
    const t = window.setTimeout(() => {
      solve(key(at), true)
      setJustWon(at)
    }, 500)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ok, solved, at])

  const replay = () => {
    window.clearInterval(timer.current)
    let k = 0
    setStep(0)
    timer.current = window.setInterval(() => {
      k++
      if (k >= snaps.length) {
        window.clearInterval(timer.current)
        setStep(null)
      } else setStep(k)
    }, 900)
  }
  useEffect(() => () => window.clearInterval(timer.current), [])

  const go = (i: number) => {
    window.clearInterval(timer.current)
    setStep(null)
    setShowHint(false)
    setJustWon(null)
    setAt(i)
  }
  const nSolved = challenges.filter((_, i) => solvedMap[key(i)]).length
  const lines = code.split('\n')
  const activeLine = step === null ? null : shown?.line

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
                <div key={i} className={i + 1 === activeLine ? 'now' : i + 1 === error?.line ? 'bad' : ''}>
                  {i + 1}
                </div>
              ))}
            </div>
            <textarea
              spellCheck={false}
              aria-label="Your Python"
              value={code}
              rows={Math.max(6, lines.length + 1)}
              onChange={(e) => {
                const v = e.target.value
                setStep(null)
                setCodes((cs) => cs.map((x, i) => (i === at ? v : x)))
              }}
            />
          </div>
          {error ? (
            <p className="play-err">
              Line {error.line}: {error.msg}
            </p>
          ) : (
            <p className="play-out">
              <span className="label">print shows</span> {shown?.out.length ? shown.out.join('  ·  ') : '—'}
            </p>
          )}
          <div className="play-actions">
            <button className="btn small" onClick={replay} disabled={!snaps.length}>
              Replay line by line
            </button>
            <button className="btn small ghost" onClick={() => setCodes((cs) => cs.map((x, i) => (i === at ? c.starter : x)))}>
              Reset
            </button>
            {!solved && (
              <button className="btn small ghost" onClick={() => setShowHint(true)}>
                Hint
              </button>
            )}
          </div>
          {showHint && !solved && <p className="play-hint">{c.hint}</p>}
        </div>
        <div className="play-right pic-canvas">
          <Picture snap={shown} order={order} scene={c.scene?.(getIn(shown))} />
          {(solved || justWon === at) && (
            <div className={`play-win${justWon === at ? ' fresh' : ''}`} role="status">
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
