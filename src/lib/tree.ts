/** A small classification tree on 2D points, grown with Gini impurity. */
export interface Pt {
  x: number
  y: number
  c: 0 | 1
}

export type Node =
  | { leaf: true; counts: [number, number]; gini: number; box: Box; depth: number }
  | { leaf: false; axis: 'x' | 'y'; t: number; counts: [number, number]; gini: number; box: Box; depth: number; lo: Node; hi: Node }

export interface Box {
  x0: number
  x1: number
  y0: number
  y1: number
}

export const countsOf = (pts: Pt[]): [number, number] => {
  let a = 0
  for (const p of pts) if (p.c === 0) a++
  return [a, pts.length - a]
}

export function gini(counts: [number, number]) {
  const n = counts[0] + counts[1]
  if (!n) return 0
  const p = counts[0] / n
  return 1 - p * p - (1 - p) * (1 - p)
}

/** Best single split of a set of points: the threshold that lowers weighted Gini the most. */
export function bestSplit(pts: Pt[]) {
  let best: { axis: 'x' | 'y'; t: number; score: number } | null = null
  for (const axis of ['x', 'y'] as const) {
    const vals = [...new Set(pts.map((p) => p[axis]))].sort((a, b) => a - b)
    for (let i = 0; i < vals.length - 1; i++) {
      const t = (vals[i] + vals[i + 1]) / 2
      const lo = pts.filter((p) => p[axis] <= t)
      const hi = pts.filter((p) => p[axis] > t)
      const score = (lo.length * gini(countsOf(lo)) + hi.length * gini(countsOf(hi))) / pts.length
      if (!best || score < best.score - 1e-12) best = { axis, t, score }
    }
  }
  return best
}

export function grow(pts: Pt[], maxDepth: number, box: Box = { x0: 0, x1: 1, y0: 0, y1: 1 }, depth = 0, minLeaf = 1): Node {
  const counts = countsOf(pts)
  const g = gini(counts)
  const split = depth < maxDepth && g > 0 && pts.length >= 2 * minLeaf ? bestSplit(pts) : null
  if (!split) return { leaf: true, counts, gini: g, box, depth }
  const lo = pts.filter((p) => p[split.axis] <= split.t)
  const hi = pts.filter((p) => p[split.axis] > split.t)
  const loBox = split.axis === 'x' ? { ...box, x1: split.t } : { ...box, y1: split.t }
  const hiBox = split.axis === 'x' ? { ...box, x0: split.t } : { ...box, y0: split.t }
  return { leaf: false, axis: split.axis, t: split.t, counts, gini: g, box, depth, lo: grow(lo, maxDepth, loBox, depth + 1, minLeaf), hi: grow(hi, maxDepth, hiBox, depth + 1, minLeaf) }
}

export const leaves = (n: Node): Extract<Node, { leaf: true }>[] => (n.leaf ? [n] : [...leaves(n.lo), ...leaves(n.hi)])
export const majority = (counts: [number, number]): 0 | 1 => (counts[1] > counts[0] ? 1 : 0)

export function predict(n: Node, p: { x: number; y: number }): 0 | 1 {
  while (!n.leaf) n = p[n.axis] <= n.t ? n.lo : n.hi
  return majority(n.counts)
}

export const accuracy = (n: Node, pts: Pt[]) => pts.filter((p) => predict(n, p) === p.c).length / Math.max(1, pts.length)

/** Deterministic pseudo-random numbers, so figures look the same on every visit. */
export function rng(seed: number) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}
