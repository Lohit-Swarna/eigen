import { gaussian, mulberry32 } from './random'

/**
 * A tiny fully connected network, written out by hand so every number the
 * lesson draws is a number the network actually computed.
 *   h¹ = tanh(W¹x + b¹),  h² = tanh(W²h¹ + b²),  ŷ = σ(w³·h² + b³)
 * Loss: binary cross-entropy  L = −[y log ŷ + (1−y) log(1−ŷ)].
 */
export interface Layer {
  W: number[][] // [out][in]
  b: number[]
}

export interface Network {
  sizes: number[]
  layers: Layer[]
}

export interface ForwardTrace {
  /** activations per layer, including the input (a[0] = x) */
  a: number[][]
  /** pre-activations per layer (z[0] unused) */
  z: number[][]
  output: number
}

export const sigmoid = (z: number) => 1 / (1 + Math.exp(-z))

export function createNetwork(sizes: number[], seed = 1): Network {
  const rng = mulberry32(seed)
  const layers: Layer[] = []
  for (let l = 1; l < sizes.length; l++) {
    const fanIn = sizes[l - 1]
    const std = Math.sqrt(1 / fanIn) // Xavier/Glorot-style for tanh
    layers.push({
      W: Array.from({ length: sizes[l] }, () => Array.from({ length: fanIn }, () => gaussian(rng) * std)),
      b: new Array<number>(sizes[l]).fill(0),
    })
  }
  return { sizes, layers }
}

export function forward(net: Network, x: number[]): ForwardTrace {
  const a: number[][] = [x]
  const z: number[][] = [x]
  const L = net.layers.length
  for (let l = 0; l < L; l++) {
    const { W, b } = net.layers[l]
    const prev = a[l]
    const zl = W.map((row, i) => row.reduce((s, w, j) => s + w * prev[j], b[i]))
    const al = l === L - 1 ? zl.map(sigmoid) : zl.map(Math.tanh)
    z.push(zl)
    a.push(al)
  }
  return { a, z, output: a[L][0] }
}

/** Fast scalar prediction without keeping the trace (used for the decision surface). */
export function predict(net: Network, x0: number, x1: number): number {
  let prev: number[] = [x0, x1]
  const L = net.layers.length
  for (let l = 0; l < L; l++) {
    const { W, b } = net.layers[l]
    const next = new Array<number>(W.length)
    for (let i = 0; i < W.length; i++) {
      let s = b[i]
      const row = W[i]
      for (let j = 0; j < row.length; j++) s += row[j] * prev[j]
      next[i] = l === L - 1 ? sigmoid(s) : Math.tanh(s)
    }
    prev = next
  }
  return prev[0]
}

export const bce = (yHat: number, y: number) => {
  const p = Math.min(Math.max(yHat, 1e-12), 1 - 1e-12)
  return -(y * Math.log(p) + (1 - y) * Math.log(1 - p))
}

export interface Gradients {
  dW: number[][][]
  db: number[][]
  /** ∂L/∂z for every layer: the "error signal" backprop sends backwards */
  delta: number[][]
}

/**
 * Backpropagation for one example. With sigmoid + BCE the output error is
 * simply δᴸ = ŷ − y. Then for each hidden layer, moving backwards:
 *   δˡ = (Wˡ⁺¹)ᵀ δˡ⁺¹ ⊙ (1 − (aˡ)²)       (tanh′(z) = 1 − tanh²(z))
 *   ∂L/∂Wˡ = δˡ (aˡ⁻¹)ᵀ,   ∂L/∂bˡ = δˡ
 */
export function backward(net: Network, trace: ForwardTrace, y: number): Gradients {
  const L = net.layers.length
  const delta: number[][] = new Array(L)
  delta[L - 1] = [trace.output - y]
  for (let l = L - 2; l >= 0; l--) {
    const next = net.layers[l + 1]
    const al = trace.a[l + 1]
    delta[l] = al.map((ai, i) => {
      let s = 0
      for (let k = 0; k < next.W.length; k++) s += next.W[k][i] * delta[l + 1][k]
      return s * (1 - ai * ai)
    })
  }
  const dW = net.layers.map((layer, l) => layer.W.map((row, i) => row.map((_, j) => delta[l][i] * trace.a[l][j])))
  const db = delta.map((d) => [...d])
  return { dW, db, delta }
}

export interface Sample {
  x: [number, number]
  y: 0 | 1
}

export interface TrainerState {
  net: Network
  mW: number[][][]
  vW: number[][][]
  mb: number[][]
  vb: number[][]
  t: number
}

export function createTrainer(net: Network): TrainerState {
  const zW = () => net.layers.map((l) => l.W.map((r) => r.map(() => 0)))
  const zb = () => net.layers.map((l) => l.b.map(() => 0))
  return { net, mW: zW(), vW: zW(), mb: zb(), vb: zb(), t: 0 }
}

/** Full-batch gradient, averaged over the data. Returns mean loss and accuracy. */
export function batchGradient(net: Network, data: Sample[]) {
  const sumW = net.layers.map((l) => l.W.map((r) => r.map(() => 0)))
  const sumB = net.layers.map((l) => l.b.map(() => 0))
  let loss = 0
  let correct = 0
  for (const s of data) {
    const tr = forward(net, s.x)
    loss += bce(tr.output, s.y)
    if ((tr.output > 0.5 ? 1 : 0) === s.y) correct++
    const g = backward(net, tr, s.y)
    for (let l = 0; l < sumW.length; l++)
      for (let i = 0; i < sumW[l].length; i++) {
        sumB[l][i] += g.db[l][i]
        for (let j = 0; j < sumW[l][i].length; j++) sumW[l][i][j] += g.dW[l][i][j]
      }
  }
  const n = data.length
  return {
    dW: sumW.map((L) => L.map((r) => r.map((v) => v / n))),
    db: sumB.map((L) => L.map((v) => v / n)),
    loss: loss / n,
    accuracy: correct / n,
  }
}

/** One Adam step on the full batch (in place). */
export function trainStep(tr: TrainerState, data: Sample[], lr = 0.03) {
  const { dW, db, loss, accuracy } = batchGradient(tr.net, data)
  const b1 = 0.9
  const b2 = 0.999
  const eps = 1e-8
  tr.t++
  const c1 = 1 - b1 ** tr.t
  const c2 = 1 - b2 ** tr.t
  tr.net.layers.forEach((layer, l) => {
    layer.W.forEach((row, i) =>
      row.forEach((_, j) => {
        const g = dW[l][i][j]
        tr.mW[l][i][j] = b1 * tr.mW[l][i][j] + (1 - b1) * g
        tr.vW[l][i][j] = b2 * tr.vW[l][i][j] + (1 - b2) * g * g
        row[j] -= (lr * (tr.mW[l][i][j] / c1)) / (Math.sqrt(tr.vW[l][i][j] / c2) + eps)
      }),
    )
    layer.b.forEach((_, i) => {
      const g = db[l][i]
      tr.mb[l][i] = b1 * tr.mb[l][i] + (1 - b1) * g
      tr.vb[l][i] = b2 * tr.vb[l][i] + (1 - b2) * g * g
      layer.b[i] -= (lr * (tr.mb[l][i] / c1)) / (Math.sqrt(tr.vb[l][i] / c2) + eps)
    })
  })
  return { loss, accuracy }
}

export type DatasetId = 'moons' | 'circles' | 'xor' | 'spiral'

export function makeDataset(kind: DatasetId, n = 160, seed = 3, noise = 0.08): Sample[] {
  const rng = mulberry32(seed)
  const out: Sample[] = []
  for (let i = 0; i < n; i++) {
    const y = (i % 2) as 0 | 1
    let x0 = 0
    let x1 = 0
    if (kind === 'moons') {
      const t = Math.PI * rng()
      if (y === 0) {
        x0 = Math.cos(t) - 0.5
        x1 = Math.sin(t) - 0.25
      } else {
        x0 = 1 - Math.cos(t) - 0.5
        x1 = 0.25 - Math.sin(t)
      }
      x0 *= 0.9
      x1 *= 0.9
    } else if (kind === 'circles') {
      const t = 2 * Math.PI * rng()
      const r = y === 0 ? 0.45 : 1.05
      x0 = r * Math.cos(t)
      x1 = r * Math.sin(t)
    } else if (kind === 'xor') {
      x0 = rng() * 2.4 - 1.2
      x1 = rng() * 2.4 - 1.2
      const label = (x0 > 0) !== (x1 > 0) ? 1 : 0
      out.push({ x: [x0 + noise * gaussian(rng), x1 + noise * gaussian(rng)], y: label })
      continue
    } else {
      const r = (i / n) * 1.15 + 0.1
      const t = 1.75 * (i / n) * 2 * Math.PI + (y === 0 ? 0 : Math.PI)
      x0 = r * Math.cos(t)
      x1 = r * Math.sin(t)
    }
    out.push({ x: [x0 + noise * gaussian(rng), x1 + noise * gaussian(rng)], y })
  }
  return out
}
