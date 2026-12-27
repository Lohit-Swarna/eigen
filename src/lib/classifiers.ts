/** Several small classifiers with one shape: fit on labelled 2D points, return a predict function. */
import { knn as knnVote, type Labelled } from './ml'
import { grow, predict as treePredict, type Pt } from './tree'
import { rng } from './tree'

export type Model = (x: number, y: number) => 0 | 1

/** Least squares on labels −1/+1 with features x, y, x², y², xy, 1 off; plain linear by default. */
export function linear(pts: Labelled[]): Model {
  // Solve the 3×3 normal equations for w in w·[x, y, 1] ≈ label.
  const A = [
    [0, 0, 0],
    [0, 0, 0],
    [0, 0, 0],
  ]
  const b = [0, 0, 0]
  for (const p of pts) {
    const f = [p.x, p.y, 1]
    const t = p.c ? 1 : -1
    for (let i = 0; i < 3; i++) {
      b[i] += f[i] * t
      for (let j = 0; j < 3; j++) A[i][j] += f[i] * f[j]
    }
  }
  const w = solve3(A, b)
  return (x, y) => (w[0] * x + w[1] * y + w[2] >= 0 ? 1 : 0)
}

function solve3(A: number[][], b: number[]) {
  const M = A.map((r, i) => [...r, b[i]])
  for (let c = 0; c < 3; c++) {
    let p = c
    for (let r = c + 1; r < 3; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r
    ;[M[c], M[p]] = [M[p], M[c]]
    const d = M[c][c] || 1e-12
    for (let r = 0; r < 3; r++) {
      if (r === c) continue
      const f = M[r][c] / d
      for (let k = c; k < 4; k++) M[r][k] -= f * M[c][k]
    }
  }
  return [M[0][3] / (M[0][0] || 1e-12), M[1][3] / (M[1][1] || 1e-12), M[2][3] / (M[2][2] || 1e-12)]
}

/** Gaussian naive Bayes: each class is a bell shape along each axis, independently. */
export function naiveBayes(pts: Labelled[]): Model {
  const stats = [0, 1].map((c) => {
    const s = pts.filter((p) => p.c === c)
    const n = s.length || 1
    const mx = s.reduce((a, p) => a + p.x, 0) / n
    const my = s.reduce((a, p) => a + p.y, 0) / n
    const vx = s.reduce((a, p) => a + (p.x - mx) ** 2, 0) / n + 1e-4
    const vy = s.reduce((a, p) => a + (p.y - my) ** 2, 0) / n + 1e-4
    return { prior: n / pts.length, mx, my, vx, vy }
  })
  const logp = (s: (typeof stats)[number], x: number, y: number) => Math.log(s.prior) - 0.5 * (Math.log(s.vx) + Math.log(s.vy) + (x - s.mx) ** 2 / s.vx + (y - s.my) ** 2 / s.vy)
  return (x, y) => (logp(stats[1], x, y) > logp(stats[0], x, y) ? 1 : 0)
}

export const nearest =
  (k: number) =>
  (pts: Labelled[]): Model =>
  (x, y) =>
    knnVote(pts, { x, y }, k).label as 0 | 1

export const tree =
  (depth: number) =>
  (pts: Labelled[]): Model => {
    const t = grow(pts as Pt[], depth)
    return (x, y) => treePredict(t, { x, y })
  }

export const accuracyOf = (m: Model, pts: Labelled[]) => pts.filter((p) => m(p.x, p.y) === p.c).length / Math.max(1, pts.length)

export type Shape = 'blobs' | 'moons' | 'rings'

/** Toy datasets in the unit square. */
export function dataset(shape: Shape, n: number, seed: number, noise = 0.06): Labelled[] {
  const r = rng(seed)
  const g = () => (r() + r() + r() - 1.5) * noise * 2
  return Array.from({ length: n }, (_, i) => {
    const c = (i % 2) as 0 | 1
    if (shape === 'blobs') return { x: (c ? 0.66 : 0.34) + g() * 2.2, y: (c ? 0.62 : 0.38) + g() * 2.2, c }
    if (shape === 'moons') {
      const t = r() * Math.PI
      return c ? { x: 0.62 - 0.28 * Math.cos(t) + g(), y: 0.56 - 0.28 * Math.sin(t) + g(), c } : { x: 0.38 + 0.28 * Math.cos(t) + g(), y: 0.44 + 0.28 * Math.sin(t) + g(), c }
    }
    const t = r() * 2 * Math.PI
    const rad = c ? 0.36 : 0.13
    return { x: 0.5 + (rad + g()) * Math.cos(t), y: 0.5 + (rad + g()) * Math.sin(t), c }
  })
}
