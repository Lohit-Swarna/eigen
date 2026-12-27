import { leastSquares } from './linalg'

/**
 * Legendre polynomials P_0..P_d at x via the three-term recurrence
 *   (k+1) P_{k+1}(x) = (2k+1) x P_k(x) − k P_{k−1}(x).
 * They are orthogonal on [−1, 1], which keeps high-degree fits well conditioned.
 * Any polynomial of degree d is a combination of P_0..P_d, so fitting in this
 * basis gives exactly the same fitted curve as fitting raw powers of x.
 */
export function legendreBasis(x: number, degree: number): number[] {
  const out = new Array<number>(degree + 1)
  out[0] = 1
  if (degree >= 1) out[1] = x
  for (let k = 1; k < degree; k++) out[k + 1] = ((2 * k + 1) * x * out[k] - k * out[k - 1]) / (k + 1)
  return out
}

export interface PolyModel {
  degree: number
  coef: number[]
  predict: (x: number) => number
}

/** Least-squares polynomial fit on x ∈ [−1, 1]; a tiny ridge keeps under-determined fits solvable. */
export function polyfit(xs: number[], ys: number[], degree: number, lambda = 1e-9): PolyModel {
  const X = xs.map((x) => legendreBasis(x, degree))
  const coef = leastSquares(X, ys, lambda)
  return {
    degree,
    coef,
    predict: (x: number) => {
      const b = legendreBasis(x, degree)
      let s = 0
      for (let i = 0; i <= degree; i++) s += coef[i] * b[i]
      return s
    },
  }
}
