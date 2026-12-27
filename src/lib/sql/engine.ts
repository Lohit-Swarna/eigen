import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js'
import wasmUrl from 'sql.js/dist/sql-wasm.wasm?url'

/** SQLite compiled to WebAssembly, served from this site. Loaded once, on first use. */
let sql: Promise<SqlJsStatic> | null = null
export const loadSql = () => (sql ??= initSqlJs({ locateFile: () => wasmUrl }))

export interface ResultSet {
  columns: string[]
  rows: (string | number | null)[][]
}
export interface RunResult {
  sets: ResultSet[]
  error: string | null
  /** rows changed by the last INSERT, UPDATE or DELETE */
  changed: number
}

/** A fresh in-memory database built from a setup script. */
export async function openDb(setup: string): Promise<Database> {
  const S = await loadSql()
  const db = new S.Database()
  db.run(setup)
  return db
}

export function run(db: Database, query: string): RunResult {
  try {
    const out = db.exec(query)
    return { sets: out.map((r) => ({ columns: r.columns, rows: r.values as ResultSet['rows'] })), error: null, changed: db.getRowsModified() }
  } catch (e) {
    return { sets: [], error: String((e as Error).message ?? e), changed: 0 }
  }
}

/** Compares two result sets as tables of values (column names ignored, row order optional). */
export function sameResult(a: ResultSet | undefined, b: ResultSet | undefined, ordered: boolean) {
  if (!a || !b) return false
  if (a.columns.length !== b.columns.length || a.rows.length !== b.rows.length) return false
  const norm = (r: ResultSet['rows'][number]) => JSON.stringify(r.map((v) => (typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v)))
  const x = a.rows.map(norm)
  const y = b.rows.map(norm)
  if (!ordered) {
    x.sort()
    y.sort()
  }
  return x.every((v, i) => v === y[i])
}
