import { describe, expect, it } from 'vitest'
import { cross3, dot, leastSquares, projectOntoColumns, solve } from './linalg'
import { legendreBasis, polyfit } from './polynomial'
import { errorCurve, runExperiment, trueFunction } from './biasVariance'
import { surfaces, trajectory } from './optimizers'
import { backward, batchGradient, bce, createNetwork, createTrainer, forward, makeDataset, predict, trainStep } from './mlp'
import { attention, randomMatrix, softmax } from './attention'

describe('linear algebra', () => {
  it('solves a linear system', () => {
    const x = solve([[2, 1], [1, 3]], [3, 5])
    expect(x[0]).toBeCloseTo(0.8)
    expect(x[1]).toBeCloseTo(1.4)
  })
  it('projection residual is orthogonal to every column (normal equations)', () => {
    const X = [[1, 0.2], [1, 1.1], [1, 2.3]]
    const y = [0.5, 2.0, 2.2]
    const { residual } = projectOntoColumns(X, y)
    expect(dot(residual, X.map((r) => r[0]))).toBeCloseTo(0, 10)
    expect(dot(residual, X.map((r) => r[1]))).toBeCloseTo(0, 10)
  })
  it('recovers exact coefficients from noiseless data', () => {
    const X = [[1, 0], [1, 1], [1, 2], [1, 3]]
    const y = X.map((r) => 2 + 3 * r[1])
    const b = leastSquares(X, y)
    expect(b[0]).toBeCloseTo(2)
    expect(b[1]).toBeCloseTo(3)
  })
  it('cross product is orthogonal', () => {
    const c = cross3([1, 2, 3], [-1, 0.5, 2])
    expect(dot(c, [1, 2, 3])).toBeCloseTo(0)
  })
})

describe('polynomials', () => {
  it('Legendre recurrence matches closed forms', () => {
    const x = 0.37
    const b = legendreBasis(x, 3)
    expect(b[2]).toBeCloseTo(0.5 * (3 * x * x - 1))
    expect(b[3]).toBeCloseTo(0.5 * (5 * x ** 3 - 3 * x))
  })
  it('fits a cubic exactly', () => {
    const xs = Array.from({ length: 20 }, (_, i) => -1 + i / 10)
    const f = (x: number) => 1 - 2 * x + 0.5 * x ** 3
    const m = polyfit(xs, xs.map(f), 3)
    expect(m.predict(0.3)).toBeCloseTo(f(0.3), 6)
  })
})

describe('bias–variance', () => {
  it('decomposition is internally consistent', () => {
    const e = runExperiment({ degree: 3, n: 25, noise: 0.3, worlds: 30 })
    expect(e.expectedError).toBeCloseTo(e.bias2 + e.variance + 0.09)
    expect(e.truth[0]).toBeCloseTo(trueFunction(-1))
  })
  it('bias falls and variance rises with model complexity', () => {
    const c = errorCurve({ maxDegree: 10, n: 20, noise: 0.3, worlds: 40 })
    expect(c[0].bias2).toBeGreaterThan(c[5].bias2)
    expect(c[10].variance).toBeGreaterThan(c[1].variance)
  })
})

describe('optimisers', () => {
  for (const s of Object.values(surfaces)) {
    it(`analytic gradient of ${s.id} matches finite differences`, () => {
      const pts: [number, number][] = [[0.3, -0.7], [-1.1, 0.4], [0.9, 1.2]]
      for (const [x, y] of pts) {
        const h = 1e-6
        const g = s.grad(x, y)
        expect(g[0]).toBeCloseTo((s.f(x + h, y) - s.f(x - h, y)) / (2 * h), 4)
        expect(g[1]).toBeCloseTo((s.f(x, y + h) - s.f(x, y - h)) / (2 * h), 4)
      }
    })
  }
  it('gradient descent converges on the bowl', () => {
    const p = trajectory(surfaces.bowl, [-2.6, 1.6], { kind: 'sgd', lr: 0.4, beta: 0 }, 400).at(-1)!
    expect(Math.hypot(p[0], p[1])).toBeLessThan(1e-3)
  })
  it('too large a learning rate diverges', () => {
    const path = trajectory(surfaces.bowl, [-2.6, 1.6], { kind: 'sgd', lr: 1.05, beta: 0 }, 400)
    expect(path.length).toBeLessThan(400)
  })
  it('momentum and Adam reach the valley minimum', () => {
    const m = trajectory(surfaces.valley, [-1.6, 2.4], { kind: 'momentum', lr: 0.01, beta: 0.9 }, 3000).at(-1)!
    const a = trajectory(surfaces.valley, [-1.6, 2.4], { kind: 'adam', lr: 0.05, beta: 0 }, 3000).at(-1)!
    expect(Math.hypot(m[0] - 1, m[1] - 1)).toBeLessThan(0.05)
    expect(Math.hypot(a[0] - 1, a[1] - 1)).toBeLessThan(0.05)
  })
})

describe('neural network', () => {
  it('backprop gradients match finite differences', () => {
    const net = createNetwork([2, 4, 3, 1], 5)
    const x = [0.3, -0.8]
    const y = 1
    const g = backward(net, forward(net, x), y)
    const h = 1e-6
    for (const [l, i, j] of [[0, 1, 0], [1, 2, 3], [2, 0, 1]] as const) {
      const w = net.layers[l].W[i][j]
      net.layers[l].W[i][j] = w + h
      const lp = bce(forward(net, x).output, y)
      net.layers[l].W[i][j] = w - h
      const lm = bce(forward(net, x).output, y)
      net.layers[l].W[i][j] = w
      expect(g.dW[l][i][j]).toBeCloseTo((lp - lm) / (2 * h), 5)
    }
  })
  it('predict agrees with forward', () => {
    const net = createNetwork([2, 5, 5, 1], 2)
    expect(predict(net, 0.2, 0.4)).toBeCloseTo(forward(net, [0.2, 0.4]).output, 12)
  })
  it('learns XOR', () => {
    const data = makeDataset('xor', 120, 4, 0.02)
    const tr = createTrainer(createNetwork([2, 8, 8, 1], 3))
    const before = batchGradient(tr.net, data).loss
    for (let i = 0; i < 400; i++) trainStep(tr, data, 0.03)
    const after = batchGradient(tr.net, data)
    expect(after.loss).toBeLessThan(before * 0.5)
    expect(after.accuracy).toBeGreaterThan(0.9)
  })
})

describe('attention', () => {
  it('softmax rows sum to one and causal mask hides the future', () => {
    expect(softmax([1, 2, 3]).reduce((a, b) => a + b)).toBeCloseTo(1)
    const X = randomMatrix(5, 4, 1)
    const r = attention(X, randomMatrix(4, 3, 2), randomMatrix(4, 3, 3), randomMatrix(4, 3, 4), { causal: true })
    for (const row of r.weights) expect(row.reduce((a, b) => a + b)).toBeCloseTo(1)
    expect(r.weights[1][3]).toBe(0)
    expect(r.weights[0][0]).toBeCloseTo(1)
  })
})
