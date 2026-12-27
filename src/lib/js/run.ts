/**
 * Runs JavaScript in a throwaway Web Worker, so a learner's code can't touch
 * the page and an endless loop can be stopped. console.log output is captured,
 * and each test expression is evaluated after the program.
 */
export interface JsResult {
  stdout: string
  error: string | null
  tests: { ok: boolean; got: string }[]
}

const WORKER = `
const show = (v) => { try { return typeof v === 'string' ? v : JSON.stringify(v) ?? String(v) } catch { return String(v) } }
self.onmessage = async (e) => {
  const { code, tests } = e.data
  const lines = []
  const console = { log: (...a) => lines.push(a.map(show).join(' ')), error: (...a) => lines.push(a.map(show).join(' ')) }
  const out = { stdout: '', error: null, tests: [] }
  let scope
  try {
    const body = code + '\\n;return (expr) => eval(expr)'
    const AsyncFunction = (async () => {}).constructor
    scope = await (new AsyncFunction('console', '"use strict";' + body))(console)
  } catch (err) {
    out.error = (err && err.name ? err.name + ': ' : '') + (err && err.message ? err.message : String(err))
  }
  out.stdout = lines.join('\\n')
  if (!out.error) for (const t of tests) {
    try {
      if ('stdout' in t) { out.tests.push({ ok: out.stdout.trim() === t.stdout.trim(), got: out.stdout.trim().slice(0, 160) }); continue }
      const v = await scope(t.expr)
      const want = await scope(t.expect)
      out.tests.push({ ok: JSON.stringify(v) === JSON.stringify(want), got: show(v).slice(0, 160) })
    } catch (err) { out.tests.push({ ok: false, got: String(err && err.message ? err.message : err) }) }
  }
  self.postMessage(out)
}
`

let url: string | null = null
export function runJs(code: string, tests: ({ expr: string; expect: string } | { stdout: string })[] = [], ms = 3000): Promise<JsResult> {
  url ??= URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }))
  const w = new Worker(url)
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => {
      w.terminate()
      resolve({ stdout: '', error: 'Stopped: the program ran for more than 3 seconds (an endless loop?).', tests: tests.map(() => ({ ok: false, got: '' })) })
    }, ms)
    w.onmessage = (e) => {
      window.clearTimeout(timer)
      w.terminate()
      resolve(e.data as JsResult)
    }
    w.onerror = (e) => {
      window.clearTimeout(timer)
      w.terminate()
      resolve({ stdout: '', error: e.message, tests: [] })
    }
    w.postMessage({ code, tests })
  })
}
