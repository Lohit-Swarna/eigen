import type { ReactNode } from 'react'
import type { Frame, Obj } from './frames'
import { C } from './kit'

type Patch = Record<string, Partial<Obj> | Obj | null>

export interface TableView {
  /** rows to show, in display order (default: all, as stored) */
  rows?: number[]
  /** columns to show, in display order (default: all) */
  cols?: number[]
  /** a fill for some rows */
  fill?: Record<number, string>
  /** replace a cell's value: key "row:col" */
  set?: Record<string, ReactNode>
  /** shift the whole table */
  dx?: number
  dy?: number
  /** hide the header */
  noHead?: boolean
  /** rename some headers */
  heads?: Record<number, ReactNode>
}

/**
 * A database table drawn as a grid of cells. Every cell has its own id, so a
 * query can be shown as cells gliding: rows filtered out fade, sorted rows
 * slide into place, unpicked columns fall away.
 */
export function table(id: string, cols: string[], rows: ReactNode[][], o: { x?: number; y?: number; w?: number | number[]; h?: number; size?: number } = {}) {
  const x0 = o.x ?? 20
  const y0 = o.y ?? 30
  const h = o.h ?? 34
  const size = o.size ?? 13
  const ws = Array.isArray(o.w) ? o.w : cols.map(() => (o.w as number | undefined) ?? 110)
  const left = (shown: number[]) => {
    const out: Record<number, number> = {}
    let x = x0
    for (const j of shown) {
      out[j] = x
      x += ws[j]
    }
    return out
  }
  const all = cols.map((_, j) => j)
  const allRows = rows.map((_, i) => i)
  const key = (i: number, j: number) => `${id}r${i}c${j}`
  const head = (j: number) => `${id}h${j}`
  const cell = (x: number, y: number, j: number, value: ReactNode, fill: string, head = false): Obj => ({ k: 'cell', x, y, value, w: ws[j], h, size, fill, head })

  const frame: Frame = {}
  const xs = left(all)
  cols.forEach((c, j) => (frame[head(j)] = cell(xs[j], y0, j, c, C.paper3, true)))
  rows.forEach((r, i) => r.forEach((v, j) => (frame[key(i, j)] = cell(xs[j], y0 + (i + 1) * h, j, v, C.paper))))

  /** A patch that moves the whole table to the given view. */
  const view = (v: TableView = {}): Patch => {
    const shownCols = v.cols ?? all
    const shownRows = v.rows ?? allRows
    const x = left(shownCols)
    const dx = v.dx ?? 0
    const dy = v.dy ?? 0
    const p: Patch = {}
    all.forEach((j) => {
      p[head(j)] = shownCols.includes(j) && !v.noHead ? ({ x: x[j] + dx, y: y0 + dy, value: v.heads?.[j] ?? cols[j] } as Partial<Obj>) : null
    })
    allRows.forEach((i) => {
      const slot = shownRows.indexOf(i)
      all.forEach((j) => {
        if (slot < 0 || !shownCols.includes(j)) p[key(i, j)] = null
        else {
          const ch: Partial<Obj> = { x: x[j] + dx, y: y0 + (slot + 1) * h + dy, fill: v.fill?.[i] ?? C.paper }
          const k = `${i}:${j}`
          ;(ch as { value?: ReactNode }).value = v.set && k in v.set ? v.set[k] : rows[i][j]
          p[key(i, j)] = ch
        }
      })
    })
    return p
  }
  /** A whole first frame showing the given view. */
  const at = (v: TableView = {}): Frame => {
    const f: Frame = {}
    for (const [k, ch] of Object.entries(view(v))) if (ch) f[k] = { ...frame[k], ...ch } as Obj
    return f
  }
  return { frame, view, at, key, head, rowY: (slot: number) => y0 + (slot + 1) * h, colX: (j: number, shown: number[] = all) => left(shown)[j] }
}

/** Rows whose value in a column passes a test. */
export const where = (rows: ReactNode[][], test: (r: ReactNode[]) => boolean) => rows.map((r, i) => (test(r) ? i : -1)).filter((i) => i >= 0)
/** Row indexes sorted by a key. */
export const orderBy = (rows: ReactNode[][], idx: number[], by: (r: ReactNode[]) => number | string, desc = false) =>
  [...idx].sort((a, b) => {
    const x = by(rows[a])
    const y = by(rows[b])
    return (x < y ? -1 : x > y ? 1 : 0) * (desc ? -1 : 1)
  })
/** Highlight a list of rows with one colour. */
export const paint = (idx: number[], fill: string) => Object.fromEntries(idx.map((i) => [i, fill]))
