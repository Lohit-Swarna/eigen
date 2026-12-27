/**
 * Runs JavaScript in a throwaway Web Worker, so a learner's code can't touch
 * the page and an endless loop can be stopped. console.log output is captured,
 * and each test expression is evaluated after the program.
 */
export interface JsResult {
  stdout: string
  error: string | null
  tests: { ok: boolean; got: string }[]
  /** Named values after the run, when asked for with `snap`. */
  snap?: { names: { name: string; ref: string }[]; objects: Record<string, import('../python/types').PyObject> }
}

const WORKER = `
const show = (v) => { try { return typeof v === 'string' ? v : JSON.stringify(v) ?? String(v) } catch { return String(v) } }
self.onmessage = async (e) => {
  const { code, tests, snap } = e.data
  const lines = []
  const console = { log: (...a) => lines.push(a.map(show).join(' ')), error: (...a) => lines.push(a.map(show).join(' ')) }
  const out = { stdout: '', error: null, tests: [] }
  let scope
  // timers are counted, so the run waits for them (up to 2.5 s) before reporting
  let pending = 0
  const fail = (err) => { if (!out.error) out.error = (err && err.name ? err.name + ': ' : '') + (err && err.message ? err.message : String(err)) }
  const later = (fn, ms, ...a) => { pending++; return self.setTimeout(() => { pending--; try { fn(...a) } catch (err) { fail(err) } }, ms) }
  try {
    const body = code + '\\n;return (expr) => eval(expr)'
    const AsyncFunction = (async () => {}).constructor
    scope = await (new AsyncFunction('console', 'setTimeout', '"use strict";' + body))(console, later)
  } catch (err) {
    fail(err)
  }
  const t0 = Date.now()
  while (pending > 0 && Date.now() - t0 < 2500) await new Promise((r) => self.setTimeout(r, 15))
  out.stdout = lines.join('\\n')
  if (snap && scope) {
    // A picture of memory: every named value, with shared objects kept shared.
    const ids = new Map(); const objects = {}; let n = 0
    const ref = (v) => {
      if (v !== null && (typeof v === 'object' || typeof v === 'function')) { if (ids.has(v)) return ids.get(v) }
      const k = 'o' + n++
      if (v !== null && (typeof v === 'object' || typeof v === 'function')) ids.set(v, k)
      if (Array.isArray(v)) { objects[k] = { type: 'list', label: 'array', len: v.length, items: [] }; objects[k].items = v.slice(0, 8).map(ref) }
      else if (typeof v === 'function') objects[k] = { type: 'function', repr: 'function ' + (v.name || 'f'), label: 'function' }
      else if (v !== null && typeof v === 'object') { objects[k] = { type: 'dict', label: 'object', pairs: [] }; objects[k].pairs = Object.entries(v).slice(0, 5).map(([a, b]) => [ref(a), ref(b)]) }
      else if (typeof v === 'string') objects[k] = { type: 'str', label: 'string', repr: JSON.stringify(v) }
      else if (typeof v === 'number') objects[k] = { type: Number.isInteger(v) ? 'int' : 'float', label: 'number', repr: String(v) }
      else if (typeof v === 'boolean') objects[k] = { type: 'bool', label: 'boolean', repr: String(v) }
      else objects[k] = { type: 'NoneType', label: String(v), repr: String(v) }
      return k
    }
    const names = []
    for (const name of snap) { try { const v = await scope(name); names.push({ name, ref: ref(v) }) } catch {} }
    out.snap = { names, objects }
  }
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
export function runJs(code: string, tests: ({ expr: string; expect: string } | { stdout: string })[] = [], ms = 3000, snap?: string[]): Promise<JsResult> {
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
    w.postMessage({ code, tests, snap })
  })
}
