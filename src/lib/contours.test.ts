import { describe, expect, it } from 'vitest'
import { contourSegments } from './contours'

describe('marching squares', () => {
  it('puts every contour point on the level set of a circle', () => {
    const f = (x: number, y: number) => x * x + y * y
    const segs = contourSegments(f, -2, 2, -2, 2, 40, 1)
    expect(segs.length).toBeGreaterThan(40)
    for (let i = 0; i < segs.length; i += 2) expect(Math.hypot(segs[i], segs[i + 1])).toBeCloseTo(1, 1)
  })
})
