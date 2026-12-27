import { describe, expect, it } from 'vitest'
import { streakOf } from './progress'

describe('reading streaks', () => {
  it('counts consecutive days ending today or yesterday', () => {
    expect(streakOf(['2026-12-25', '2026-12-26', '2026-12-27'], '2026-12-27')).toEqual({ current: 3, longest: 3 })
    expect(streakOf(['2026-12-25', '2026-12-26'], '2026-12-27').current).toBe(2)
    expect(streakOf(['2026-12-20', '2026-12-26'], '2026-12-27')).toEqual({ current: 1, longest: 1 })
  })
  it('crosses month ends', () => {
    expect(streakOf(['2026-11-30', '2026-12-01'], '2026-12-01').current).toBe(2)
  })
})
