import inspectorSource from './inspector.py?raw'
import type { Trace } from './types'

type Pyodide = { runPython: (code: string) => unknown; runPythonAsync: (code: string) => Promise<unknown>; globals: { get: (k: string) => unknown } }

let loading: Promise<Pyodide> | null = null

/** Loads Pyodide (served from our own site under /pyodide/) once, on first use. */
export function loadPython(): Promise<Pyodide> {
  if (!loading) {
    loading = (async () => {
      const base = new URL(import.meta.env.BASE_URL + 'pyodide/', window.location.href).href
      const mod = (await import(/* @vite-ignore */ base + 'pyodide.mjs')) as { loadPyodide: (o: { indexURL: string }) => Promise<Pyodide> }
      const py = await mod.loadPyodide({ indexURL: base })
      py.runPython(inspectorSource)
      return py
    })()
    loading.catch(() => {
      loading = null
    })
  }
  return loading
}

/** Runs a program statement by statement and returns the memory trace. */
export async function tracePython(code: string): Promise<Trace> {
  const py = await loadPython()
  const fn = py.globals.get('_manifold_trace') as (src: string) => string
  return JSON.parse(fn(code)) as Trace
}

const CHECKER = `
def _manifold_check(src, tests_json):
    import json, io, sys, contextlib
    tests = json.loads(tests_json)
    g = {'__name__': '__main__'}
    out = io.StringIO()
    res = {'stdout': '', 'error': None, 'tests': []}
    count = [0]
    def guard(frame, event, arg):
        count[0] += 1
        if count[0] > 2000000:
            raise TimeoutError('the program ran for too long (an endless loop?)')
        return guard
    try:
        sys.settrace(guard)
        with contextlib.redirect_stdout(out):
            exec(compile(src, '<practice>', 'exec'), g)
    except BaseException as e:
        res['error'] = '%s: %s' % (type(e).__name__, e)
    finally:
        sys.settrace(None)
    res['stdout'] = out.getvalue()
    if res['error'] is None:
        for t in tests:
            try:
                if 'stdout' in t:
                    got = res['stdout'].strip()
                    ok = got == t['stdout'].strip()
                elif 'raises' in t:
                    try:
                        with contextlib.redirect_stdout(io.StringIO()):
                            v = eval(t['raises'], g)
                        ok, got = False, 'no error, returned ' + repr(v)
                    except BaseException as e:
                        ok, got = type(e).__name__ == t['error'], type(e).__name__
                else:
                    with contextlib.redirect_stdout(io.StringIO()):
                        v = eval(t['expr'], g)
                    got = repr(v)
                    ok = v == eval(t['expect'], g)
            except BaseException as e:
                ok, got = False, '%s: %s' % (type(e).__name__, e)
            res['tests'].append({'ok': bool(ok), 'got': got[:160]})
    return json.dumps(res)
`
let checkerReady = false

export interface CheckResult {
  stdout: string
  error: string | null
  tests: { ok: boolean; got: string }[]
}

/** Runs a learner's program, then evaluates each test expression in its namespace. */
export async function checkPython(code: string, tests: ({ expr: string; expect: string } | { stdout: string } | { raises: string; error: string })[]): Promise<CheckResult> {
  const py = await loadPython()
  if (!checkerReady) {
    py.runPython(CHECKER)
    checkerReady = true
  }
  const fn = py.globals.get('_manifold_check') as (src: string, t: string) => string
  return JSON.parse(fn(code, JSON.stringify(tests))) as CheckResult
}
