import { useMemo } from 'react'
import type { PyObject, TraceStep } from '../../lib/python/types'
import { ink, ink2, ink3, paper, paper2, rule, vermilion } from '../../lib/palette'

const NAME_X = 16
const NAME_W = 104
const OBJ_X = [196, 430]
const ROW = 50
const TOP = 40
const BOX_H = 30
const CELL = 34

interface Placed {
  key: string
  obj: PyObject
  x: number
  y: number
  w: number
  ghost: boolean
}

const isContainer = (o: PyObject) => !!(o.items || o.pairs)
const children = (o: PyObject) => [...(o.items ?? []), ...(o.pairs?.map((p) => p[1]) ?? [])]
const boxW = (o: PyObject) => (isContainer(o) ? Math.max(70, children(o).length * CELL + 12) : Math.max(64, Math.min(200, (o.repr?.length ?? 4) * 7.8 + 22)))

/**
 * Python's memory drawn as a technical figure: names on the left, the objects
 * they refer to on the right, and containers pointing at their elements.
 * Objects keep their keys between steps, so arrows visibly re-point when a
 * name is rebound, and an object nobody refers to any more fades out.
 */
export function MemoryDiagram({ step, prev, changed }: { step: TraceStep; prev?: TraceStep; changed?: string[] }) {
  const { placed, names, height } = useMemo(() => {
    const placed = new Map<string, Placed>()
    const names = step.names.map((n, i) => ({ ...n, y: TOP + i * ROW }))
    let nextRow = 0
    for (const n of names) {
      if (placed.has(n.ref)) continue
      const o = step.objects[n.ref]
      const row = Math.max(Math.round((n.y - TOP) / ROW), nextRow)
      placed.set(n.ref, { key: n.ref, obj: o, x: OBJ_X[0], y: TOP + row * ROW, w: boxW(o), ghost: false })
      nextRow = row + 1
    }
    const second: string[] = []
    for (const p of [...placed.values()]) for (const c of children(p.obj)) if (!placed.has(c) && !second.includes(c)) second.push(c)
    second.forEach((k, i) => placed.set(k, { key: k, obj: step.objects[k], x: OBJ_X[1], y: TOP + i * (ROW - 6), w: boxW(step.objects[k]), ghost: false }))
    if (prev) {
      for (const n of prev.names) {
        const stillNamed = step.names.some((m) => m.ref === n.ref)
        if (!placed.has(n.ref) && !stillNamed && prev.objects[n.ref]) {
          placed.set(n.ref, { key: n.ref, obj: prev.objects[n.ref], x: OBJ_X[0] + 36, y: TOP + nextRow * ROW, w: boxW(prev.objects[n.ref]), ghost: true })
          nextRow++
        }
      }
    }
    const height = Math.max(170, ...[...placed.values()].map((p) => p.y + 64), ...names.map((n) => n.y + 56))
    return { placed, names, height }
  }, [step, prev])

  const curve = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2
    return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2 - 7},${y2}`
  }

  const description = names.length
    ? names.map((n) => `${n.name} refers to ${step.objects[n.ref]?.repr ?? `a ${step.objects[n.ref]?.type}`}`).join('; ')
    : 'No names exist yet.'

  return (
    <svg className="mem" viewBox={`0 0 640 ${height}`} width="100%" preserveAspectRatio="xMidYMin meet" role="img" aria-label={`Memory diagram. ${description}`}>
      <defs>
        <marker id="mh" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={ink} />
        </marker>
        <marker id="mhs" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={vermilion} />
        </marker>
      </defs>
      <text x={NAME_X} y={18} fontSize={10.5} fill={ink3} letterSpacing="1.2">
        NAMES
      </text>
      <text x={OBJ_X[0]} y={18} fontSize={10.5} fill={ink3} letterSpacing="1.2">
        OBJECTS IN MEMORY
      </text>
      <line x1={0} x2={640} y1={24} y2={24} stroke={rule} />

      {names.map((n) => {
        const p = placed.get(n.ref)
        if (!p) return null
        const hot = changed?.includes(n.name)
        return (
          <path
            key={'a' + n.name}
            d={curve(NAME_X + NAME_W, n.y + BOX_H / 2, p.x, p.y + BOX_H / 2)}
            fill="none"
            stroke={hot ? vermilion : ink}
            strokeWidth={hot ? 1.8 : 1.1}
            markerEnd={`url(#${hot ? 'mhs' : 'mh'})`}
            style={{ transition: 'd 0.45s ease' }}
          />
        )
      })}

      {names.map((n) => {
        const hot = changed?.includes(n.name)
        return (
          <g key={'n' + n.name} style={{ transform: `translate(${NAME_X}px, ${n.y}px)`, transition: 'transform 0.45s ease' }}>
            <rect width={NAME_W} height={BOX_H} fill={hot ? vermilion : paper} stroke={hot ? vermilion : ink} />
            <text x={10} y={19.5} fontSize={13} fill={hot ? paper : ink}>
              {n.name}
            </text>
          </g>
        )
      })}

      {[...placed.values()].map((p) => (
        <g key={p.key} style={{ transform: `translate(${p.x}px, ${p.y}px)`, transition: 'transform 0.45s ease, opacity 0.45s', opacity: p.ghost ? 0.3 : 1 }}>
          <text x={0} y={-5} fontSize={10} fill={ink3}>
            {p.obj.type}
            {p.obj.len !== undefined ? ` · ${p.obj.len} item${p.obj.len === 1 ? '' : 's'}` : ''}
            {p.ghost ? ' · no names left' : ''}
          </text>
          <rect width={p.w} height={BOX_H} fill={paper2} stroke={ink} strokeDasharray={p.ghost ? '3 3' : undefined} />
          {!isContainer(p.obj) && (
            <text x={10} y={19.5} fontSize={13} fill={ink}>
              {p.obj.repr}
            </text>
          )}
          {isContainer(p.obj) &&
            children(p.obj).map((_, i) => (
              <g key={i}>
                {i > 0 && <line x1={6 + i * CELL} x2={6 + i * CELL} y1={0} y2={BOX_H} stroke={rule} />}
                <text x={6 + i * CELL + CELL / 2} y={BOX_H + 12} fontSize={9.5} fill={ink3} textAnchor="middle">
                  {p.obj.pairs ? (step.objects[p.obj.pairs[i][0]]?.repr ?? '') : i}
                </text>
                <circle cx={6 + i * CELL + CELL / 2} cy={BOX_H / 2} r={2.6} fill={ink} />
              </g>
            ))}
        </g>
      ))}

      {[...placed.values()]
        .filter((p) => isContainer(p.obj) && !p.ghost)
        .flatMap((p) =>
          children(p.obj).map((k, i) => {
            const c = placed.get(k)
            if (!c) return null
            return (
              <path
                key={p.key + '-' + i}
                d={curve(p.x + 6 + i * CELL + CELL / 2, p.y + BOX_H / 2, c.x, c.y + BOX_H / 2)}
                fill="none"
                stroke={ink2}
                strokeWidth={0.9}
                markerEnd="url(#mh)"
                style={{ transition: 'd 0.45s ease' }}
              />
            )
          }),
        )}
    </svg>
  )
}
