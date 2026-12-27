import { indigo, ink, ink2, ink3, paper3, vermilion } from '../lib/palette'

export interface Slot {
  name: string
  /** a value drawn inside the slot, or the id of a heap box it points at */
  value?: string
  to?: string
  /** moved: the name still exists but may not be used */
  moved?: boolean
  note?: string
  /** a borrow: drawn as a dashed arrow */
  borrow?: 'shared' | 'mut'
}
export interface HeapBox {
  id: string
  text: string
}

/** Stack slots on the left, heap data on the right, arrows for owners and borrows. */
export function MemoryBoxes({ stack, heap, frames }: { stack: Slot[]; heap: HeapBox[]; frames?: { name: string; from: number }[] }) {
  const sy = (i: number) => 54 + i * 50
  const hy = (i: number) => 54 + i * 50
  return (
    <svg viewBox="0 0 660 280" role="img" aria-label="Stack and heap, with owners and borrows">
      <text x={20} y={28} fontSize={12} fill={ink3} className="mono">
        STACK · names
      </text>
      <text x={420} y={28} fontSize={12} fill={ink3} className="mono">
        HEAP · data
      </text>
      {frames?.map((f) => (
        <text key={f.name} x={20} y={sy(f.from) - 6} fontSize={11} fill={ink2} className="serif" fontStyle="italic">
          {f.name}
        </text>
      ))}
      {stack.map((s, i) => {
        const target = heap.findIndex((h) => h.id === s.to)
        const borrowOf = s.borrow ? stack.findIndex((x) => x.name === s.to) : -1
        const c = s.moved ? ink3 : s.borrow === 'mut' ? vermilion : s.borrow ? ochreSafe : ink
        return (
          <g key={s.name + i} className="fade" style={{ opacity: s.moved ? 0.5 : 1 }}>
            <rect x={20} y={sy(i)} width={150} height={34} fill={s.moved ? paper3 : '#faf8f3'} stroke={c} strokeDasharray={s.moved ? '4 3' : undefined} />
            <text x={30} y={sy(i) + 22} fontSize={14} fill={ink} className="mono">
              {s.name}
            </text>
            {s.value && (
              <text x={160} y={sy(i) + 22} textAnchor="end" fontSize={13} fill={ink2} className="mono">
                {s.value}
              </text>
            )}
            {s.note && (
              <text x={236} y={sy(i) + 22} fontSize={11} fill={s.moved ? ink3 : c}>
                {s.note}
              </text>
            )}
            {target >= 0 && !s.borrow && !s.moved && <path d={`M170 ${sy(i) + 17} C 300 ${sy(i) + 17}, 300 ${hy(target) + 17}, 420 ${hy(target) + 17}`} fill="none" stroke={ink} strokeWidth={1.4} markerEnd="url(#mb-arrow)" className="draw" style={{ ['--len' as string]: 300 }} />}
            {borrowOf >= 0 && <path d={`M170 ${sy(i) + 17} C 222 ${sy(i) + 17}, 222 ${sy(borrowOf) + 17}, 173 ${sy(borrowOf) + 17}`} fill="none" stroke={c} strokeWidth={1.4} strokeDasharray="4 3" markerEnd="url(#mb-arrow)" />}
          </g>
        )
      })}
      {heap.map((h, i) => (
        <g key={h.id} className="fade">
          <rect x={420} y={hy(i)} width={220} height={34} fill="#faf8f3" stroke={indigo} />
          <text x={430} y={hy(i) + 22} fontSize={13} fill={ink} className="mono">
            {h.text}
          </text>
        </g>
      ))}
      <defs>
        <marker id="mb-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill={ink} />
        </marker>
      </defs>
    </svg>
  )
}
const ochreSafe = '#a97617'
