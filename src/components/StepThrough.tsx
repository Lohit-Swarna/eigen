import { useEffect, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from '../lib/quality'
import { highlightAs, type Lang } from './python/highlight'

export interface PreparedStep {
  /** line about to run, or just run, counted from 1 */
  line: number
  /** one sentence on what happens */
  note: string
  /** everything printed so far */
  out?: string
  /** marks a compile error at this line */
  error?: boolean
}

/**
 * For languages the browser can't run: a prepared run, stepped like a debugger.
 * The code sits on top; below it, a figure drawn for each step.
 */
export function StepThrough({ code, steps, draw, autoplay = true, lang, hl }: { code: string; steps: PreparedStep[]; draw: (i: number) => ReactNode; autoplay?: boolean; lang: string; hl: Lang }) {
  const last = steps.length - 1
  const reduced = prefersReducedMotion()
  const [i, setI] = useState(reduced || !autoplay ? last : 0)
  const [playing, setPlaying] = useState(autoplay && !reduced)
  useEffect(() => {
    if (!playing) return
    if (i >= last) {
      setPlaying(false)
      return
    }
    const id = window.setTimeout(() => setI((k) => k + 1), 1500)
    return () => window.clearTimeout(id)
  }, [playing, i, last])
  const s = steps[i]
  const lines = code.replace(/\n$/, '').split('\n')
  return (
    <div className="stepper">
      <div className="code stepper-code">
        <pre>
          {lines.map((l, k) => (
            <div
              key={k}
              className={'tr-line' + (k + 1 === s.line ? (s.error ? ' err' : ' on') : '')}
              onClick={() => {
                const at = steps.findIndex((x) => x.line === k + 1)
                if (at >= 0) {
                  setPlaying(false)
                  setI(at)
                }
              }}
            >
              <span className="ln">{k + 1 === s.line ? (s.error ? '✕' : '→') : k + 1}</span>
              {highlightAs(l, hl)}
            </div>
          ))}
        </pre>
      </div>
      <div className="code-bar">
        <span className={s.error ? 'stepper-err' : undefined}>
          {s.note} · step {i + 1} of {last + 1}
        </span>
        <span style={{ display: 'flex', gap: 6 }}>
          <button className="btn small" aria-label="Previous step" onClick={() => (setPlaying(false), setI(Math.max(0, i - 1)))}>
            ←
          </button>
          <button className="btn small" onClick={() => (i >= last ? (setI(0), setPlaying(true)) : setPlaying(!playing))}>
            {playing ? 'Pause' : i >= last ? 'Replay' : 'Play'}
          </button>
          <button className="btn small" aria-label="Next step" onClick={() => (setPlaying(false), setI(Math.min(last, i + 1)))}>
            →
          </button>
        </span>
      </div>
      <div className="stepper-fig">{draw(i)}</div>
      {s.out !== undefined && (
        <div className="stepper-out">
          <span className="label">{lang} prints</span>
          <pre>{s.out || ' '}</pre>
        </div>
      )}
    </div>
  )
}
