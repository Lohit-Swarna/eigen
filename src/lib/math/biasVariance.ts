import { polyfit } from './polynomial'
import { gaussian, mulberry32 } from './random'

/** The "true" function nature uses to generate data in the lesson. */
export const trueFunction = (x: number) => Math.sin(2.6 * x) + 0.4 * x

export interface Dataset {
  xs: number[]
  ys: number[]
}

/**
 * One "world": the same evenly spaced x positions (a fixed design, as in the
 * textbook decomposition), with fresh random noise on every y.
 */
export function sampleDataset(n: number, noise: number, rng: () => number): Dataset {
  const xs: number[] = []
  const ys: number[] = []
  for (let i = 0; i < n; i++) {
    const x = n === 1 ? 0 : -1 + (2 * i) / (n - 1)
    xs.push(x)
    ys.push(trueFunction(x) + noise * gaussian(rng))
  }
  return { xs, ys }
}

export interface Experiment {
  grid: number[]
  truth: number[]
  datasets: Dataset[]
  /** fits[m][g]: prediction of the model trained on dataset m at grid point g */
  fits: number[][]
  mean: number[]
  bias2: number
  variance: number
  noiseVar: number
  /** expected squared error on a fresh point: bias² + variance + σ² */
  expectedError: number
}

/**
 * Monte Carlo estimate of the bias–variance decomposition for a polynomial of a
 * given degree, averaging over many independently drawn training sets.
 * At each x:  E[(y − f̂(x))²] = (E f̂(x) − f(x))² + Var f̂(x) + σ².
 * We average the pointwise terms over a uniform grid on [−1, 1].
 */
export function runExperiment(opts: {
  degree: number
  n: number
  noise: number
  worlds: number
  seed?: number
  gridSize?: number
}): Experiment {
  const { degree, n, noise, worlds, seed = 7, gridSize = 120 } = opts
  const rng = mulberry32(seed)
  const grid = Array.from({ length: gridSize }, (_, i) => -1 + (2 * i) / (gridSize - 1))
  const truth = grid.map(trueFunction)
  const datasets: Dataset[] = []
  const fits: number[][] = []
  for (let m = 0; m < worlds; m++) {
    const d = sampleDataset(n, noise, rng)
    datasets.push(d)
    const model = polyfit(d.xs, d.ys, degree)
    fits.push(grid.map(model.predict))
  }
  const mean = grid.map((_, g) => fits.reduce((s, f) => s + f[g], 0) / worlds)
  let bias2 = 0
  let variance = 0
  for (let g = 0; g < grid.length; g++) {
    bias2 += (mean[g] - truth[g]) ** 2
    let v = 0
    for (let m = 0; m < worlds; m++) v += (fits[m][g] - mean[g]) ** 2
    variance += v / worlds
  }
  bias2 /= grid.length
  variance /= grid.length
  const noiseVar = noise * noise
  return { grid, truth, datasets, fits, mean, bias2, variance, noiseVar, expectedError: bias2 + variance + noiseVar }
}

/** The U-shaped curve: decomposition for every degree in [0, maxDegree]. */
export function errorCurve(opts: { maxDegree: number; n: number; noise: number; worlds: number; seed?: number }) {
  const out: { degree: number; bias2: number; variance: number; total: number }[] = []
  for (let d = 0; d <= opts.maxDegree; d++) {
    const e = runExperiment({ degree: d, n: opts.n, noise: opts.noise, worlds: opts.worlds, seed: opts.seed, gridSize: 60 })
    out.push({ degree: d, bias2: e.bias2, variance: e.variance, total: e.expectedError })
  }
  return out
}
