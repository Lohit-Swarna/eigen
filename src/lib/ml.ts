/** Small, readable versions of two classic methods, for figures. */
export interface P2 {
  x: number
  y: number
}
export interface Labelled extends P2 {
  c: number
}

const d2 = (a: P2, b: P2) => (a.x - b.x) ** 2 + (a.y - b.y) ** 2

/** k-nearest neighbours: the k closest training points and the majority label among them. */
export function knn(train: Labelled[], q: P2, k: number) {
  const near = [...train].map((p, i) => ({ i, d: d2(p, q) })).sort((a, b) => a.d - b.d || a.i - b.i).slice(0, k)
  const votes = new Map<number, number>()
  for (const n of near) votes.set(train[n.i].c, (votes.get(train[n.i].c) ?? 0) + 1)
  let best = -1
  let bestV = -1
  for (const [c, v] of [...votes].sort((a, b) => a[0] - b[0])) if (v > bestV) [best, bestV] = [c, v]
  return { label: best, near: near.map((n) => n.i), radius: Math.sqrt(near[near.length - 1]?.d ?? 0) }
}

export interface KMeansStep {
  centres: P2[]
  assign: number[]
  moved: number
}

/** k-means: alternate assigning points to the nearest centre and moving centres to their means. */
export function kmeans(pts: P2[], start: P2[], maxIter = 12): KMeansStep[] {
  let centres = start.map((c) => ({ ...c }))
  const steps: KMeansStep[] = []
  const assignOf = (cs: P2[]) => pts.map((p) => cs.reduce((bi, c, i) => (d2(p, c) < d2(p, cs[bi]) ? i : bi), 0))
  steps.push({ centres, assign: pts.map(() => -1), moved: 0 })
  for (let it = 0; it < maxIter; it++) {
    const assign = assignOf(centres)
    steps.push({ centres, assign, moved: 0 })
    const next = centres.map((c, k) => {
      const mine = pts.filter((_, i) => assign[i] === k)
      return mine.length ? { x: mine.reduce((s, p) => s + p.x, 0) / mine.length, y: mine.reduce((s, p) => s + p.y, 0) / mine.length } : c
    })
    const moved = Math.max(...next.map((c, k) => Math.sqrt(d2(c, centres[k]))))
    centres = next
    steps.push({ centres, assign, moved })
    if (moved < 1e-9) break
  }
  return steps
}
