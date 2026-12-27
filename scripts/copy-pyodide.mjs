// Copies the Pyodide runtime into public/pyodide so it is served from our own
// origin (GitHub Pages) instead of a third-party CDN. Runs before dev and build.
import { copyFileSync, mkdirSync, existsSync } from 'node:fs'
const src = new URL('../node_modules/pyodide/', import.meta.url)
const dst = new URL('../public/pyodide/', import.meta.url)
mkdirSync(dst, { recursive: true })
for (const f of ['pyodide.mjs', 'pyodide.asm.mjs', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json']) {
  if (!existsSync(new URL(f, src))) throw new Error(`pyodide file missing: ${f}`)
  copyFileSync(new URL(f, src), new URL(f, dst))
}
console.log('pyodide runtime copied to public/pyodide')
