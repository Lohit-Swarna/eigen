/** Manifold's mark: three nested contour lines of one surface, with the minimum marked. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M4 22c2-9 8-15 14-15s9 4 9 9-5 10-12 10-11-1-11-4z" />
        <path d="M9 21c1.5-5 5-9 9-9s5.5 2.5 5.5 5.5-3 6-7.5 6-7-.6-7-2.5z" />
        <path d="M14 20c.8-2.4 2.4-4 4.2-4s2.4 1.2 2.4 2.6-1.3 2.7-3.3 2.7-3.3-.3-3.3-1.3z" />
      </g>
      <circle cx="17.6" cy="18.6" r="1.6" fill="#c8401c" />
    </svg>
  )
}
