import { useMemo } from 'react'
import type { PyObject, TraceStep } from '../../lib/python/types'
import { ink, ink2, ink3, paper, paper2, rule, vermilion } from '../../lib/palette'

const NAME_X = 16
const NAME_W = 110
const OBJ_X = [200, 440]
const ROW = 46
const FRAME_HEAD = 24
const TOP = 34
const BOX_H = 28
const CELL = 30
const FIELD = 58

interface Placed {
  key: string
  obj: PyObject
  x: number
  y: number
  w: number
  ghost: boolean
}

const cells = (o: PyObject): { label: string; ref: string }[] | null => {
  if (o.items) return o.items.map((r, i) => ({ label: String(i), ref: r }))
  if (o.pairs) return o.pairs.map(([k, v]) => ({ label: k, ref: v }))
  if (o.fields) return o.fields.map(([k, v]) => ({ label: k, ref: v }))
  return null
}
const PRIMITIVE = new Set(['int', 'float', 'str', 'bool', 'NoneType', 'complex'])
/** Simple immutable values are drawn inside the cell that holds them, as most Python diagrams do. */
const inlineValue = (objects: Record<string, PyObject>, ref: string) => {
  const o = objects[ref]
  return o && PRIMITIVE.has(o.type) && o.repr !== undefined && o.repr.length <= 12 ? o.repr : null
}
/** x offsets of each cell, plus the total width */
const cellLayout = (o: PyObject, objects: Record<string, PyObject>) => {
  const c = cells(o) ?? []
  const xs: number[] = []
  let x = 6
  const ws = c.map((cell) => {
    const v = inlineValue(objects, cell.ref)
    const min = o.fields ? FIELD : CELL
    return Math.max(min, v ? v.length * 7.4 + 14 : 0)
  })
  ws.forEach((w) => {
    xs.push(x)
    x += w
  })
  return { xs, ws, width: Math.max(70, x + 6) }
}
const boxW = (o: PyObject, objects: Record<string, PyObject>) => {
  if (cells(o)) return cellLayout(o, objects).width
  return Math.max(60, Math.min(210, (o.repr?.length ?? 4) * 7.8 + 20))
}

export interface NameRow {
  frame: string
  name: string
  ref: string
}

export const rowsOf = (step: TraceStep): NameRow[] => step.frames.flatMap((f) => f.names.map((n) => ({ frame: f.name, ...n })))

/**
 * Python's memory drawn as a technical figure: each active frame lists its
 * names, the names point at objects, and containers and objects point at
 * what they hold. Objects keep stable keys between steps, so arrows re-point
 * visibly when a name is rebound, and an object no name reaches fades out.
 */
export function MemoryDiagram({ step, prev, changed }: { step: TraceStep; prev?: TraceStep; changed?: Set<string> }) {
  const { placed, rows, heads, height } = useMemo(() => {
    const placed = new Map<string, Placed>()
    const rows: (NameRow & { y: number })[] = []
    const heads: { name: string; y: number }[] = []
    let y = TOP
    for (const f of step.frames) {
      if (step.frames.length > 1 || f.name !== 'Global') {
        heads.push({ name: f.name === 'Global' ? 'Global frame' : `Frame of ${f.name}`, y })
        y += FRAME_HEAD
      }
      for (const n of f.names) {
        rows.push({ frame: f.name, ...n, y })
        y += ROW
      }
      y += 6
    }
    let nextY = TOP
    for (const r of rows) {
      if (placed.has(r.ref)) continue
      const o = step.objects[r.ref]
      if (!o) continue
      const py = Math.max(r.y, nextY)
      placed.set(r.ref, { key: r.ref, obj: o, x: OBJ_X[0], y: py, w: boxW(o, step.objects), ghost: false })
      nextY = py + ROW
    }
    const second: string[] = []
    const walk = (k: string, depth: number) => {
      const o = step.objects[k]
      const c = o && cells(o)
      if (!c || depth > 2) return
      for (const cell of c) if (!inlineValue(step.objects, cell.ref) && !placed.has(cell.ref) && !second.includes(cell.ref)) second.push(cell.ref)
    }
    for (const p of [...placed.values()]) walk(p.key, 0)
    let y2 = TOP
    for (const k of second) {
      const o = step.objects[k]
      placed.set(k, { key: k, obj: o, x: OBJ_X[1], y: y2, w: boxW(o, step.objects), ghost: false })
      y2 += ROW - 6
    }
    if (prev) {
      const nowRefs = new Set(rowsOf(step).map((r) => r.ref))
      for (const r of rowsOf(prev)) {
        if (!placed.has(r.ref) && !nowRefs.has(r.ref) && prev.objects[r.ref] && !cells(prev.objects[r.ref])) {
          placed.set(r.ref, { key: r.ref, obj: prev.objects[r.ref], x: OBJ_X[0] + 40, y: nextY, w: boxW(prev.objects[r.ref], prev.objects), ghost: true })
          nextY += ROW
        }
      }
    }
    const height = Math.max(150, y + 20, ...[...placed.values()].map((p) => p.y + 58))
    return { placed, rows, heads, height }
  }, [step, prev])

  const curve = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2
    return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2 - 7},${y2}`
  }
  const describe = rows.length ? rows.map((r) => `${r.name} refers to ${step.objects[r.ref]?.repr ?? `a ${step.objects[r.ref]?.type}`}`).join('; ') : 'No names exist yet.'

  return (
    <svg className="mem" viewBox={`0 0 660 ${height}`} width="100%" preserveAspectRatio="xMidYMin meet" role="img" aria-label={`Memory diagram. ${describe}`}>
      <defs>
        <marker id="mh" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={ink} />
        </marker>
        <marker id="mhs" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={vermilion} />
        </marker>
      </defs>
      <text x={NAME_X} y={16} fontSize={10.5} fill={ink3} letterSpacing="1.2">
        NAMES
      </text>
      <text x={OBJ_X[0]} y={16} fontSize={10.5} fill={ink3} letterSpacing="1.2">
        OBJECTS IN MEMORY
      </text>
      <line x1={0} x2={660} y1={22} y2={22} stroke={rule} />

      {heads.map((h) => (
        <text key={h.name + h.y} x={NAME_X} y={h.y + 14} fontSize={10.5} fill={ink2} fontStyle="italic">
          {h.name}
        </text>
      ))}

      {rows.map((r) => {
        const p = placed.get(r.ref)
        if (!p) return null
        const hot = changed?.has(r.frame + ':' + r.name)
        return <path key={'a' + r.frame + r.name} d={curve(NAME_X + NAME_W, r.y + BOX_H / 2, p.x, p.y + BOX_H / 2)} fill="none" stroke={hot ? vermilion : ink} strokeWidth={hot ? 1.8 : 1.1} markerEnd={`url(#${hot ? 'mhs' : 'mh'})`} style={{ transition: 'd 0.45s ease' }} />
      })}

      {rows.map((r) => {
        const hot = changed?.has(r.frame + ':' + r.name)
        return (
          <g key={'n' + r.frame + r.name} style={{ transform: `translate(${NAME_X}px, ${r.y}px)`, transition: 'transform 0.45s ease' }}>
            <rect width={NAME_W} height={BOX_H} fill={hot ? vermilion : paper} stroke={hot ? vermilion : ink} />
            <text x={10} y={18.5} fontSize={13} fill={hot ? paper : ink}>
              {r.name}
            </text>
          </g>
        )
      })}

      {[...placed.values()].map((p) => {
        const c = cells(p.obj)
        const objs = p.ghost && prev ? prev.objects : step.objects
        const lay = c ? cellLayout(p.obj, objs) : null
        return (
          <g key={p.key} style={{ transform: `translate(${p.x}px, ${p.y}px)`, transition: 'transform 0.45s ease, opacity 0.45s', opacity: p.ghost ? 0.3 : 1 }}>
            <text x={0} y={-5} fontSize={10} fill={ink3}>
              {p.obj.type}
              {p.obj.len !== undefined ? ` · ${p.obj.len} item${p.obj.len === 1 ? '' : 's'}` : ''}
              {p.ghost ? ' · no names left' : ''}
            </text>
            <rect width={p.w} height={BOX_H} fill={paper2} stroke={ink} strokeDasharray={p.ghost ? '3 3' : undefined} />
            {!c && (
              <text x={10} y={18.5} fontSize={13} fill={ink}>
                {p.obj.repr}
              </text>
            )}
            {c &&
              lay &&
              c.map((cell, i) => {
                const v = inlineValue(objs, cell.ref)
                const cx = lay.xs[i] + lay.ws[i] / 2
                return (
                  <g key={i}>
                    {i > 0 && <line x1={lay.xs[i]} x2={lay.xs[i]} y1={0} y2={BOX_H} stroke={rule} />}
                    <text x={cx} y={BOX_H + 12} fontSize={9.5} fill={ink3} textAnchor="middle">
                      {p.obj.pairs ? (objs[cell.label]?.repr ?? '') : cell.label}
                    </text>
                    {v ? (
                      <text x={cx} y={18.5} fontSize={12.5} fill={ink} textAnchor="middle">
                        {v}
                      </text>
                    ) : (
                      <circle cx={cx} cy={BOX_H / 2} r={2.6} fill={ink} />
                    )}
                  </g>
                )
              })}
          </g>
        )
      })}

      {[...placed.values()]
        .filter((p) => cells(p.obj) && !p.ghost)
        .flatMap((p) => {
          const lay = cellLayout(p.obj, step.objects)
          return cells(p.obj)!.map((cell, i) => {
            if (inlineValue(step.objects, cell.ref)) return null
            const c = placed.get(cell.ref)
            if (!c) return null
            return <path key={p.key + '-' + i} d={curve(p.x + lay.xs[i] + lay.ws[i] / 2, p.y + BOX_H / 2, c.x, c.y + BOX_H / 2)} fill="none" stroke={ink2} strokeWidth={0.9} markerEnd="url(#mh)" style={{ transition: 'd 0.45s ease' }} />
          })
        })}
    </svg>
  )
}
