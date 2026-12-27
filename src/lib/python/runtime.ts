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
