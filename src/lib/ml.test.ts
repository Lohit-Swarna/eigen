import { describe, expect, it } from 'vitest'
import { kmeans, knn } from './ml'

describe('knn', () => {
  it('votes among the nearest points', () => {
    const t = [
      { x: 0, y: 0, c: 0 },
      { x: 0.1, y: 0, c: 0 },
      { x: 1, y: 1, c: 1 },
      { x: 0.9, y: 1, c: 1 },
      { x: 1, y: 0.9, c: 1 },
    ]
    expect(knn(t, { x: 0.05, y: 0.05 }, 1).label).toBe(0)
    expect(knn(t, { x: 0.05, y: 0.05 }, 5).label).toBe(1)
  })
})
describe('kmeans', () => {
  it('finds two obvious groups and stops', () => {
    const pts = [
      { x: 0, y: 0 },
      { x: 0.1, y: 0.1 },
      { x: 5, y: 5 },
      { x: 5.1, y: 5 },
    ]
    const s = kmeans(pts, [
      { x: 0, y: 0 },
      { x: 0.1, y: 0.1 },
    ])
    const last = s[s.length - 1]
    expect(last.moved).toBe(0)
    expect(new Set(last.assign).size).toBe(2)
    expect(last.assign[0]).toBe(last.assign[1])
  })
})
