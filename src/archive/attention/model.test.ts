import { describe, expect, it } from 'vitest'
import { run } from './model'

describe('hand-built attention heads', () => {
  it('"tired" attends mostly to "cat", "soft" mostly to "mat"', () => {
    const a = run('tired', 'A', false, 1)
    const b = run('soft', 'A', false, 1)
    expect(a.weights[9][1]).toBeGreaterThan(0.6)
    expect(b.weights[9][5]).toBeGreaterThan(0.6)
  })
  it('"it" is ambiguous between the two nouns in a single layer', () => {
    const a = run('tired', 'A', false, 1)
    expect(Math.abs(a.weights[7][1] - a.weights[7][5])).toBeLessThan(0.05)
  })
  it('head B prefers the previous token', () => {
    const a = run('tired', 'B', true, 1)
    for (let i = 2; i < 10; i++) {
      const row = a.weights[i]
      expect(row.indexOf(Math.max(...row))).toBe(i - 1)
    }
  })
})
