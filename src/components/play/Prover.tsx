import { useMemo, useState } from 'react'
import { useProgress } from '../../lib/progress'
import { highlightAs } from '../python/highlight'
import { C, Stage, T } from '../picture/kit'

type Env = Record<string, number>
export interface ProverChallenge {
  goal: string
  /** The proof goal, in the contract's words. */
  goalText: string
  vars: { name: string; max: number }[]
  holds: (e: Env) => boolean
  choices: { text: string; when: (e: Env) => boolean }[]
  /** The caller's code with the chosen check written in. */
  code: (check: string) => string
  hint: string
  win: string
  /** When set, only this choice solves it (say, the one with no check at all). */
  only?: number
  /** What to say when a choice proves it but isn't the one wanted. */
  closer?: string
}

/** Every combination of values, a few thousand at most. */
function* all(vars: { name: string; max: number }[], step: number[]): Generator<Env> {
  if (vars.length === 1) for (let a = 0; a <= vars[0].max; a += step[0]) yield { [vars[0].name]: a }
  else for (let a = 0; a <= vars[0].max; a += step[0]) for (let b = 0; b <= vars[1].max; b += step[1]) yield { [vars[0].name]: a, [vars[1].name]: b }
}

/** You play the prover: pick the check a caller makes, and see whether it guarantees the goal for every possible value. */
export function Prover({ id, challenges }: { id: string; challenges: ProverChallenge[] }) {
  const solvedMap = useProgress((s) => s.practice)
  const solve = useProgress((s) => s.solve)
  const key = (i: number) => `${id}:play${i}`
  const [at, setAt] = useState(Math.max(0, challenges.findIndex((_, i) => !solvedMap[key(i)])))
  const [pick, setPick] = useState<number | null>(null)
  const [fresh, setFresh] = useState<number | null>(null)
  const [hint, setHint] = useState(false)
  const c = challenges[at]
  const solved = !!solvedMap[key(at)]

  const result = useMemo(() => {
    if (pick === null) return null
    const when = c.choices[pick].when
    let bad: Env | null = null
    for (const e of all(c.vars, c.vars.map(() => 1))) if (when(e) && !c.holds(e)) {
      bad = e
      break
    }
    return { proved: !bad, bad }
  }, [pick, c])

  const choose = (i: number) => {
    setPick(i)
    const when = c.choices[i].when
    let ok = true
    for (const e of all(c.vars, c.vars.map(() => 1))) if (when(e) && !c.holds(e)) {
      ok = false
      break
    }
    if (ok && (c.only === undefined || i === c.only) && !solvedMap[key(at)]) {
      solve(key(at), true)
      setFresh(at)
    }
  }
  const go = (i: number) => {
    setAt(i)
    setPick(null)
    setFresh(null)
    setHint(false)
  }
  const nSolved = challenges.filter((_, i) => solvedMap[key(i)]).length
  const code = c.code(pick === null ? '' : c.choices[pick].text)

  // The picture: every value the variables can take. Grey can't happen, green is safe, red breaks the goal.
  const when = pick === null ? () => true : c.choices[pick].when
  let picture
  if (c.vars.length === 1) {
    const v = c.vars[0]
    const w = Math.min(56, 560 / (v.max + 1))
    picture = (
      <Stage label="Every value the index can take, coloured by whether it's safe">
        <T x={320} y={60} size={15} c={C.ink2}>{`goal: ${c.goalText}`}</T>
        {Array.from({ length: v.max + 1 }, (_, n) => {
          const e = { [v.name]: n }
          const can = when(e)
          const fill = !can ? C.paper3 : c.holds(e) ? C.sageSoft : C.redSoft
          return (
            <g key={n}>
              <rect x={40 + n * w} y={150} width={w - 4} height={70} fill={fill} stroke={can ? C.ink : C.rule} strokeWidth={1.2} style={{ transition: 'fill .4s' }} />
              <T x={40 + n * w + (w - 4) / 2} y={194} size={18} mono c={can ? C.ink : C.ink3}>
                {n}
              </T>
            </g>
          )
        })}
        <T x={320} y={262} size={13} c={C.ink3}>{`possible values of ${v.name}`}</T>
      </Stage>
    )
  } else {
    const [a, b] = c.vars
    const n = 16
    const cell = 19
    picture = (
      <Stage label="Every pair of values, coloured by whether the sum fits">
        <T x={500} y={60} size={15} c={C.ink2}>{`goal: ${c.goalText}`}</T>
        {Array.from({ length: n }, (_, i) =>
          Array.from({ length: n }, (_, j) => {
            // each cell covers a block of values; check every one of them
            const sa = Math.ceil((a.max + 1) / n)
            const sb = Math.ceil((b.max + 1) / n)
            let can = false
            let broke = false
            for (let x = i * sa; x < Math.min(a.max + 1, (i + 1) * sa); x++)
              for (let y = j * sb; y < Math.min(b.max + 1, (j + 1) * sb); y++) {
                const e = { [a.name]: x, [b.name]: y }
                if (when(e)) {
                  can = true
                  if (!c.holds(e)) broke = true
                }
              }
            const fill = !can ? C.paper3 : broke ? C.redSoft : C.sageSoft
            return <rect key={`${i}-${j}`} x={50 + i * cell} y={366 - (j + 1) * cell} width={cell - 1} height={cell - 1} fill={fill} style={{ transition: 'fill .4s' }} />
          }),
        )}
        <T x={60 + (n * cell) / 2} y={384} size={13} c={C.ink3}>{`${a.name}: 0 → ${a.max}`}</T>
        <T x={40} y={360 - (n * cell) / 2} size={13} c={C.ink3}>{b.name}</T>
        <T x={500} y={150} size={14} c={C.sage}>green: always fits</T>
        <T x={500} y={176} size={14} c={C.red}>red: can overflow</T>
        <T x={500} y={202} size={14} c={C.ink3}>grey: ruled out by the check</T>
      </Stage>
    )
  }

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
          <span className="label">The caller checks first</span>
          <div className="own-ops prover-ops">
            {c.choices.map((ch, i) => (
              <button key={i} className={`btn small${pick === i ? ' solid' : ''}`} onClick={() => choose(i)}>
                <code>{ch.text || 'nothing'}</code>
              </button>
            ))}
          </div>
          <pre className="pic-code own-code">
            {code.split('\n').map((ln, i) => (
              <div key={i} className="pic-line">
                <span className="ln">{i + 1}</span>
                <span>{highlightAs(ln, 'rust')}</span>
              </div>
            ))}
          </pre>
          {result && (
            <p className={result.proved ? 'play-out' : 'play-err'}>
              {result.proved ? (
                <>
                  <span className="label">proof</span> holds for every possible value
                </>
              ) : (
                `Not proved. Counterexample: ${Object.entries(result.bad!)
                  .map(([k, v]) => `${k} = ${v}`)
                  .join(', ')}`
              )}
            </p>
          )}
          {result?.proved && c.only !== undefined && pick !== c.only && !solved && <p className="play-hint">{c.closer}</p>}
          <div className="play-actions">
            {!solved && (
              <button className="btn small ghost" onClick={() => setHint(true)}>
                Hint
              </button>
            )}
          </div>
          {hint && !solved && <p className="play-hint">{c.hint}</p>}
          <p className="play-legend">You’re the prover here: this checks every possible value, the way a proof has to cover them all.</p>
        </div>
        <div className="play-right">
          <div className="pic-canvas">{picture}</div>
          {(solved || fresh === at) && (
            <div className={`play-win${fresh === at ? ' fresh' : ''}`} role="status">
              <span className="play-burst" aria-hidden>
                {Array.from({ length: 12 }, (_, i) => (
                  <i key={i} style={{ ['--a' as string]: `${i * 30}deg` }} />
                ))}
              </span>
              <strong>Proved.</strong> {c.win}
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
