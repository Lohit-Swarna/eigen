import { useState } from 'react'
import { useProgress } from '../../lib/progress'
import { highlightAs } from '../python/highlight'
import { Arrow, At, C, Crate, Stage, T, Tag } from '../picture/kit'
import { check, OPS, type Op, type Verdict } from './ownership'

export interface OwnChallenge {
  goal: string
  done: (ops: Op[], v: Verdict) => boolean
  hint: string
  win: string
}

const ORDER: Op[] = ['ref1', 'ref2', 'read1', 'read2', 'mut', 'write', 'readA', 'move']

function Library({ ops, v }: { ops: Op[]; v: Verdict }) {
  const has = (o: Op) => ops.includes(o)
  const moved = has('move')
  const signed = has('write') && v.ok
  return (
    <Stage label="A book, its owner, and who has borrowed it">
      <At x={0} y={0}>
        <Crate x={240} y={150} value={signed ? 'Wings of Fire (signed)' : 'Wings of Fire'} kind="String" w={180} h={80} size={signed ? 13 : 16} fill={C.ochreSoft} />
      </At>
      <At x={moved ? 0 : 0} o={moved ? 0.35 : 1}>
        <Tag x={60} y={176} text="a" c={C.red} />
        <T x={70} y={222} size={12} c={C.ink3} mono anchor="start">
          {moved ? 'gave it away' : 'owner'}
        </T>
      </At>
      {!moved && <Arrow x1={120} y1={190} x2={235} y2={190} c={C.red} />}
      <At o={moved ? 1 : 0}>
        <Tag x={480} y={176} text="b" c={C.sage} />
        <Arrow x1={475} y1={190} x2={425} y2={190} c={C.sage} />
        <T x={490} y={222} size={12} c={C.ink3} mono anchor="start">
          new owner
        </T>
      </At>
      <At o={has('ref1') ? 1 : 0}>
        <Tag x={150} y={50} text="r1" c={C.blue} />
        <Arrow x1={190} y1={78} x2={270} y2={145} c={C.blue} dash="5 4" />
        <T x={205} y={112} size={13} c={C.blue} mono>
          &amp;
        </T>
      </At>
      <At o={has('ref2') ? 1 : 0}>
        <Tag x={300} y={50} text="r2" c={C.blue} />
        <Arrow x1={330} y1={78} x2={330} y2={145} c={C.blue} dash="5 4" />
        <T x={345} y={112} size={13} c={C.blue} mono>
          &amp;
        </T>
      </At>
      <At o={has('mut') ? 1 : 0}>
        <Tag x={440} y={60} text="m" c={C.ochre} />
        <Arrow x1={450} y1={88} x2={395} y2={145} c={C.ochre} sw={2.2} />
        <T x={455} y={120} size={13} c={C.ochre} mono>
          &amp;mut
        </T>
      </At>
      <T x={320} y={300} size={15} c={v.ok ? C.sage : C.red}>
        {v.ok ? (ops.length ? 'The compiler accepts this.' : 'Pick a step to add it to the program.') : v.plain}
      </T>
    </Stage>
  )
}

/** Build a program from steps; the book picture and the compiler's verdict follow. */
export function OwnershipPlay({ id, challenges }: { id: string; challenges: OwnChallenge[] }) {
  const solvedMap = useProgress((s) => s.practice)
  const solve = useProgress((s) => s.solve)
  const key = (i: number) => `${id}:play${i}`
  const [at, setAt] = useState(Math.max(0, challenges.findIndex((_, i) => !solvedMap[key(i)])))
  const [ops, setOps] = useState<Op[]>([])
  const [fresh, setFresh] = useState<number | null>(null)
  const [hint, setHint] = useState(false)
  const c = challenges[at]
  const v = check(ops)
  const solved = !!solvedMap[key(at)]
  const add = (o: Op) => {
    const next = [...ops, o]
    setOps(next)
    if (!solvedMap[key(at)] && c.done(next, check(next))) {
      solve(key(at), true)
      setFresh(at)
    }
  }
  const go = (i: number) => {
    setAt(i)
    setOps([])
    setFresh(null)
    setHint(false)
  }
  const lines = ['fn main() {', '    let mut a = String::from("Wings of Fire");', ...ops.map((o) => '    ' + OPS[o].code), '}']
  const nSolved = challenges.filter((_, i) => solvedMap[key(i)]).length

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
          <div className="own-ops">
            {ORDER.map((o) => (
              <button key={o} className="btn small" disabled={ops.includes(o)} onClick={() => add(o)}>
                {OPS[o].label}
              </button>
            ))}
          </div>
          <pre className="pic-code own-code">
            {lines.map((ln, i) => (
              <div key={i} className={`pic-line${!v.ok && v.line === i + 1 ? ' on' : ''}`}>
                <span className="ln">{i + 1}</span>
                <span>{highlightAs(ln, 'rust')}</span>
              </div>
            ))}
          </pre>
          <p className={v.ok ? 'play-out' : 'play-err'}>
            {v.ok ? (
              <>
                <span className="label">rustc</span> compiles
              </>
            ) : (
              `error[${v.code}]: ${v.msg}`
            )}
          </p>
          <div className="play-actions">
            <button className="btn small ghost" disabled={!ops.length} onClick={() => setOps(ops.slice(0, -1))}>
              Undo
            </button>
            <button className="btn small ghost" disabled={!ops.length} onClick={() => setOps([])}>
              Start over
            </button>
            {!solved && (
              <button className="btn small ghost" onClick={() => setHint(true)}>
                Hint
              </button>
            )}
          </div>
          {hint && !solved && <p className="play-hint">{c.hint}</p>}
          <p className="play-legend">These verdicts match what the real Rust compiler says for every program of up to four steps.</p>
        </div>
        <div className="play-right">
          <div className="pic-canvas">
            <Library ops={ops} v={v} />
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
