import { describe, expect, it } from 'vitest'
import type { PracticeItem } from '../../components/Practice'

interface Checks {
  /** code shown in the lesson that runs without a page */
  snippets: Record<string, string>
  practice: PracticeItem[]
  /** a working answer for each code problem, in order */
  solutions: string[]
}
const lessons = import.meta.glob<{ checks?: Checks }>('./*.tsx', { eager: true })

const AsyncFunction = (async () => {}).constructor as new (...a: string[]) => (...x: unknown[]) => Promise<(e: string) => unknown>
async function run(code: string) {
  const lines: string[] = []
  const show = (v: unknown) => (typeof v === 'string' ? v : (JSON.stringify(v) ?? String(v)))
  const con = { log: (...a: unknown[]) => lines.push(a.map(show).join(' ')), error: (...a: unknown[]) => lines.push(a.map(show).join(' ')) }
  let pending = 0
  const later = (fn: (...a: unknown[]) => void, ms: number) => {
    pending++
    return setTimeout(() => {
      pending--
      fn()
    }, ms)
  }
  const scope = await new AsyncFunction('console', 'setTimeout', '"use strict";' + code + '\n;return (expr) => eval(expr)')(con, later)
  const t0 = Date.now()
  while (pending > 0 && Date.now() - t0 < 2500) await new Promise((r) => setTimeout(r, 15))
  return { out: lines.join('\n'), scope }
}

/** Every snippet in the JavaScript course runs, and every practice answer passes its tests. */
describe('JavaScript course', () => {
  for (const [path, mod] of Object.entries(lessons)) {
    if (!mod.checks) continue
    const { snippets, practice, solutions } = mod.checks
    it(`${path}: snippets run`, async () => {
      for (const [k, code] of Object.entries(snippets)) {
        const r = await run(code).catch((e) => ({ out: 'ERROR ' + e, scope: null }))
        if ((globalThis as { process?: { env: Record<string, string | undefined> } }).process?.env.SHOW) console.log(`--- ${path} ${k}\n${r.out}`)
        expect(r.out.startsWith('ERROR'), `${k}: ${r.out}`).toBe(false)
      }
    })
    it(`${path}: practice answers pass`, async () => {
      const code = practice.filter((p) => p.kind === 'js')
      expect(solutions.length).toBe(code.length)
      for (const [i, p] of code.entries()) {
        if (p.kind !== 'js') continue
        const { out, scope } = await run(solutions[i])
        for (const t of p.tests) {
          if ('stdout' in t) expect(out.trim(), t.stdout).toBe(t.stdout.trim())
          else if ('expr' in t) expect(JSON.stringify(await scope(t.expr)), t.expr).toBe(JSON.stringify(await scope(t.expect)))
        }
      }
    })
  }
})
