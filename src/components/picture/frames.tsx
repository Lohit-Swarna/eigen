import type { ReactNode } from 'react'
import { Arrow, At, Bubble, C, Crate, Stage, T, Tag, Token } from './kit'

/**
 * Declarative scenes: describe what is on the stage at each beat, and the
 * renderer glides every object (by id) from where it was to where it is.
 */
export type Obj =
  | { k: 'crate'; x: number; y: number; value: ReactNode; kind?: string; w?: number; h?: number; fill?: string; size?: number }
  | { k: 'tag'; x: number; y: number; text: string; c?: string }
  | { k: 'token'; x: number; y: number; r?: number; label?: ReactNode; fill?: string; size?: number }
  | { k: 'text'; x: number; y: number; text: ReactNode; size?: number; c?: string; anchor?: 'start' | 'middle' | 'end'; mono?: boolean }
  | { k: 'bubble'; x: number; y: number; text: string }
  | { k: 'arrow'; x1: number; y1: number; x2: number; y2: number; c?: string; bend?: number; dash?: string }
  | { k: 'rect'; x: number; y: number; w: number; h: number; fill?: string; stroke?: string; dash?: string }
  | { k: 'art'; x?: number; y?: number; node: ReactNode }
  /** a table cell: a plain box with centred text */
  | { k: 'cell'; x: number; y: number; w: number; h: number; value: ReactNode; fill?: string; size?: number; head?: boolean }

export type Frame = Record<string, Obj>
type Patch = Record<string, Partial<Obj> | Obj | null>

/** Builds frames from a first frame and a list of changes (null removes an object). */
export function beats(first: Frame, ...patches: Patch[]): Frame[] {
  const out: Frame[] = [first]
  for (const p of patches) {
    const prev = out[out.length - 1]
    const next: Frame = { ...prev }
    for (const [id, ch] of Object.entries(p)) {
      if (ch === null) delete next[id]
      else next[id] = { ...(prev[id] ?? {}), ...ch } as Obj
    }
    out.push(next)
  }
  return out
}

const pos = (o: Obj) => (o.k === 'arrow' ? { x: 0, y: 0 } : { x: o.x ?? 0, y: o.y ?? 0 })

function draw(o: Obj, base: { x: number; y: number }): ReactNode {
  const x = o.k === 'arrow' ? 0 : base.x
  const y = o.k === 'arrow' ? 0 : base.y
  switch (o.k) {
    case 'crate':
      return <Crate x={x} y={y} value={o.value} kind={o.kind} w={o.w} h={o.h} fill={o.fill} size={o.size} />
    case 'tag':
      return <Tag x={x} y={y} text={o.text} c={o.c} />
    case 'token':
      return <Token x={x} y={y} r={o.r} label={o.label} fill={o.fill} size={o.size} />
    case 'text':
      return (
        <T x={x} y={y} size={o.size ?? 15} c={o.c ?? C.ink2} anchor={o.anchor} mono={o.mono}>
          {o.text}
        </T>
      )
    case 'bubble':
      return <Bubble x={x} y={y} text={o.text} />
    case 'arrow':
      return <Arrow x1={o.x1} y1={o.y1} x2={o.x2} y2={o.y2} c={o.c} bend={o.bend} dash={o.dash} />
    case 'rect':
      return <rect x={x} y={y} width={o.w} height={o.h} fill={o.fill ?? 'none'} stroke={o.stroke ?? C.ink} strokeWidth={1.3} strokeDasharray={o.dash} />
    case 'art':
      return <g transform={`translate(${x} ${y})`}>{o.node}</g>
    case 'cell':
      return (
        <g>
          <rect x={x} y={y} width={o.w} height={o.h} fill={o.fill ?? C.paper} stroke={o.head ? C.ink : C.rule} strokeWidth={o.head ? 1.2 : 1} />
          <T x={x + o.w / 2} y={y + o.h / 2 + (o.size ?? 14) * 0.36} size={o.size ?? 14} c={o.head ? C.ink2 : C.ink} mono>
            {o.value}
          </T>
        </g>
      )
  }
}

/** Renders beat b of a frame list; `back` is drawn under everything and never moves. */
export type FramesPicture = ((b: number) => ReactNode) & { frames: Frame[]; label: string }

export function framesPicture(frames: Frame[], label: string, back?: ReactNode): FramesPicture {
  const ids: string[] = []
  const first: Record<string, Obj> = {}
  for (const f of frames)
    for (const [id, o] of Object.entries(f))
      if (!(id in first)) {
        ids.push(id)
        first[id] = o
      }
  const pic = (b: number) => {
    const f = frames[Math.min(b, frames.length - 1)]
    return (
      <Stage label={label}>
        {back}
        {ids.map((id) => {
          const here = f[id]
          // when absent, stay where it was last seen (or will first be) and fade out
          let o = here
          if (!o) {
            for (let k = Math.min(b, frames.length - 1); k >= 0 && !o; k--) o = frames[k][id]
            o = o ?? first[id]
          }
          const base = pos(first[id])
          const now = pos(o)
          return (
            <At key={id} x={now.x - base.x} y={now.y - base.y} o={here ? 1 : 0}>
              {draw(o, base)}
            </At>
          )
        })}
      </Stage>
    )
  }
  return Object.assign(pic, { frames, label })
}
