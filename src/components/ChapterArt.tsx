import { useMemo } from 'react'

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

/** Deterministic generative cover art for a chapter card: a family of flowing curves. */
export function ChapterArt({ id, color }: { id: string; color: string }) {
  const paths = useMemo(() => {
    let seed = hash(id)
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0
      return seed / 4294967296
    }
    const f1 = 1 + rnd() * 3
    const f2 = 0.5 + rnd() * 2
    const ph = rnd() * 6
    const out: string[] = []
    for (let k = 0; k < 14; k++) {
      let d = ''
      for (let i = 0; i <= 60; i++) {
        const x = (i / 60) * 400
        const t = i / 60
        const y = 75 + Math.sin(t * Math.PI * f1 + ph + k * 0.22) * (22 + k * 2) * Math.cos(t * f2 + k * 0.1) + (k - 7) * 4
        d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1)
      }
      out.push(d)
    }
    return out
  }, [id])
  return (
    <svg viewBox="0 0 400 150" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <radialGradient id={`bg-${id}`} cx="30%" cy="20%" r="90%">
          <stop offset="0" stopColor={color} stopOpacity="0.28" />
          <stop offset="1" stopColor="#05060b" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="400" height="150" fill={`url(#bg-${id})`} />
      {paths.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={color} strokeOpacity={0.15 + (i / paths.length) * 0.6} strokeWidth={1.2} />
      ))}
    </svg>
  )
}
