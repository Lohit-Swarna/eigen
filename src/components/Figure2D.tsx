import type { ReactNode } from 'react'

/**
 * Layout for flat (SVG) figures: an optional strip of readouts, the drawing,
 * and optional controls under it. The drawing scales to fit the frame.
 */
export function Figure2D({ read, controls, children }: { read?: ReactNode; controls?: ReactNode; children: ReactNode }) {
  return (
    <div className="fig2d">
      {read && (
        <div className="fig2d-read" aria-live="polite">
          {read}
        </div>
      )}
      <div className="fig2d-svg">{children}</div>
      {controls}
    </div>
  )
}

/** One labelled value in a readout strip. */
export const Read = ({ k, v, tone }: { k: string; v: ReactNode; tone?: 'signal' }) => (
  <span className={tone === 'signal' ? 'signal' : undefined}>
    {k} <b>{v}</b>
  </span>
)
