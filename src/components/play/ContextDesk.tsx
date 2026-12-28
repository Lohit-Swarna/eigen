import { useState } from 'react'
import { PlayHead, PlayWin, usePlay } from './shell'

export interface DeskItem {
  id: string
  label: string
  tokens: number
}
export interface DeskTask {
  goal: string
  question: string
  budget: number
  items: DeskItem[]
  /** Items the answer depends on. */
  needs: string[]
  right: string
  /** What the model says when a needed item is missing, by item. */
  guess: Record<string, string>
  hint: string
  win: string
}

/** Choose what goes on the model’s desk. Too little and it guesses; too much and it won’t fit. */
export function ContextDesk({ id, tasks }: { id: string; tasks: DeskTask[] }) {
  const { first, isSolved, markSolved } = usePlay(id, tasks.length)
  const [at, setAt] = useState(first)
  const [on, setOn] = useState<Set<string>>(new Set())
  const [asked, setAsked] = useState(false)
  const [fresh, setFresh] = useState<number | null>(null)
  const [hint, setHint] = useState(false)
  const t = tasks[at]
  const used = t.items.filter((x) => on.has(x.id)).reduce((a, x) => a + x.tokens, 0)
  const over = used > t.budget
  const missing = t.needs.filter((n) => !on.has(n))

  const flip = (k: string) => {
    const n = new Set(on)
    if (n.has(k)) n.delete(k)
    else n.add(k)
    setOn(n)
    setAsked(false)
  }
  const ask = () => {
    setAsked(true)
    if (!over && !missing.length && !isSolved(at)) {
      markSolved(at)
      setFresh(at)
    }
  }
  const go = (i: number) => {
    setAt(i)
    setOn(new Set())
    setAsked(false)
    setFresh(null)
    setHint(false)
  }
  const reply = over
    ? 'Too much to fit. The request is refused, or the oldest text gets cut, before the model ever sees your question.'
    : missing.length
      ? (t.guess[missing[0]] ?? 'It guesses, because what it needed was never on the desk.')
      : t.right

  return (
    <div className="play">
      <PlayHead id={id} count={tasks.length} at={at} go={go} goal={t.goal} />
      <div className="play-grid">
        <div className="play-left">
          <span className="label">Put on the desk</span>
          <div className="loop-tools">
            {t.items.map((x) => (
              <label key={x.id} className={`loop-tool desk-item${on.has(x.id) ? ' on' : ''}`}>
                <input type="checkbox" checked={on.has(x.id)} onChange={() => flip(x.id)} />
                <span className="n">{x.label}</span>
                <span className="tok">{x.tokens.toLocaleString('en-IN')} tokens</span>
              </label>
            ))}
          </div>
          <div className="play-actions">
            <button className="btn small" onClick={ask}>
              Ask the model
            </button>
            {!isSolved(at) && (
              <button className="btn small ghost" onClick={() => setHint(true)}>
                Hint
              </button>
            )}
          </div>
          {hint && !isSolved(at) && <p className="play-hint">{t.hint}</p>}
        </div>
        <div className="play-right">
          <div className="desk">
            <div className="desk-top">
              <span className="label">the context window</span>
              <span className={`desk-count${over ? ' over' : ''}`}>
                {used.toLocaleString('en-IN')} / {t.budget.toLocaleString('en-IN')} tokens
              </span>
            </div>
            <div className="desk-bar">
              {t.items
                .filter((x) => on.has(x.id))
                .map((x) => (
                  <div key={x.id} className={`desk-block${t.needs.includes(x.id) ? ' need' : ''}`} style={{ flexGrow: x.tokens, flexBasis: 0 }} title={x.label}>
                    <span>{x.label}</span>
                  </div>
                ))}
              {!over && <div className="desk-free" style={{ flexGrow: t.budget - used, flexBasis: 0 }} />}
            </div>
            {over && <p className="desk-warn">Over the limit by {(used - t.budget).toLocaleString('en-IN')} tokens.</p>}
            <div className="loop-user">
              <span className="label">question</span> {t.question}
            </div>
            {asked && (
              <div className={`loop-line ${!over && !missing.length ? 'done' : 'stuck'}`}>
                <span className="label">{!over && !missing.length ? 'answer' : 'model'}</span>
                <span className="t">{reply}</span>
              </div>
            )}
          </div>
          {(isSolved(at) || fresh === at) && <PlayWin fresh={fresh === at} text={t.win} next={at < tasks.length - 1 ? () => go(at + 1) : undefined} />}
        </div>
      </div>
    </div>
  )
}
