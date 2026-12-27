/**
 * Marching squares: line segments of the level set f(x, y) = level over a grid.
 * Returns flat [x0, y0, x1, y1, ...] in grid-parameter coordinates.
 */
export function contourSegments(f: (x: number, y: number) => number, x0: number, x1: number, y0: number, y1: number, n: number, level: number): number[] {
  const out: number[] = []
  const dx = (x1 - x0) / n
  const dy = (y1 - y0) / n
  const v: number[][] = []
  for (let i = 0; i <= n; i++) {
    v.push([])
    for (let j = 0; j <= n; j++) v[i].push(f(x0 + i * dx, y0 + j * dy))
  }
  const lerp = (a: number, b: number) => (level - a) / (b - a)
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const a = v[i][j] // (i, j)
      const b = v[i + 1][j] // (i+1, j)
      const c = v[i + 1][j + 1]
      const d = v[i][j + 1]
      const X = x0 + i * dx
      const Y = y0 + j * dy
      const pts: number[] = []
      if (a < level !== b < level) pts.push(X + lerp(a, b) * dx, Y)
      if (b < level !== c < level) pts.push(X + dx, Y + lerp(b, c) * dy)
      if (c < level !== d < level) pts.push(X + lerp(d, c) * dx, Y + dy)
      if (d < level !== a < level) pts.push(X, Y + lerp(a, d) * dy)
      if (pts.length === 4) out.push(...pts)
      else if (pts.length === 8) out.push(pts[0], pts[1], pts[2], pts[3], pts[4], pts[5], pts[6], pts[7])
    }
  return out
}
