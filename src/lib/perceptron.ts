/** The perceptron learning rule on 2D points with labels ±1. */
export interface LP {
  x: number
  y: number
  c: 1 | -1
}
export interface PState {
  w: [number, number, number] // w1, w2, bias
  /** index of the point that caused this update, or -1 for the start */
  cause: number
  mistakes: number
}

export const fire = (w: PState['w'], p: { x: number; y: number }) => (w[0] * p.x + w[1] * p.y + w[2] >= 0 ? 1 : -1)
export const errors = (w: PState['w'], pts: LP[]) => pts.filter((p) => fire(w, p) !== p.c).length

/** Runs passes over the data, recording the weights after every update. */
export function learn(pts: LP[], start: PState['w'], rate = 0.5, maxUpdates = 60): PState[] {
  const out: PState[] = [{ w: [...start] as PState['w'], cause: -1, mistakes: errors(start, pts) }]
  let w = [...start] as PState['w']
  for (let pass = 0; pass < 40 && out.length <= maxUpdates; pass++) {
    let changed = false
    for (let i = 0; i < pts.length && out.length <= maxUpdates; i++) {
      const p = pts[i]
      if (fire(w, p) !== p.c) {
        w = [w[0] + rate * p.c * p.x, w[1] + rate * p.c * p.y, w[2] + rate * p.c] as PState['w']
        out.push({ w, cause: i, mistakes: errors(w, pts) })
        changed = true
      }
    }
    if (!changed) break
  }
  return out
}
