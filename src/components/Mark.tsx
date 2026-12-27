/**
 * Eigen's mark: a circle stretched into an ellipse by a matrix. The red arrow
 * is the eigenvector, the one direction the stretch doesn't turn.
 */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <circle cx="16" cy="16" r="7" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.35" />
      <g transform="rotate(-35 16 16)">
        <ellipse cx="16" cy="16" rx="13.5" ry="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <line x1="16" y1="16" x2="27.2" y2="16" stroke="#c8401c" strokeWidth="2" strokeLinecap="round" />
        <path d="M24.6 13.4 L28.4 16 L24.6 18.6" fill="none" stroke="#c8401c" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
    </svg>
  )
}
