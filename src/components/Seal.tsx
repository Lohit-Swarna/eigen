import { ink, ink3, rule, vermilion } from '../lib/palette'

/** A mark in the reader's record, drawn like a library stamp. */
export function Seal({ glyph, earned, size = 64 }: { glyph: string; earned: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" stroke={earned ? ink : rule} strokeWidth="1" strokeDasharray={earned ? undefined : '3 3'} />
      <circle cx="32" cy="32" r="25" fill="none" stroke={earned ? ink : rule} strokeWidth="0.6" />
      <text x="32" y="38" textAnchor="middle" fontFamily="var(--serif)" fontStyle="italic" fontSize="18" fill={earned ? ink : ink3}>
        {glyph}
      </text>
      {earned && <circle cx="32" cy="50" r="2.2" fill={vermilion} />}
    </svg>
  )
}
