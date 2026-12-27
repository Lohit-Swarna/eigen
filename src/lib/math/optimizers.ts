import { gaussian } from './random'

export type V2 = [number, number]

export interface Surface {
  id: 'bowl' | 'valley' | 'wells' | 'saddle'
  name: string
  blurb: string
  domain: { x: [number, number]; y: [number, number] }
  f: (x: number, y: number) => number
  grad: (x: number, y: number) => V2
  /** A sensible place to start the descent for the story. */
  start: V2
  /** Known minima, for markers. */
  minima: V2[]
}

const wellsSpec = [
  { cx: 1.1, cy: 0.9, a: 1.6, s: 0.55 }, // deep global minimum
  { cx: -1.2, cy: -0.6, a: 1.05, s: 0.5 }, // shallower local minimum
  { cx: -0.6, cy: 1.4, a: 0.7, s: 0.4 },
]

export const surfaces: Record<Surface['id'], Surface> = {
  bowl: {
    id: 'bowl',
    name: 'Elongated bowl',
    blurb: 'A convex quadratic that is 10× steeper in one direction than the other.',
    domain: { x: [-3, 3], y: [-3, 3] },
    f: (x, y) => 0.1 * x * x + 1.0 * y * y,
    grad: (x, y) => [0.2 * x, 2.0 * y],
    start: [-2.6, 1.6],
    minima: [[0, 0]],
  },
  valley: {
    id: 'valley',
    name: 'Curved valley',
    blurb: 'A Rosenbrock-style banana valley: easy to find, slow to follow.',
    domain: { x: [-2, 2], y: [-1, 3] },
    f: (x, y) => (1 - x) ** 2 + 5 * (y - x * x) ** 2,
    grad: (x, y) => [-2 * (1 - x) - 20 * x * (y - x * x), 10 * (y - x * x)],
    start: [-1.6, 2.4],
    minima: [[1, 1]],
  },
  wells: {
    id: 'wells',
    name: 'Rolling hills',
    blurb: 'Several basins: where you start decides where you end up.',
    domain: { x: [-2.5, 2.5], y: [-2.5, 2.5] },
    f: (x, y) => {
      let v = 0.08 * (x * x + y * y)
      for (const w of wellsSpec) v -= w.a * Math.exp(-((x - w.cx) ** 2 + (y - w.cy) ** 2) / (2 * w.s * w.s))
      return v
    },
    grad: (x, y) => {
      let gx = 0.16 * x
      let gy = 0.16 * y
      for (const w of wellsSpec) {
        const e = w.a * Math.exp(-((x - w.cx) ** 2 + (y - w.cy) ** 2) / (2 * w.s * w.s))
        gx += (e * (x - w.cx)) / (w.s * w.s)
        gy += (e * (y - w.cy)) / (w.s * w.s)
      }
      return [gx, gy]
    },
    start: [-2.1, 0.4],
    minima: wellsSpec.map((w) => [w.cx, w.cy] as V2),
  },
  saddle: {
    id: 'saddle',
    name: 'Saddle',
    blurb: 'A mountain pass: a minimum along one axis, a maximum along the other.',
    domain: { x: [-2, 2], y: [-2, 2] },
    f: (x, y) => 0.5 * x * x - 0.5 * y * y + 0.125 * y ** 4,
    grad: (x, y) => [x, -y + 0.5 * y ** 3],
    start: [-1.8, 0.002],
    minima: [
      [0, Math.SQRT2],
      [0, -Math.SQRT2],
    ],
  },
}

export type OptimizerId = 'sgd' | 'momentum' | 'adam'

export interface OptimizerConfig {
  kind: OptimizerId
  lr: number
  beta: number // momentum coefficient
  beta1?: number
  beta2?: number
  /** std of gaussian noise added to the gradient, to mimic minibatch SGD */
  noise?: number
}

export interface OptState {
  p: V2
  v: V2 // velocity (momentum) or first moment (adam)
  s: V2 // second moment (adam)
  t: number
}

export const initState = (p: V2): OptState => ({ p: [p[0], p[1]], v: [0, 0], s: [0, 0], t: 0 })

/**
 * One update of the chosen optimiser.
 *  SGD:       θ ← θ − η g
 *  Momentum:  v ← β v + g,  θ ← θ − η v           (heavy-ball form)
 *  Adam:      m ← β₁m + (1−β₁)g, s ← β₂s + (1−β₂)g², θ ← θ − η m̂ / (√ŝ + ε)
 */
export function step(surface: Surface, st: OptState, cfg: OptimizerConfig, rng?: () => number): OptState {
  let g = surface.grad(st.p[0], st.p[1])
  if (cfg.noise && rng) g = [g[0] + cfg.noise * gaussian(rng), g[1] + cfg.noise * gaussian(rng)]
  const t = st.t + 1
  if (cfg.kind === 'sgd') {
    return { p: [st.p[0] - cfg.lr * g[0], st.p[1] - cfg.lr * g[1]], v: st.v, s: st.s, t }
  }
  if (cfg.kind === 'momentum') {
    const v: V2 = [cfg.beta * st.v[0] + g[0], cfg.beta * st.v[1] + g[1]]
    return { p: [st.p[0] - cfg.lr * v[0], st.p[1] - cfg.lr * v[1]], v, s: st.s, t }
  }
  const b1 = cfg.beta1 ?? 0.9
  const b2 = cfg.beta2 ?? 0.999
  const eps = 1e-8
  const m: V2 = [b1 * st.v[0] + (1 - b1) * g[0], b1 * st.v[1] + (1 - b1) * g[1]]
  const s: V2 = [b2 * st.s[0] + (1 - b2) * g[0] ** 2, b2 * st.s[1] + (1 - b2) * g[1] ** 2]
  const mh: V2 = [m[0] / (1 - b1 ** t), m[1] / (1 - b1 ** t)]
  const sh: V2 = [s[0] / (1 - b2 ** t), s[1] / (1 - b2 ** t)]
  return {
    p: [st.p[0] - (cfg.lr * mh[0]) / (Math.sqrt(sh[0]) + eps), st.p[1] - (cfg.lr * mh[1]) / (Math.sqrt(sh[1]) + eps)],
    v: m,
    s,
    t,
  }
}

export const diverged = (st: OptState) =>
  !Number.isFinite(st.p[0]) || !Number.isFinite(st.p[1]) || Math.abs(st.p[0]) > 50 || Math.abs(st.p[1]) > 50

/** Run an optimiser for `steps` iterations and return the full path. */
export function trajectory(surface: Surface, start: V2, cfg: OptimizerConfig, steps: number, rng?: () => number): V2[] {
  let st = initState(start)
  const path: V2[] = [st.p]
  for (let i = 0; i < steps; i++) {
    st = step(surface, st, cfg, rng)
    if (diverged(st)) break
    path.push(st.p)
  }
  return path
}
