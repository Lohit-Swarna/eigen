import { useEffect, useRef, useState } from 'react'
import { tracePython } from '../../lib/python/runtime'
import { lessonsByBook } from '../../data/curriculum'
import { useProgress } from '../../lib/progress'
import type { Trace, TraceStep } from '../../lib/python/types'
import { prefersReducedMotion } from '../../lib/quality'
import { highlight } from './highlight'
import { MemoryDiagram, rowsOf } from './MemoryDiagram'

/** "frame:name" keys whose binding (or the object they hold) changed since the previous step. */
function changedNames(trace: Trace, i: number): Set<string> {
  const out = new Set<string>()
  if (i <= 0) return out
  const a = trace.steps[i - 1]
  const b = trace.steps[i]
  const before = new Map(rowsOf(a).map((r) => [r.frame + ':' + r.name, r.ref]))
  for (const r of rowsOf(b)) {
    const k = r.frame + ':' + r.name
    const old = before.get(k)
    if (old !== r.ref || JSON.stringify(a.objects[old ?? '']) !== JSON.stringify(b.objects[r.ref])) out.add(k)
  }
  return out
}

function describeStep(s: TraceStep, truncated?: number) {
  if (s.event === 'end') return s.error ? 'Stopped with an error' : truncated ? `Finished (the figure shows the first ${truncated} steps, then the end)` : 'Finished'
  if (s.event === 'return') return `${s.func}() returns ${s.returns}`
  return `Next: line ${s.line}`
}

/**
 * Code on top, memory below. Steps through a pre-computed (or live) trace
 * the way a debugger does: the marked line is the one about to run.
 */
export function TracePlayer({ code, trace, autoplay = true }: { code: string; trace: Trace; autoplay?: boolean }) {
  const last = Math.max(0, trace.steps.length - 1)
  const reduced = prefersReducedMotion()
  const [i, setI] = useState(reduced || !autoplay ? last : 0)
  const [playing, setPlaying] = useState(autoplay && !reduced)
  const lines = code.replace(/\n$/, '').split('\n')

  useEffect(() => {
    setI(prefersReducedMotion() || !autoplay ? last : 0)
    setPlaying(autoplay && !prefersReducedMotion())
  }, [trace, autoplay, last])

  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => setI((v) => (v >= last ? 0 : v + 1)), i >= last ? 3200 : 1100)
    return () => window.clearTimeout(id)
  }, [playing, i, last])

  const step = trace.steps[i]
  if (!step)
    return (
      <div className="fallback">
        <p>{trace.error ?? 'Nothing to show yet.'}</p>
      </div>
    )
  const marked = step.event === 'end' ? -1 : step.line

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
      <div className="code" style={{ margin: 0, borderTop: 0 }}>
        <pre style={{ maxHeight: '38vh', overflow: 'auto' }}>
          {lines.map((l, k) => {
            const n = k + 1
            const on = n === marked
            return (
              <div
                key={k}
                onClick={() => {
                  const target = trace.steps.findIndex((s, idx) => idx > 0 && s.line === n && s.event === 'line')
                  if (target >= 0) {
                    setPlaying(false)
                    setI(target)
                  }
                }}
                style={{ cursor: 'pointer', background: on ? 'rgba(200,64,28,0.09)' : undefined, boxShadow: on ? 'inset 2px 0 0 #c8401c' : undefined }}
              >
                <span className="ln">{on ? '→' : n}</span>
                {highlight(l)}
              </div>
            )
          })}
        </pre>
        {(step.stdout || step.error) && (
          <div className="out">
            {step.stdout}
            {step.error && <span style={{ color: '#c8401c' }}>{step.error}</span>}
          </div>
        )}
        <div className="code-bar">
          <span>
            {describeStep(step, trace.truncated)} · step {i + 1} of {last + 1}
          </span>
          <span style={{ display: 'flex', gap: 6 }}>
            <button className="btn small" onClick={() => (setPlaying(false), setI((v) => Math.max(0, v - 1)))} aria-label="Previous step">
              ←
            </button>
            <button className="btn small" onClick={() => setPlaying((p) => !p)}>
              {playing ? 'Pause' : 'Play'}
            </button>
            <button className="btn small" onClick={() => (setPlaying(false), setI((v) => Math.min(last, v + 1)))} aria-label="Next step">
              →
            </button>
          </span>
        </div>
      </div>
      <div style={{ flex: 1, minHeight: 0, padding: '10px 6px 6px', overflow: 'auto' }}>
        <MemoryDiagram step={step} prev={i > 0 ? trace.steps[i - 1] : undefined} changed={changedNames(trace, i)} />
      </div>
    </div>
  )
}

/** An editable program that runs in the browser with Pyodide, then plays its trace. */
export function PythonLab({ initial }: { initial: string }) {
  const [code, setCode] = useState(initial)
  const [ran, setRan] = useState<{ code: string; trace: Trace } | null>(null)
  const [status, setStatus] = useState<'idle' | 'loading' | 'running' | 'error'>('idle')
  const [msg, setMsg] = useState('')
  const firstRun = useRef(true)
  const ranPython = useProgress((s) => s.ranPython)
  const award = useProgress((s) => s.award)

  const run = async () => {
    setStatus(firstRun.current ? 'loading' : 'running')
    try {
      const trace = await tracePython(code)
      firstRun.current = false
      setRan({ code, trace })
      setStatus('idle')
      setMsg(trace.error ?? '')
      ranPython()
      award(lessonsByBook())
    } catch (e) {
      setStatus('error')
      setMsg('Python could not start in this browser. ' + String(e).slice(0, 120))
    }
  }

  if (ran)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div className="code-bar" style={{ borderTop: 0, borderBottom: '1px solid var(--rule)' }}>
          <span>{msg || 'Your program, one statement at a time'}</span>
          <button className="btn small" onClick={() => setRan(null)}>
            Edit code
          </button>
        </div>
        <div style={{ flex: 1, minHeight: 0 }}>
          <TracePlayer code={ran.code} trace={ran.trace} autoplay />
        </div>
      </div>
    )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="code" style={{ margin: 0, borderTop: 0, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <textarea className="code-editor" style={{ flex: 1 }} value={code} spellCheck={false} aria-label="Python code" onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') run()
          if (e.key === 'Tab') {
            e.preventDefault()
            const t = e.currentTarget
            const s = t.selectionStart
            setCode(code.slice(0, s) + '    ' + code.slice(t.selectionEnd))
            requestAnimationFrame(() => t.setSelectionRange(s + 4, s + 4))
          }
        }} />
        <div className="code-bar">
          <span>{status === 'loading' ? 'Starting Python in your browser (about 13 MB, only the first time)…' : status === 'running' ? 'Running…' : status === 'error' ? msg : 'Real Python 3, running in this page. Ctrl + Enter to run.'}</span>
          <button className="btn small solid" onClick={run} disabled={status === 'loading' || status === 'running'}>
            Run →
          </button>
        </div>
      </div>
    </div>
  )
}
