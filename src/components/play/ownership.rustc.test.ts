import { describe, expect, it } from 'vitest'
import { check, type Op } from './ownership'
import real from './ownership.rustc.json'

// What rustc itself said about every sequence of up to four steps.
describe('the ownership model agrees with rustc', () => {
  it('on every short sequence', () => {
    const wrong: string[] = []
    for (const [seq, code] of Object.entries(real as Record<string, string>)) {
      const v = check(seq.split(',') as Op[])
      const mine = v.ok ? 'ok' : v.code
      if (mine !== code) wrong.push(`${seq}: model ${mine}, rustc ${code}`)
    }
    expect(wrong.slice(0, 15)).toEqual([])
  })
})
