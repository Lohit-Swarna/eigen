import { describe, expect, it } from 'vitest'
import { accuracy, bestSplit, gini, grow, leaves, type Pt } from './tree'

describe('decision tree', () => {
  it('gini is 0 for pure and 0.5 for an even mix', () => {
    expect(gini([4, 0])).toBe(0)
    expect(gini([3, 3])).toBeCloseTo(0.5)
  })
  it('finds the clean split', () => {
    const pts: Pt[] = [
      { x: 0.1, y: 0.5, c: 0 },
      { x: 0.2, y: 0.2, c: 0 },
      { x: 0.8, y: 0.4, c: 1 },
      { x: 0.9, y: 0.9, c: 1 },
    ]
    const s = bestSplit(pts)!
    expect(s.axis).toBe('x')
    expect(s.t).toBeCloseTo(0.5)
    expect(s.score).toBe(0)
  })
  it('a deep enough tree fits its training points', () => {
    const pts: Pt[] = Array.from({ length: 30 }, (_, i) => ({ x: (i * 7) % 30 / 30, y: (i * 11) % 30 / 30, c: (i % 3 === 0 ? 1 : 0) as 0 | 1 }))
    const t = grow(pts, 40)
    expect(accuracy(t, pts)).toBe(1)
    expect(leaves(grow(pts, 1)).length).toBeLessThanOrEqual(2)
  })
})
