import type { ReactNode } from 'react'
import { useProgress } from '../../lib/progress'

/** The challenge chips, the count and the goal, shared by every playground. */
export function PlayHead({ id, count, at, go, goal }: { id: string; count: number; at: number; go: (i: number) => void; goal: ReactNode }) {
  const solvedMap = useProgress((s) => s.practice)
  const key = (i: number) => `${id}:play${i}`
  const n = Array.from({ length: count }, (_, i) => i).filter((i) => solvedMap[key(i)]).length
  return (
    <div className="play-head">
      <div className="play-chips" role="tablist">
        {Array.from({ length: count }, (_, i) => (
          <button key={i} role="tab" aria-selected={i === at} className={`play-chip${i === at ? ' on' : ''}${solvedMap[key(i)] ? ' done' : ''}`} onClick={() => go(i)}>
            {solvedMap[key(i)] ? '★' : i + 1}
          </button>
        ))}
        <span className="play-count">
          {n} of {count} solved
        </span>
      </div>
      <p className="play-goal">{goal}</p>
    </div>
  )
}

/** The “Solved” banner with its burst, and the way on to the next challenge. */
export function PlayWin({ fresh, text, next, word = 'Solved.' }: { fresh: boolean; text: ReactNode; next?: () => void; word?: string }) {
  return (
    <div className={`play-win${fresh ? ' fresh' : ''}`} role="status">
      <span className="play-burst" aria-hidden>
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} style={{ ['--a' as string]: `${i * 30}deg` }} />
        ))}
      </span>
      <strong>{word}</strong> {text}
      {next && (
        <button className="btn small" onClick={next}>
          Next challenge →
        </button>
      )}
    </div>
  )
}

/** Which challenge to open first, and a way to mark one solved. */
export function usePlay(id: string, count: number) {
  const solvedMap = useProgress((s) => s.practice)
  const solve = useProgress((s) => s.solve)
  const key = (i: number) => `${id}:play${i}`
  const first = Math.max(0, Array.from({ length: count }, (_, i) => i).findIndex((i) => !solvedMap[key(i)]))
  return { first, isSolved: (i: number) => !!solvedMap[key(i)], markSolved: (i: number) => solve(key(i), true) }
}
