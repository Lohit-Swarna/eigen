import { describe, expect, it } from 'vitest'
import { emptyRecord, mergeRecords } from './merge'

describe('mergeRecords', () => {
  it('keeps everything either side has done', () => {
    const a = { ...emptyRecord(), lessons: { x: { seen: [0, 2], total: 4 } }, days: ['2026-12-26'], practice: { p1: false }, pythonRuns: 3, marks: { 'first-run': '2026-12-26' } }
    const b = { ...emptyRecord(), lessons: { x: { seen: [1], total: 4, completed: '2026-12-27' }, y: { seen: [0], total: 2 } }, days: ['2026-12-27', '2026-12-26'], practice: { p1: true, p2: true }, pythonRuns: 1, marks: { 'first-run': '2026-12-20' } }
    const m = mergeRecords(a, b)
    expect(m.lessons.x).toEqual({ seen: [0, 1, 2], total: 4, completed: '2026-12-27' })
    expect(Object.keys(m.lessons)).toEqual(['x', 'y'])
    expect(m.days).toEqual(['2026-12-26', '2026-12-27'])
    expect(m.practice).toEqual({ p1: true, p2: true })
    expect(m.pythonRuns).toBe(3)
    expect(m.marks['first-run']).toBe('2026-12-20')
  })
  it('a solved problem stays solved after a wrong try elsewhere', () => {
    const m = mergeRecords({ ...emptyRecord(), practice: { p: true } }, { ...emptyRecord(), practice: { p: false } })
    expect(m.practice.p).toBe(true)
  })
  it('is the same in either order', () => {
    const a = { ...emptyRecord(), checks: { c: true }, days: ['2026-12-01'] }
    const b = { ...emptyRecord(), checks: { c: false, d: true }, days: ['2026-12-02'] }
    expect(mergeRecords(a, b)).toEqual(mergeRecords(b, a))
  })
})
