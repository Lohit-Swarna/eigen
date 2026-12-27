import { mulberry32, gaussian } from './random'

/** Numerically stable softmax. */
export function softmax(xs: number[]): number[] {
  const m = Math.max(...xs)
  const e = xs.map((x) => Math.exp(x - m))
  const s = e.reduce((a, b) => a + b, 0)
  return e.map((v) => v / s)
}

export interface AttentionResult {
  Q: number[][]
  K: number[][]
  V: number[][]
  /** raw scores q_i · k_j / √d */
  scores: number[][]
  /** attention weights, each row sums to 1 */
  weights: number[][]
  /** outputs: weighted sums of value vectors */
  out: number[][]
}

const mm = (X: number[][], W: number[][]) => X.map((x) => W[0].map((_, c) => x.reduce((s, xi, r) => s + xi * W[r][c], 0)))

/**
 * Scaled dot-product attention (Vaswani et al., 2017):
 *   Attention(Q, K, V) = softmax(QKᵀ / √d_k) V
 * with an optional causal mask so token i only sees tokens j ≤ i.
 */
export function attention(
  X: number[][],
  Wq: number[][],
  Wk: number[][],
  Wv: number[][],
  opts: { causal?: boolean; temperature?: number } = {},
): AttentionResult {
  const Q = mm(X, Wq)
  const K = mm(X, Wk)
  const V = mm(X, Wv)
  const d = K[0].length
  const temp = opts.temperature ?? 1
  const scores = Q.map((q, i) =>
    K.map((k, j) => {
      if (opts.causal && j > i) return -Infinity
      return q.reduce((s, qi, c) => s + qi * k[c], 0) / Math.sqrt(d)
    }),
  )
  const weights = scores.map((row) => softmax(row.map((s) => s / temp)))
  const out = weights.map((w) => V[0].map((_, c) => w.reduce((s, wj, j) => s + wj * V[j][c], 0)))
  return { Q, K, V, scores, weights, out }
}

export function randomMatrix(rows: number, cols: number, seed: number, std = 1): number[][] {
  const rng = mulberry32(seed)
  return Array.from({ length: rows }, () => Array.from({ length: cols }, () => gaussian(rng) * std))
}
