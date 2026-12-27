import { useEffect, useRef, useState } from 'react'
import { useProgress } from '../../lib/progress'
import { Output, type NativeOut } from '../native/NativeRun'
import { highlightAs } from '../python/highlight'
import { At, C, Stage, T } from '../picture/kit'
import outs from './gocounter.out.json'
import tmpl from './gocounter.tmpl.txt?raw'

export interface Setup {
  clerks: number
  close: boolean
  wait: boolean
}
export interface CounterChallenge {
  goal: string
  done: (s: Setup) => boolean
  hint: string
  win: string
}

const TICKETS = 12
const codeFor = (s: Setup) =>
  tmpl
    .replace('c <= 9', `c <= ${s.clerks}`)
    .replace('\tclose(queue)', s.close ? '\tclose(queue)' : '\t// close(queue)')
    .replace('\twg.Wait()', s.wait ? '\twg.Wait()' : '\t// wg.Wait()')

/** Where ticket t is after `round` rounds with this setup. */
function place(t: number, round: number, s: Setup) {
  const served = s.wait && round > 0 ? Math.min(TICKETS, round * s.clerks) : 0
  if (t < served) {
    const clerk = t % s.clerks
    return { x: 120 + clerk * 120, y: 300 - Math.floor(t / s.clerks) * 0, served: true, clerk }
  }
  return { x: 40 + (t - served) * 46, y: 70, served: false, clerk: -1 }
}

function Counter({ s, round }: { s: Setup; round: number }) {
  const rounds = Math.ceil(TICKETS / s.clerks)
  const finished = round >= rounds
  const stuck = s.wait && !s.close && finished
  const early = !s.wait && round > 0
  return (
    <Stage label="A ticket queue and clerks taking tickets from it">
      <rect x={30} y={52} width={580} height={56} fill="none" stroke={C.ink3} strokeDasharray="4 4" />
      <T x={30} y={44} size={12} c={C.ink3} mono anchor="start">
        {`queue  (${s.close ? 'closed when full' : 'never closed'})`}
      </T>
      {Array.from({ length: s.clerks }, (_, i) => (
        <g key={i}>
          <rect x={90 + i * 120} y={200} width={90} height={60} fill={stuck ? C.redSoft : C.blueSoft} stroke={C.ink} strokeWidth={1.3} />
          <T x={135 + i * 120} y={236} size={14} mono>
            {`clerk ${i + 1}`}
          </T>
          {stuck && (
            <T x={135 + i * 120} y={278} size={12} c={C.red}>
              waiting…
            </T>
          )}
        </g>
      ))}
      {Array.from({ length: TICKETS }, (_, t) => {
        const p = place(t, early ? 0 : round, s)
        const served = p.served
        const x = served ? 110 + p.clerk * 120 + (Math.floor(t / s.clerks) % 4) * 18 : p.x
        const y = served ? 300 + Math.floor(t / s.clerks / 4) * 22 : p.y
        return (
          <At key={t} x={x} y={y} slow>
            <rect x={0} y={0} width={served ? 16 : 36} height={served ? 16 : 30} fill={served ? C.sage : C.ochreSoft} stroke={C.ink} strokeWidth={1} />
            {!served && (
              <T x={18} y={20} size={12} mono>
                {t + 1}
              </T>
            )}
          </At>
        )
      })}
      <T x={320} y={384} size={14} c={stuck ? C.red : early ? C.red : finished ? C.sage : C.ink3}>
        {stuck ? 'The queue is empty, but nobody closed it, so every clerk waits forever.' : early ? 'main printed and quit before any clerk served a ticket.' : finished ? `All ${TICKETS} served in ${rounds} ${rounds === 1 ? 'round' : 'rounds'}.` : round > 0 ? `round ${round} of ${rounds}` : 'Press Run.'}
      </T>
    </Stage>
  )
}

/** A Go worker pool you set up with switches; the picture plays it and the output is what Go printed. */
export function GoCounter({ id, challenges, start }: { id: string; challenges: CounterChallenge[]; start: Setup }) {
  const solvedMap = useProgress((st) => st.practice)
  const solve = useProgress((st) => st.solve)
  const key = (i: number) => `${id}:play${i}`
  const [at, setAt] = useState(Math.max(0, challenges.findIndex((_, i) => !solvedMap[key(i)])))
  const [s, setS] = useState<Setup>(start)
  const [round, setRound] = useState(0)
  const [ran, setRan] = useState(false)
  const [fresh, setFresh] = useState<number | null>(null)
  const [hint, setHint] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const c = challenges[at]
  const solved = !!solvedMap[key(at)]
  const rounds = Math.ceil(TICKETS / s.clerks)

  const change = (n: Partial<Setup>) => {
    window.clearInterval(timer.current)
    setS({ ...s, ...n })
    setRound(0)
    setRan(false)
  }
  const run = () => {
    window.clearInterval(timer.current)
    setRan(false)
    let r = 0
    setRound(0)
    timer.current = window.setInterval(() => {
      r++
      setRound(r)
      if (r >= (s.wait ? rounds : 1)) {
        window.clearInterval(timer.current)
        setRan(true)
        if (!solvedMap[key(at)] && c.done(s)) {
          solve(key(at), true)
          setFresh(at)
        }
      }
    }, 750)
  }
  useEffect(() => () => window.clearInterval(timer.current), [])
  const go = (i: number) => {
    setAt(i)
    setFresh(null)
    setHint(false)
    setRound(0)
    setRan(false)
  }
  const out = (outs as Record<string, NativeOut>)[`${s.clerks},${+s.close},${+s.wait}`]
  const code = codeFor(s)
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
          <div className="go-controls">
            <span className="label">clerks</span>
            {[1, 2, 3, 4].map((n) => (
              <button key={n} className={`play-chip${s.clerks === n ? ' on' : ''}`} onClick={() => change({ clerks: n })}>
                {n}
              </button>
            ))}
          </div>
          <label className="go-toggle">
            <input type="checkbox" checked={s.close} onChange={(e) => change({ close: e.target.checked })} /> <code>close(queue)</code> once it’s full
          </label>
          <label className="go-toggle">
            <input type="checkbox" checked={s.wait} onChange={(e) => change({ wait: e.target.checked })} /> <code>wg.Wait()</code> before printing
          </label>
          <pre className="pic-code own-code go-code">
            {code
              .replace(/\n$/, '')
              .split('\n')
              .map((ln, i) => (
                <div key={i} className={`pic-line${/close\(queue\)|wg\.Wait\(\)|c <= \d/.test(ln) ? ' on' : ''}`}>
                  <span className="ln">{i + 1}</span>
                  <span>{highlightAs(ln, 'go')}</span>
                </div>
              ))}
          </pre>
          <div className="play-actions">
            <button className="btn small" onClick={run}>
              Run
            </button>
            {!solved && (
              <button className="btn small ghost" onClick={() => setHint(true)}>
                Hint
              </button>
            )}
          </div>
          {hint && !solved && <p className="play-hint">{c.hint}</p>}
        </div>
        <div className="play-right">
          <div className="pic-canvas">
            <Counter s={s} round={round} />
          </div>
          {ran && out && <Output out={out} lang="go" />}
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
