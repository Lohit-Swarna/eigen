export type Vec = number[]
export type Mat = number[][]

export const dot = (a: Vec, b: Vec) => a.reduce((s, ai, i) => s + ai * b[i], 0)
export const add = (a: Vec, b: Vec) => a.map((ai, i) => ai + b[i])
export const sub = (a: Vec, b: Vec) => a.map((ai, i) => ai - b[i])
export const scale = (a: Vec, k: number) => a.map((ai) => ai * k)
export const norm = (a: Vec) => Math.sqrt(dot(a, a))
export const cross3 = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]

/** Columns of a matrix given as an array of row vectors. */
export const column = (X: Mat, j: number): Vec => X.map((row) => row[j])

export function transpose(A: Mat): Mat {
  return A[0].map((_, j) => A.map((row) => row[j]))
}

export function matVec(A: Mat, x: Vec): Vec {
  return A.map((row) => dot(row, x))
}

/**
 * Solve A x = b by Gaussian elimination with partial pivoting.
 * Throws if the matrix is (numerically) singular.
 */
export function solve(A: Mat, b: Vec): Vec {
  const n = A.length
  const M = A.map((row, i) => [...row, b[i]])
  for (let col = 0; col < n; col++) {
    let pivot = col
    for (let r = col + 1; r < n; r++) if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r
    if (Math.abs(M[pivot][col]) < 1e-14) throw new Error('singular matrix')
    ;[M[col], M[pivot]] = [M[pivot], M[col]]
    for (let r = col + 1; r < n; r++) {
      const f = M[r][col] / M[col][col]
      if (f === 0) continue
      for (let c = col; c <= n; c++) M[r][c] -= f * M[col][c]
    }
  }
  const x = new Array<number>(n).fill(0)
  for (let r = n - 1; r >= 0; r--) {
    let s = M[r][n]
    for (let c = r + 1; c < n; c++) s -= M[r][c] * x[c]
    x[r] = s / M[r][r]
  }
  return x
}

/** XᵀX and Xᵀy for a design matrix X (rows are observations). */
export function normalEquations(X: Mat, y: Vec): { XtX: Mat; Xty: Vec } {
  const p = X[0].length
  const XtX: Mat = Array.from({ length: p }, () => new Array<number>(p).fill(0))
  const Xty = new Array<number>(p).fill(0)
  for (let i = 0; i < X.length; i++) {
    const row = X[i]
    for (let a = 0; a < p; a++) {
      Xty[a] += row[a] * y[i]
      for (let b = a; b < p; b++) XtX[a][b] += row[a] * row[b]
    }
  }
  for (let a = 0; a < p; a++) for (let b = 0; b < a; b++) XtX[a][b] = XtX[b][a]
  return { XtX, Xty }
}

/**
 * Least squares (optionally ridge-regularised):
 *   β = argmin ‖y − Xβ‖² + λ‖β‖²  ⇒  (XᵀX + λI) β = Xᵀy
 */
export function leastSquares(X: Mat, y: Vec, lambda = 0): Vec {
  const { XtX, Xty } = normalEquations(X, y)
  for (let i = 0; i < XtX.length; i++) XtX[i][i] += lambda
  return solve(XtX, Xty)
}

/** Orthogonal projection of y onto the column space of X: ŷ, residual r and β. */
export function projectOntoColumns(X: Mat, y: Vec) {
  const beta = leastSquares(X, y)
  const yHat = matVec(X, beta)
  const residual = sub(y, yHat)
  return { beta, yHat, residual }
}
