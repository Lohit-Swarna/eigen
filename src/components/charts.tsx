import type { ReactNode } from 'react'
import { ink, ink2, ink3, rule } from '../lib/palette'

/** Linear scale from a data domain to a pixel range. */
export const scale = (d0: number, d1: number, r0: number, r1: number) => (v: number) => r0 + ((v - d0) / (d1 - d0 || 1)) * (r1 - r0)

/** Round tick values between a and b. */
export function ticks(a: number, b: number, n = 5) {
  const span = b - a
  const step0 = span / n
  const mag = 10 ** Math.floor(Math.log10(step0))
  const step = [1, 2, 2.5, 5, 10].map((m) => m * mag).find((s) => s >= step0) ?? step0
  const out: number[] = []
  for (let v = Math.ceil(a / step) * step; v <= b + 1e-9; v += step) out.push(+v.toFixed(10))
  return out
}

export interface Box {
  x: number
  y: number
  w: number
  h: number
}

/** Axes with hairline ticks and labels, drawn in the house style. */
export function Axes({ box, x, y, xTicks, yTicks, xLabel, yLabel, xFmt = String, yFmt = String, grid = true }: { box: Box; x: (v: number) => number; y: (v: number) => number; xTicks?: number[]; yTicks?: number[]; xLabel?: string; yLabel?: string; xFmt?: (v: number) => string; yFmt?: (v: number) => string; grid?: boolean }) {
  return (
    <g>
      {grid &&
        yTicks?.map((t) => <line key={'g' + t} x1={box.x} x2={box.x + box.w} y1={y(t)} y2={y(t)} stroke={rule} strokeWidth={0.6} />)}
      <line x1={box.x} x2={box.x + box.w} y1={box.y + box.h} y2={box.y + box.h} stroke={ink} strokeWidth={1} />
      <line x1={box.x} x2={box.x} y1={box.y} y2={box.y + box.h} stroke={ink} strokeWidth={1} />
      {xTicks?.map((t) => (
        <g key={'x' + t}>
          <line x1={x(t)} x2={x(t)} y1={box.y + box.h} y2={box.y + box.h + 4} stroke={ink} strokeWidth={0.8} />
          <text x={x(t)} y={box.y + box.h + 16} textAnchor="middle" fontSize={11} fill={ink3} className="mono">
            {xFmt(t)}
          </text>
        </g>
      ))}
      {yTicks?.map((t) => (
        <text key={'y' + t} x={box.x - 7} y={y(t) + 4} textAnchor="end" fontSize={11} fill={ink3} className="mono">
          {yFmt(t)}
        </text>
      ))}
      {xLabel && (
        <text x={box.x + box.w / 2} y={box.y + box.h + 34} textAnchor="middle" fontSize={12} fill={ink2}>
          {xLabel}
        </text>
      )}
      {yLabel && (
        <text x={box.x} y={box.y - 10} textAnchor="start" fontSize={12} fill={ink2}>
          {yLabel}
        </text>
      )}
    </g>
  )
}

/** A short annotation with a leader line, for pointing at the thing that matters. */
export function Note({ x, y, dx = 30, dy = -26, children, color = ink }: { x: number; y: number; dx?: number; dy?: number; children: ReactNode; color?: string }) {
  return (
    <g className="fade">
      <line x1={x} y1={y} x2={x + dx} y2={y + dy} stroke={color} strokeWidth={0.8} />
      <circle cx={x} cy={y} r={2} fill={color} />
      <text x={x + dx + (dx >= 0 ? 4 : -4)} y={y + dy + 4} fontSize={12} fill={color} textAnchor={dx >= 0 ? 'start' : 'end'} className="serif halo" fontStyle="italic">
        {children}
      </text>
    </g>
  )
}
