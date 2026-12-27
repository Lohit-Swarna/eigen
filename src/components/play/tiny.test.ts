import { describe, expect, it } from 'vitest'
import { run, show } from './tiny'

const last = (code: string) => {
  const r = run(code)
  const s = r.snaps[r.snaps.length - 1]
  const get = (n: string) => s.vals.find((v) => v.id === s.names[n])
  return { r, s, get }
}

describe('tiny python', () => {
  it('moves a tag to a new value', () => {
    const { get, s } = last('seats = 40\nprint(seats)\nseats = seats - 3\nprint(seats)')
    expect(get('seats')!.v).toBe(37)
    expect(s.out).toEqual(['40', '37'])
  })
  it('swaps in one move', () => {
    const { get } = last('left = "tea"\nright = "coffee"\nleft, right = right, left')
    expect(get('left')!.v).toBe('coffee')
    expect(get('right')!.v).toBe('tea')
  })
  it('shares one value between two tags', () => {
    const { s } = last('price = 500\ntotal = price + 90\nbill = total')
    expect(s.names.total).toBe(s.names.bill)
  })
  it('knows floats, division and text', () => {
    expect(show(last('x = 7 / 2').get('x')!)).toBe('3.5')
    expect(show(last('x = 7 // 2').get('x')!)).toBe('3')
    expect(show(last('x = 2.0 * 3').get('x')!)).toBe('6.0')
    expect(last('x = "ha" * 3').get('x')!.v).toBe('hahaha')
    expect(last('x = 10\nx += 5').get('x')!.v).toBe(15)
  })
  it('explains mistakes with the line', () => {
    expect(run('a = 1\nb = c + 1').error).toEqual({ line: 2, msg: 'There’s no tag called c yet.' })
    expect(run('a = "5" + 2').error?.msg).toMatch(/can’t add text and a number/)
  })
})
