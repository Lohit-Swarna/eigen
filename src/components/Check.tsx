import { useState, type ReactNode } from 'react'
import { useProgress } from '../lib/progress'

/**
 * A quick check inside a lesson: predict, then see. The first answer is the
 * one that counts toward the reader's record; any answer reveals the reason.
 */
export function Check({ id, question, options, answer, explain }: { id: string; question: ReactNode; options: ReactNode[]; answer: number; explain: ReactNode }) {
  const record = useProgress((s) => s.checks[id])
  const answerCheck = useProgress((s) => s.answer)
  const [picked, setPicked] = useState<number | null>(null)
  const done = picked !== null
  return (
    <div className="check" role="group" aria-label="Quick check">
      <div className="check-head">
        <span className="label">Check</span>
        {record === true && !done && <span className="label signal">answered before</span>}
      </div>
      <div className="check-q">{question}</div>
      <ol className="check-options">
        {options.map((o, i) => {
          const state = !done ? '' : i === answer ? ' right' : i === picked ? ' wrong' : ' dim'
          return (
            <li key={i}>
              <button
                type="button"
                className={'check-option' + state}
                disabled={done}
                onClick={() => {
                  setPicked(i)
                  answerCheck(id, i === answer)
                }}
              >
                <span className="mono">{String.fromCharCode(65 + i)}</span>
                <span>{o}</span>
              </button>
            </li>
          )
        })}
      </ol>
      {done && (
        <div className="check-explain" aria-live="polite">
          <strong>{picked === answer ? 'Right.' : 'Not quite.'}</strong> {explain}
        </div>
      )}
    </div>
  )
}
