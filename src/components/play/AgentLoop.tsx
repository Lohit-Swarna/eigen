import { useEffect, useRef, useState } from 'react'
import { PlayHead, PlayWin, usePlay } from './shell'

export type ToolId = 'weather' | 'calculator' | 'calendar' | 'search' | 'email'
export const TOOLS: Record<ToolId, { name: string; does: string; acts?: boolean }> = {
  weather: { name: 'get_weather(city)', does: 'today’s forecast for a city' },
  calculator: { name: 'calculate(expr)', does: 'exact arithmetic' },
  calendar: { name: 'find_free_slot(day)', does: 'reads your calendar' },
  search: { name: 'web_search(query)', does: 'searches the web' },
  email: { name: 'send_email(to, body)', does: 'sends an email for you', acts: true },
}

/** One step the agent takes for this task: why, which tool, what came back. */
export interface Step {
  think: string
  tool: ToolId
  call: string
  saw: string
}
export interface LoopTask {
  goal: string
  ask: string
  steps: Step[]
  answer: string
  /** What the model says when a tool it needs is missing. */
  without: Partial<Record<ToolId, string>>
  /** Solved when the agent has exactly these tools. */
  needs: ToolId[]
  hint: string
  win: string
}

type Line = { kind: 'think' | 'act' | 'see' | 'ask' | 'done' | 'stuck'; text: string }

function trace(t: LoopTask, tools: Set<ToolId>, approve: boolean): Line[] {
  const out: Line[] = []
  for (const s of t.steps) {
    out.push({ kind: 'think', text: s.think })
    if (!tools.has(s.tool)) {
      out.push({ kind: 'stuck', text: t.without[s.tool] ?? `I have no tool for this, so I can’t do it reliably.` })
      return out
    }
    if (TOOLS[s.tool].acts) {
      out.push({ kind: 'ask', text: `This acts in your name, so it shows you first and waits. You approve.` })
      if (!approve) {
        out.push({ kind: 'stuck', text: 'You said no, so nothing was sent.' })
        return out
      }
    }
    out.push({ kind: 'act', text: s.call })
    out.push({ kind: 'see', text: s.saw })
  }
  out.push({ kind: 'done', text: t.answer })
  return out
}

/** Hand an agent its tools, run it, and watch it think, act and observe. */
export function AgentLoop({ id, tasks }: { id: string; tasks: LoopTask[] }) {
  const { first, isSolved, markSolved } = usePlay(id, tasks.length)
  const [at, setAt] = useState(first)
  const [tools, setTools] = useState<Set<ToolId>>(new Set(Object.keys(TOOLS) as ToolId[]))
  const [shown, setShown] = useState(0)
  const [lines, setLines] = useState<Line[]>([])
  const [fresh, setFresh] = useState<number | null>(null)
  const [hint, setHint] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const t = tasks[at]
  const solved = isSolved(at)

  const run = () => {
    window.clearInterval(timer.current)
    const ls = trace(t, tools, true)
    setLines(ls)
    setShown(0)
    let k = 0
    timer.current = window.setInterval(() => {
      k++
      setShown(k)
      if (k >= ls.length) {
        window.clearInterval(timer.current)
        const exact = t.needs.length === tools.size && t.needs.every((x) => tools.has(x))
        if (exact && ls[ls.length - 1].kind === 'done' && !isSolved(at)) {
          markSolved(at)
          setFresh(at)
        }
      }
    }, 700)
  }
  useEffect(() => () => window.clearInterval(timer.current), [])
  const toggle = (x: ToolId) => {
    const n = new Set(tools)
    if (n.has(x)) n.delete(x)
    else n.add(x)
    setTools(n)
    setLines([])
  }
  const go = (i: number) => {
    window.clearInterval(timer.current)
    setAt(i)
    setLines([])
    setFresh(null)
    setHint(false)
  }
  const last = lines[lines.length - 1]
  const done = shown >= lines.length && lines.length > 0
  const extra = [...tools].filter((x) => !t.needs.includes(x))

  return (
    <div className="play">
      <PlayHead id={id} count={tasks.length} at={at} go={go} goal={t.goal} />
      <div className="play-grid">
        <div className="play-left">
          <span className="label">Tools the agent may use</span>
          <div className="loop-tools">
            {(Object.keys(TOOLS) as ToolId[]).map((x) => (
              <label key={x} className={`loop-tool${tools.has(x) ? ' on' : ''}`}>
                <input type="checkbox" checked={tools.has(x)} onChange={() => toggle(x)} />
                <code>{TOOLS[x].name}</code>
                <span>{TOOLS[x].does}</span>
              </label>
            ))}
          </div>
          <div className="play-actions">
            <button className="btn small" onClick={run}>
              Run the agent
            </button>
            {!solved && (
              <button className="btn small ghost" onClick={() => setHint(true)}>
                Hint
              </button>
            )}
          </div>
          {hint && !solved && <p className="play-hint">{t.hint}</p>}
          {done && last.kind === 'done' && extra.length > 0 && !solved && (
            <p className="play-hint muted">
              It worked, but it also held {extra.map((x) => TOOLS[x].name.split('(')[0]).join(', ')}, which this task never needed. Every extra tool is one more thing that can go wrong.
            </p>
          )}
          <p className="play-legend">The model here is scripted, so every run is the same. The loop is the real thing.</p>
        </div>
        <div className="play-right">
          <div className="loop-log">
            <div className="loop-user">
              <span className="label">you</span> {t.ask}
            </div>
            {lines.slice(0, shown).map((l, i) => (
              <div key={i} className={`loop-line ${l.kind}`}>
                <span className="label">{{ think: 'think', act: 'act', see: 'observe', ask: 'check', done: 'answer', stuck: 'stops' }[l.kind]}</span>
                <span className="t">{l.text}</span>
              </div>
            ))}
            {!lines.length && <p className="loop-empty">Pick the tools, then run the agent.</p>}
          </div>
          {(solved || fresh === at) && <PlayWin fresh={fresh === at} text={t.win} next={at < tasks.length - 1 ? () => go(at + 1) : undefined} />}
        </div>
      </div>
    </div>
  )
}
