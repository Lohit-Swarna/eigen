import initSqlJs from 'sql.js'
import { describe, expect, it } from 'vitest'
import type { PracticeItem } from '../../components/Practice'

interface Checks {
  setup: string
  queries: { setup?: string; sql: string; error?: boolean }[]
  practice: PracticeItem[]
}
const lessons = import.meta.glob<{ checks?: Checks }>('./*.tsx', { eager: true })

/** Every query shown in the SQL course runs, and every practice answer returns rows. */
describe('SQL course queries', async () => {
  const S = await initSqlJs()
  const exec = (setup: string, sql: string) => {
    const db = new S.Database()
    db.run(setup)
    try {
      return db.exec(sql)
    } finally {
      db.close()
    }
  }
  for (const [path, mod] of Object.entries(lessons)) {
    if (!mod.checks) continue
    const { setup, queries, practice } = mod.checks
    it(`${path}: shown queries run`, () => {
      for (const q of queries) {
        if (q.error) expect(() => exec(q.setup ?? setup, q.sql), q.sql).toThrow()
        else expect(() => exec(q.setup ?? setup, q.sql), q.sql).not.toThrow()
      }
    })
    it(`${path}: practice answers return a result`, () => {
      for (const p of practice) {
        if (p.kind !== 'sql') continue
        const out = exec(p.setup, p.expected)
        expect(out.length, p.expected).toBeGreaterThan(0)
        expect(out[out.length - 1].values.length, p.expected).toBeGreaterThan(0)
      }
    })
  }
})
