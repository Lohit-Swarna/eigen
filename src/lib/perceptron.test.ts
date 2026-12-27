import { describe, expect, it } from 'vitest'
import { errors, learn, type LP } from './perceptron'

describe('perceptron', () => {
  it('separates separable data', () => {
    const pts: LP[] = [
      { x: -1, y: -0.5, c: -1 },
      { x: -0.5, y: -1, c: -1 },
      { x: 0.6, y: 0.8, c: 1 },
      { x: 1, y: 0.2, c: 1 },
    ]
    const run = learn(pts, [0, 0.1, -0.5])
    expect(errors(run[run.length - 1].w, pts)).toBe(0)
  })
  it('never settles on XOR', () => {
    const pts: LP[] = [
      { x: -1, y: -1, c: -1 },
      { x: 1, y: 1, c: -1 },
      { x: -1, y: 1, c: 1 },
      { x: 1, y: -1, c: 1 },
    ]
    const run = learn(pts, [0, 0, 0], 0.5, 40)
    expect(run.length).toBeGreaterThan(30)
    expect(errors(run[run.length - 1].w, pts)).toBeGreaterThan(0)
  })
})
