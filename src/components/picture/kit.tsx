import type { CSSProperties, ReactNode } from 'react'

/**
 * Drawing kit for picture scenes: everyday objects drawn in the site's ink,
 * on a 640 × 400 stage. Things move between beats with CSS transitions, so a
 * scene is just "where is everything at beat n".
 */
export const W = 640
export const H = 400
export const C = {
  ink: '#17160f',
  ink2: '#4a4740',
  ink3: '#86827a',
  rule: '#d4cfc1',
  paper: '#faf8f3',
  paper3: '#e8e4d8',
  red: '#c8401c',
  blue: '#263a6b',
  ochre: '#a97617',
  sage: '#557352',
  redSoft: '#f3d9cf',
  blueSoft: '#d9deea',
  ochreSoft: '#efe2c4',
  sageSoft: '#dbe5d8',
}

export function Stage({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg className="pic-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {children}
    </svg>
  )
}

/** A group that glides to (x, y) and fades; the core of every animation. */
export function At({ x = 0, y = 0, o = 1, s = 1, r = 0, children, slow }: { x?: number; y?: number; o?: number; s?: number; r?: number; children: ReactNode; slow?: boolean }) {
  const style: CSSProperties = { transform: `translate(${x}px, ${y}px) rotate(${r}deg) scale(${s})`, opacity: o, transition: slow ? 'transform 1.1s cubic-bezier(.2,.7,.2,1), opacity .6s' : undefined }
  return (
    <g className="kit-move" style={style}>
      {children}
    </g>
  )
}

export function T({ x, y, children, size = 15, c = C.ink, anchor = 'middle', mono, w = 400, italic }: { x: number; y: number; children: ReactNode; size?: number; c?: string; anchor?: 'start' | 'middle' | 'end'; mono?: boolean; w?: number; italic?: boolean }) {
  return (
    <text x={x} y={y} fontSize={size} fill={c} textAnchor={anchor} fontFamily={mono ? 'var(--mono)' : 'var(--serif)'} fontStyle={italic ? 'italic' : undefined} style={{ fontWeight: w }}>
      {children}
    </text>
  )
}

/** A labelled box: a jar, a carriage, a locker, a cell. */
export function Box({ x, y, w, h, fill = C.paper, stroke = C.ink, sw = 1.4, dash, children, round = 0 }: { x: number; y: number; w: number; h: number; fill?: string; stroke?: string; sw?: number; dash?: string; children?: ReactNode; round?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={round} fill={fill} stroke={stroke} strokeWidth={sw} strokeDasharray={dash} />
      {children}
    </g>
  )
}

/** A sticky note / name tag: the shape used for every name in a program. */
export function Tag({ x, y, text, c = C.red, w }: { x: number; y: number; text: string; c?: string; w?: number }) {
  const width = w ?? Math.max(54, text.length * 8.4 + 22)
  return (
    <g>
      <path d={`M${x} ${y} h${width} v26 h${-width} l-10 -13 z`} fill={c} />
      <circle cx={x + 2} cy={y + 13} r={3} fill={C.paper} />
      <T x={x + width / 2 + 2} y={y + 18} size={14} c={C.paper} mono w={500}>
        {text}
      </T>
    </g>
  )
}

export function Arrow({ x1, y1, x2, y2, c = C.ink, sw = 1.4, bend = 0, dash, head = true }: { x1: number; y1: number; x2: number; y2: number; c?: string; sw?: number; bend?: number; dash?: string; head?: boolean }) {
  const mx = (x1 + x2) / 2
  const my = (y1 + y2) / 2 - bend
  const d = `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`
  const a = Math.atan2(y2 - my, x2 - mx)
  const hx = (k: number) => x2 - 9 * Math.cos(a + k)
  const hy = (k: number) => y2 - 9 * Math.sin(a + k)
  return (
    <g>
      <path d={d} fill="none" stroke={c} strokeWidth={sw} strokeDasharray={dash} />
      {head && <path d={`M${hx(0.45)} ${hy(0.45)} L${x2} ${y2} L${hx(-0.45)} ${hy(-0.45)}`} fill="none" stroke={c} strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" />}
    </g>
  )
}

/** A round token: an item, a coin, a ball, an order. */
export function Token({ x, y, r = 18, fill = C.paper, stroke = C.ink, label, size = 13, c = C.ink }: { x: number; y: number; r?: number; fill?: string; stroke?: string; label?: ReactNode; size?: number; c?: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={stroke} strokeWidth={1.3} />
      {label !== undefined && (
        <T x={x} y={y + size / 3} size={size} c={c} mono>
          {label}
        </T>
      )}
    </g>
  )
}

/** A ground line with a caption, to anchor a scene. */
export function Floor({ y = 360, label }: { y?: number; label?: string }) {
  return (
    <g>
      <line x1={24} y1={y} x2={W - 24} y2={y} stroke={C.rule} strokeWidth={1} />
      {label && (
        <T x={W - 28} y={y + 20} size={12} c={C.ink3} anchor="end" mono>
          {label}
        </T>
      )}
    </g>
  )
}

/** A speech or result bubble. */
export function Bubble({ x, y, text, c = C.ink, fill = C.paper }: { x: number; y: number; text: string; c?: string; fill?: string }) {
  const w = Math.max(60, text.length * 8.2 + 26)
  return (
    <g>
      <rect x={x - w / 2} y={y - 18} width={w} height={34} fill={fill} stroke={c} strokeWidth={1.3} />
      <path d={`M${x - 8} ${y + 16} l8 10 l8 -10`} fill={fill} stroke={c} strokeWidth={1.3} />
      <line x1={x - 7} y1={y + 16} x2={x + 7} y2={y + 16} stroke={fill} strokeWidth={2} />
      <T x={x} y={y + 5} size={14} c={c} mono>
        {text}
      </T>
    </g>
  )
}

/** A value in memory, drawn as a labelled crate: what a name points at. */
export function Crate({ x, y, value, kind, w = 120, h = 84, fill = C.paper, size = 30 }: { x: number; y: number; value: ReactNode; kind?: string; w?: number; h?: number; fill?: string; size?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={fill} stroke={C.ink} strokeWidth={1.5} />
      <line x1={x} y1={y + 12} x2={x + w} y2={y + 12} stroke={C.rule} strokeWidth={1} />
      <T x={x + w / 2} y={y + h / 2 + size / 2.4} size={size} mono>
        {value}
      </T>
      {kind && (
        <T x={x + w / 2} y={y + h + 20} size={12} c={C.ink3} mono>
          {kind}
        </T>
      )}
    </g>
  )
}

/** A simple bus, for counting seats and passengers. */
export function Bus({ x, y, filled = 0, seats = 8 }: { x: number; y: number; filled?: number; seats?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={260} height={74} fill={C.ochreSoft} stroke={C.ink} strokeWidth={1.4} />
      {Array.from({ length: seats }, (_, i) => (
        <rect key={i} x={x + 14 + i * 29} y={y + 12} width={22} height={24} fill={i < filled ? C.ink2 : C.paper} stroke={C.ink} strokeWidth={1} />
      ))}
      <circle cx={x + 54} cy={y + 76} r={12} fill={C.paper} stroke={C.ink} strokeWidth={1.4} />
      <circle cx={x + 206} cy={y + 76} r={12} fill={C.paper} stroke={C.ink} strokeWidth={1.4} />
    </g>
  )
}

/** A conveyor belt: items ride it one at a time. */
export function Belt({ x, y, w }: { x: number; y: number; w: number }) {
  const n = Math.floor(w / 40)
  return (
    <g>
      <rect x={x} y={y} width={w} height={14} fill={C.paper3} stroke={C.ink} strokeWidth={1.3} />
      {Array.from({ length: n + 1 }, (_, i) => (
        <circle key={i} cx={x + 7 + (i * (w - 14)) / n} cy={y + 22} r={6} fill={C.paper} stroke={C.ink} strokeWidth={1.1} />
      ))}
    </g>
  )
}

/** A counter or till with a screen. */
export function Till({ x, y, label = 'till' }: { x: number; y: number; label?: string }) {
  return (
    <g>
      <rect x={x} y={y} width={150} height={110} fill={C.paper} stroke={C.ink} strokeWidth={1.4} />
      <rect x={x + 14} y={y + 14} width={122} height={44} fill={C.ink} />
      <T x={x + 75} y={y + 92} size={12} c={C.ink3} mono>
        {label}
      </T>
    </g>
  )
}

/** A person, drawn as simply as a road sign. */
export function Person({ x, y, c = C.ink, label }: { x: number; y: number; c?: string; label?: string }) {
  return (
    <g>
      <circle cx={x} cy={y - 30} r={10} fill={C.paper} stroke={c} strokeWidth={1.5} />
      <path d={`M${x - 15} ${y + 10} q0 -30 15 -30 q15 0 15 30 z`} fill={C.paper} stroke={c} strokeWidth={1.5} />
      {label && (
        <T x={x} y={y + 28} size={12} c={C.ink2} mono>
          {label}
        </T>
      )}
    </g>
  )
}
