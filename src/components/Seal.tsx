
/** A mark in the reader's record, drawn like a library stamp. */
export function Seal({ glyph, earned, size = 64 }: { glyph: string; earned: boolean; size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="none" style={{ stroke: earned ? 'var(--ink)' : 'var(--rule)' }} strokeWidth="1" strokeDasharray={earned ? undefined : '3 3'} />
      <circle cx="32" cy="32" r="25" fill="none" style={{ stroke: earned ? 'var(--ink)' : 'var(--rule)' }} strokeWidth="0.6" />
      <text x="32" y="38" textAnchor="middle" fontFamily="var(--serif)" fontStyle="italic" fontSize="18" style={{ fill: earned ? 'var(--ink)' : 'var(--ink-3)' }}>
        {glyph}
      </text>
      {earned && <circle cx="32" cy="50" r="2.2" style={{ fill: 'var(--vermilion)' }} />}
    </svg>
  )
}
