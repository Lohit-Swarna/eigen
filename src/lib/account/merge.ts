/**
 * Merging two reading records (this browser's and the one saved to the
 * account) without losing anything either side has done.
 */
export interface SyncedRecord {
  lessons: Record<string, { seen: number[]; total: number; completed?: string }>
  days: string[]
  checks: Record<string, boolean>
  practice: Record<string, boolean>
  pythonRuns: number
  marks: Record<string, string>
}

export const emptyRecord = (): SyncedRecord => ({ lessons: {}, days: [], checks: {}, practice: {}, pythonRuns: 0, marks: {} })

const earliest = (a?: string, b?: string) => (a && b ? (a < b ? a : b) : (a ?? b))

export function mergeRecords(a: SyncedRecord, b: SyncedRecord): SyncedRecord {
  const lessons: SyncedRecord['lessons'] = { ...a.lessons }
  for (const [id, r] of Object.entries(b.lessons ?? {})) {
    const l = lessons[id]
    if (!l) {
      lessons[id] = r
      continue
    }
    const seen = [...new Set([...l.seen, ...r.seen])].sort((x, y) => x - y)
    const completed = earliest(l.completed, r.completed)
    lessons[id] = { seen, total: Math.max(l.total, r.total), ...(completed ? { completed } : {}) }
  }
  const orTrue = (x: Record<string, boolean>, y: Record<string, boolean>) => {
    const out = { ...x }
    for (const [k, v] of Object.entries(y ?? {})) out[k] = out[k] === true || v
    return out
  }
  const marks = { ...a.marks }
  for (const [k, v] of Object.entries(b.marks ?? {})) marks[k] = earliest(marks[k], v) as string
  return {
    lessons,
    days: [...new Set([...(a.days ?? []), ...(b.days ?? [])])].sort(),
    checks: orTrue(a.checks ?? {}, b.checks ?? {}),
    practice: orTrue(a.practice ?? {}, b.practice ?? {}),
    pythonRuns: Math.max(a.pythonRuns ?? 0, b.pythonRuns ?? 0),
    marks,
  }
}

export const pick = (s: SyncedRecord): SyncedRecord => ({
  lessons: s.lessons,
  days: s.days,
  checks: s.checks,
  practice: s.practice,
  pythonRuns: s.pythonRuns,
  marks: s.marks,
})
