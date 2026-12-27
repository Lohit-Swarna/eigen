import { Html, Line, OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented, Slider } from '../../components/Controls'
import { Stage } from '../../components/Stage'
import { Tex } from '../../components/Tex'
import { CameraRig } from '../../components/three/CameraRig'
import {
  backward,
  batchGradient,
  createNetwork,
  createTrainer,
  forward,
  makeDataset,
  predict,
  trainStep,
  type DatasetId,
  type Network,
  type Sample,
  type TrainerState,
} from '../../lib/math/mlp'
import { useQuality } from '../../lib/quality'

type V3 = [number, number, number]
const R = 1.6 // input range [-R, R]
const SURF = 2.0 // world units per input unit
const SURF_Y = -1.6
const SURF_Z = 0.6
const HSCALE = 1.2

const ROSE = new THREE.Color('#ff6b9a')
const CYAN = new THREE.Color('#5ce1ff')
const MID = new THREE.Color('#141833')

function colorFor(p: number, out = new THREE.Color()) {
  if (p < 0.5) out.copy(ROSE).lerp(MID, p / 0.5)
  else out.copy(MID).lerp(CYAN, (p - 0.5) / 0.5)
  return out
}

const surfPos = (x0: number, x1: number, p: number): V3 => [x0 * SURF, SURF_Y + (p - 0.5) * 2 * HSCALE, SURF_Z - x1 * SURF]

type SurfaceMode = { kind: 'output' } | { kind: 'neuron'; layer: number; index: number }

/** Value shown on the surface at an input point, as a number in [0, 1]. */
function surfaceValue(net: Network, mode: SurfaceMode, x0: number, x1: number) {
  if (mode.kind === 'output') return predict(net, x0, x1)
  const tr = forward(net, [x0, x1])
  return (tr.a[mode.layer + 1][mode.index] + 1) / 2
}

function DecisionSurface({ netRef, mode, version, segments, onPick }: { netRef: React.RefObject<TrainerState>; mode: SurfaceMode; version: number; segments: number; onPick?: (x0: number, x1: number) => void }) {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(2 * R * SURF, 2 * R * SURF, segments, segments)
    g.rotateX(-Math.PI / 2)
    g.translate(0, 0, SURF_Z)
    g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 3), 3))
    return g
  }, [segments])
  useEffect(() => {
    const net = netRef.current!.net
    const pos = geo.attributes.position as THREE.BufferAttribute
    const col = geo.attributes.color as THREE.BufferAttribute
    const c = new THREE.Color()
    for (let i = 0; i < pos.count; i++) {
      const x0 = pos.getX(i) / SURF
      const x1 = (SURF_Z - pos.getZ(i)) / SURF
      const p = surfaceValue(net, mode, x0, x1)
      pos.setY(i, SURF_Y + (p - 0.5) * 2 * HSCALE)
      colorFor(p, c)
      col.setXYZ(i, c.r, c.g, c.b)
    }
    pos.needsUpdate = true
    col.needsUpdate = true
    geo.computeVertexNormals()
  }, [geo, mode, version, netRef])
  return (
    <mesh
      geometry={geo}
      onClick={(e) => {
        if (!onPick) return
        e.stopPropagation()
        onPick(e.point.x / SURF, (SURF_Z - e.point.z) / SURF)
      }}
    >
      <meshBasicMaterial vertexColors side={THREE.DoubleSide} transparent opacity={0.92} />
    </mesh>
  )
}

function DataPoints({ data, net, version }: { data: Sample[]; net: Network; version: number }) {
  void version
  return (
    <group>
      {data.map((s, i) => {
        const p = predict(net, s.x[0], s.x[1])
        const wrong = (p > 0.5 ? 1 : 0) !== s.y
        const pos = surfPos(s.x[0], s.x[1], s.y === 1 ? 1.08 : -0.08)
        return (
          <mesh key={i} position={pos}>
            <sphereGeometry args={[wrong ? 0.075 : 0.055, 10, 10]} />
            <meshBasicMaterial color={wrong ? '#ffffff' : s.y === 1 ? '#9df0ff' : '#ffb3c9'} toneMapped={false} />
          </mesh>
        )
      })}
    </group>
  )
}

const nodePos = (sizes: number[], l: number, i: number): V3 => [-2.7 + l * 1.8, 3.7 + (i - (sizes[l] - 1) / 2) * 0.62, -2.2]

function NetworkGraph({
  net,
  version,
  probe,
  probeLabel,
  showDelta,
  pulse,
  highlight,
}: {
  net: Network
  version: number
  probe: [number, number]
  probeLabel: 0 | 1
  showDelta: boolean
  pulse: 'forward' | 'backward' | null
  highlight: { layer: number; index: number } | null
}) {
  void version
  const sizes = net.sizes
  const trace = forward(net, probe)
  const grads = backward(net, trace, probeLabel)
  const edges = useMemo(() => {
    const out: { l: number; i: number; j: number; a: V3; b: V3 }[] = []
    for (let l = 0; l < sizes.length - 1; l++)
      for (let j = 0; j < sizes[l + 1]; j++) for (let i = 0; i < sizes[l]; i++) out.push({ l, i, j, a: nodePos(sizes, l, i), b: nodePos(sizes, l + 1, j) })
    return out
  }, [sizes])

  const inst = useRef<THREE.InstancedMesh>(null)
  const tmp = useMemo(() => new THREE.Object3D(), [])
  useFrame(({ clock }) => {
    if (!inst.current) return
    const L = sizes.length - 1
    const tau = (clock.elapsedTime * 1.1) % (L + 0.6)
    edges.forEach((e, k) => {
      let t = -1
      if (pulse === 'forward') t = tau - e.l
      else if (pulse === 'backward') t = tau - (L - 1 - e.l)
      if (t < 0 || t > 1) tmp.scale.setScalar(0)
      else {
        const f = pulse === 'backward' ? 1 - t : t
        tmp.position.set(e.a[0] + (e.b[0] - e.a[0]) * f, e.a[1] + (e.b[1] - e.a[1]) * f, e.a[2])
        tmp.scale.setScalar(0.06 + Math.min(Math.abs(net.layers[e.l].W[e.j][e.i]), 2) * 0.05)
      }
      tmp.updateMatrix()
      inst.current!.setMatrixAt(k, tmp.matrix)
    })
    inst.current.instanceMatrix.needsUpdate = true
  })

  const labels = ['input x', 'hidden 1', 'hidden 2', 'output ŷ']
  return (
    <group>
      {edges.map((e, k) => {
        const wgt = net.layers[e.l].W[e.j][e.i]
        const lit = !highlight || (highlight.layer === e.l && highlight.index === e.j)
        return <Line key={k} points={[e.a, e.b]} color={wgt > 0 ? '#5ce1ff' : '#ff6b9a'} lineWidth={0.6 + Math.min(Math.abs(wgt), 2.5) * 1.3} transparent opacity={lit ? 0.25 + Math.min(Math.abs(wgt), 2) * 0.3 : 0.05} />
      })}
      {pulse && (
        <instancedMesh ref={inst} args={[undefined, undefined, edges.length]}>
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color={pulse === 'forward' ? new THREE.Color('#ffffff').multiplyScalar(2) : new THREE.Color('#ffb86b').multiplyScalar(2)} toneMapped={false} />
        </instancedMesh>
      )}
      {sizes.map((n, l) =>
        Array.from({ length: n }, (_, i) => {
          let v: number
          if (showDelta && l > 0) v = Math.tanh(grads.delta[l - 1][i] * 4)
          else if (l === sizes.length - 1) v = trace.output * 2 - 1
          else v = Math.max(-1, Math.min(1, trace.a[l][i]))
          const c = v >= 0 ? new THREE.Color('#141833').lerp(showDelta ? new THREE.Color('#ffb86b') : CYAN, v) : new THREE.Color('#141833').lerp(ROSE, -v)
          const isHi = highlight && highlight.layer + 1 === l && highlight.index === i
          return (
            <mesh key={`${l}-${i}`} position={nodePos(sizes, l, i)}>
              <sphereGeometry args={[isHi ? 0.24 : 0.17, 22, 22]} />
              <meshBasicMaterial color={c.multiplyScalar(isHi ? 2.2 : 1.5)} toneMapped={false} />
            </mesh>
          )
        }),
      )}
      {sizes.map((n, l) => (
        <Html key={l} position={[nodePos(sizes, l, 0)[0], 3.7 - ((n - 1) / 2) * 0.62 - 0.4, -2.2]} center style={{ pointerEvents: 'none' }} zIndexRange={[5, 0]}>
          <div style={{ color: '#7c829f', fontSize: 12, whiteSpace: 'nowrap', fontFamily: 'var(--font-mono)' }}>{labels[l] ?? ''}</div>
        </Html>
      ))}
    </group>
  )
}

function Sparkline({ values }: { values: number[] }) {
  if (values.length < 2) return null
  const max = Math.max(...values)
  const W = 160
  const H = 36
  const d = values.map((v, i) => `${i ? 'L' : 'M'}${((i / (values.length - 1)) * W).toFixed(1)},${(H - (v / max) * H).toFixed(1)}`).join('')
  return (
    <svg width={W} height={H} aria-hidden="true" style={{ display: 'block', marginTop: 4 }}>
      <path d={d} fill="none" stroke="#c084fc" strokeWidth={1.6} />
    </svg>
  )
}

interface Lab {
  dataset: DatasetId
  width: number
  lr: number
  seed: number
}

const SHOTS: { cam: V3; target: V3 }[] = [
  { cam: [-1.5, 2.4, 11.5], target: [0, 0.8, 0] },
  { cam: [1.5, 2.4, 11.5], target: [0, 0.8, 0] },
  { cam: [0, 4.2, 5.6], target: [0, 3.6, -2.2] },
  { cam: [0, 4.6, 7.4], target: [0, -1.6, 0.6] },
  { cam: [1.2, 4.2, 5.6], target: [0, 3.6, -2.2] },
  { cam: [0, 3.2, 12], target: [0, 0.9, 0] },
  { cam: [0, 3.2, 12.5], target: [0, 0.9, 0] },
]

export default function NeuralNetwork() {
  const lite = useQuality((s) => s.mode === 'lite')
  const [lab, setLab] = useState<Lab>({ dataset: 'moons', width: 6, lr: 0.03, seed: 2 })
  const [probe, setProbe] = useState<[number, number]>([0.5, 0.4])
  const [running, setRunning] = useState(true)

  const steps: Step[] = [
    {
      title: 'A neuron is a soft decision',
      body: (
        <>
          <p>A single artificial neuron takes its inputs, weighs them, adds a bias, and squashes the result:</p>
          <Tex block>{'a = \\tanh(w_1 x_1 + w_2 x_2 + b)'}</Tex>
          <p>
            Over the 2D input plane, that is a <strong>ridge</strong>: a smooth step from −1 to +1 along the direction of <Tex>{'w'}</Tex>. The surface on the right is the output of the <span style={{ color: 'var(--cyan)' }}>highlighted neuron</span> for every possible input. Its edge is a straight line: one neuron alone can only make a linear cut.
          </p>
        </>
      ),
    },
    {
      title: 'Layers combine cuts into shapes',
      body: (
        <>
          <p>
            A neuron in the <strong>second</strong> hidden layer doesn't see the raw inputs. It sees the outputs of the first layer, so its surface is a weighted blend of several ridges, bent through another <Tex>{'\\tanh'}</Tex>.
          </p>
          <p>Blending ridges can make bumps, corners and curved boundaries. Stack enough of these and a network can approximate almost any shape: this is the intuition behind the universal approximation theorem.</p>
        </>
      ),
    },
    {
      title: 'The forward pass',
      body: (
        <>
          <p>To make a prediction, signals flow left to right, one layer at a time:</p>
          <Tex block>{'\\begin{aligned} h^{(1)} &= \\tanh(W^{(1)}x + b^{(1)}) \\\\ h^{(2)} &= \\tanh(W^{(2)}h^{(1)} + b^{(2)}) \\\\ \\hat y &= \\sigma(w^{(3)}\\cdot h^{(2)} + b^{(3)}) \\end{aligned}'}</Tex>
          <p>
            Node colours show the activations for one <strong>probe input</strong> (the glowing point on the surface). Edge colour is the sign of the weight (<span style={{ color: 'var(--cyan)' }}>positive</span>, <span style={{ color: 'var(--rose)' }}>negative</span>), and thickness is its size. The final sigmoid <Tex>{'\\sigma'}</Tex> turns the last number into a probability.
          </p>
        </>
      ),
    },
    {
      title: 'Measuring wrongness',
      body: (
        <>
          <p>
            Here is the data: two interleaved crescents, <span style={{ color: '#9df0ff' }}>class 1</span> and <span style={{ color: '#ffb3c9' }}>class 0</span>. White points are misclassified. Before training, the network is just guessing.
          </p>
          <p>We score it with the <strong>binary cross-entropy</strong>, which punishes confident mistakes hardest:</p>
          <Tex block>{'L = -\\frac1N\\sum_{i}\\big[y_i \\log \\hat y_i + (1-y_i)\\log(1-\\hat y_i)\\big]'}</Tex>
        </>
      ),
    },
    {
      title: 'Backpropagation: blame flows backwards',
      body: (
        <>
          <p>
            To improve, every weight needs its gradient <Tex>{'\\partial L / \\partial W'}</Tex>. Backprop computes them all in one backward sweep using the chain rule. It starts with the output error and passes an <strong>error signal</strong> <Tex>{'\\delta'}</Tex> back through each layer:
          </p>
          <Tex block>{'\\delta^{(3)} = \\hat y - y, \\qquad \\delta^{(l)} = \\big(W^{(l+1)\\top}\\delta^{(l+1)}\\big)\\odot\\big(1 - (h^{(l)})^2\\big)'}</Tex>
          <Tex block>{'\\frac{\\partial L}{\\partial W^{(l)}} = \\delta^{(l)}\\, h^{(l-1)\\top}'}</Tex>
          <p>The orange pulses carry the blame backwards. The glowing probe is now a training point the network gets wrong, and node colours show each neuron's <Tex>{'\\delta'}</Tex> for it. A weight's gradient is "how wrong was the neuron it feeds" times "how active was the neuron it comes from".</p>
        </>
      ),
    },
    {
      title: 'Training: watch the surface bend',
      body: (
        <>
          <p>Now repeat: forward pass, loss, backward pass, small step downhill (using Adam, from the gradient descent chapter). Every frame is one real update of all {2 * lab.width + lab.width * lab.width + lab.width + 2 * lab.width + 1} parameters.</p>
          <p>Watch the probability surface fold itself around the crescents, the weights thicken and change colour, and the loss curve fall.</p>
          <Try>Scroll back up to see the single-neuron ridges again: they are what the network learned to combine.</Try>
        </>
      ),
    },
    {
      title: 'Your turn: the network lab',
      body: (
        <>
          <p>Choose a dataset and a hidden-layer width, then train. Click the surface to move the probe input and see how each neuron responds to it.</p>
          <Try>Can a network with 2 neurons per layer separate the circles? What about the spiral?</Try>
          <Try>Push the learning rate up until training becomes unstable.</Try>
          <Try>Reset with a new seed: does the network always find the same boundary?</Try>
        </>
      ),
    },
  ]

  const sizes = useMemo(() => [2, lab.width, lab.width, 1], [lab.width])
  const data = useMemo(() => makeDataset(lab.dataset, lite ? 120 : 180, 3), [lab.dataset, lite])
  const trainer = useRef<TrainerState>(createTrainer(createNetwork(sizes, lab.seed)))
  const [version, setVersion] = useState(0)
  const [history, setHistory] = useState<number[]>([])

  useEffect(() => {
    trainer.current = createTrainer(createNetwork(sizes, lab.seed))
    setHistory([])
    setVersion((v) => v + 1)
  }, [sizes, lab.seed, lab.dataset])

  const stage = (active: number) => (
    <NNStage
      active={active}
      lite={lite}
      trainer={trainer}
      data={data}
      version={version}
      setVersion={setVersion}
      history={history}
      setHistory={setHistory}
      probe={probe}
      setProbe={setProbe}
      lab={lab}
      setLab={setLab}
      running={running}
      setRunning={setRunning}
    />
  )

  return (
    <ChapterShell
      id="neural-network"
      steps={steps}
      stage={stage}
      takeaways={[
        'A neuron computes a weighted sum plus bias and applies a non-linearity: over the input space it is a soft linear cut.',
        'Layers combine and re-bend these cuts, so deeper networks can carve curved, intricate decision boundaries.',
        'The forward pass turns inputs into a prediction; the loss scores it; backprop sends error signals backwards to get every gradient in one sweep.',
        'Training is gradient descent on all the weights at once: the decision surface bends to fit the data.',
      ]}
      exercises={[
        'Write out ∂L/∂b for the output neuron. Why is it simply ŷ − y with a sigmoid output and cross-entropy loss?',
        'Why would the network fail to learn anything if every weight started at exactly zero?',
        'Replace tanh with ReLU in your head: what would a single neuron’s surface look like?',
      ]}
    />
  )
}

function NNStage(props: {
  active: number
  lite: boolean
  trainer: React.RefObject<TrainerState>
  data: Sample[]
  version: number
  setVersion: React.Dispatch<React.SetStateAction<number>>
  history: number[]
  setHistory: React.Dispatch<React.SetStateAction<number[]>>
  probe: [number, number]
  setProbe: (p: [number, number]) => void
  lab: Lab
  setLab: React.Dispatch<React.SetStateAction<Lab>>
  running: boolean
  setRunning: (b: boolean) => void
}) {
  const { active, trainer, data, version, setVersion, history, setHistory, probe, setProbe, lab, setLab, running, setRunning, lite } = props
  const free = active >= 6
  const training = (active === 5 || (free && running)) && true
  const mode: SurfaceMode = active === 0 ? { kind: 'neuron', layer: 0, index: 1 } : active === 1 ? { kind: 'neuron', layer: 1, index: 2 } : { kind: 'output' }
  const highlight = mode.kind === 'neuron' ? { layer: mode.layer, index: mode.index } : null
  const shot = SHOTS[Math.min(active, SHOTS.length - 1)]
  const net = trainer.current!.net
  const stats = useMemo(() => batchGradient(net, data), [net, data, version]) // eslint-disable-line react-hooks/exhaustive-deps
  // In the backprop scene the probe is a real training point (the first one the network gets wrong), with its true label.
  const bpSample = data.find((s) => (predict(net, s.x[0], s.x[1]) > 0.5 ? 1 : 0) !== s.y) ?? data[0]
  const shownProbe: [number, number] = active === 4 ? [bpSample.x[0], bpSample.x[1]] : probe

  return (
    <>
      <Stage label="A neural network drawn as layers of nodes and weighted edges, next to the 3D probability surface it computes over a 2D input plane." camera={{ position: [-1, 6, 10.5], fov: 45 }} bloom={0.7}>
        <color attach="background" args={['#06070e']} />
        <OrbitControls makeDefault enableDamping minDistance={3} maxDistance={26} />
        <CameraRig position={shot.cam} target={shot.target} />
        <Trainer trainer={trainer} data={data} training={training} setVersion={setVersion} setHistory={setHistory} lr={lab.lr} />
        <NetworkGraph net={net} version={version} probe={shownProbe} probeLabel={active === 4 ? bpSample.y : 1} showDelta={active === 4} pulse={active === 2 || active === 5 ? 'forward' : active === 4 ? 'backward' : null} highlight={highlight} />
        <DecisionSurface netRef={trainer} mode={mode} version={version} segments={lite ? 48 : 84} onPick={free ? (a, b) => setProbe([a, b]) : undefined} />
        {active >= 3 && <DataPoints data={data} net={net} version={version} />}
        <mesh position={surfPos(shownProbe[0], shownProbe[1], mode.kind === 'output' ? predict(net, shownProbe[0], shownProbe[1]) : (forward(net, shownProbe).a[mode.layer + 1][mode.index] + 1) / 2)}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <meshBasicMaterial color={new THREE.Color('#ffffff').multiplyScalar(2.5)} toneMapped={false} />
        </mesh>
      </Stage>
      <div className="stage-hud" aria-live="polite">
        <div className="readout">
          {active <= 2 ? (
            <>
              probe x = (<b>{probe[0].toFixed(2)}</b>, <b>{probe[1].toFixed(2)}</b>) → ŷ = <b>{predict(net, probe[0], probe[1]).toFixed(3)}</b>
            </>
          ) : (
            <>
              loss <b>{stats.loss.toFixed(3)}</b> · accuracy <b>{(stats.accuracy * 100).toFixed(1)}%</b> · step <b>{trainer.current!.t}</b>
              {active >= 5 && <Sparkline values={history} />}
            </>
          )}
        </div>
      </div>
      {free && (
        <ControlBar label="Network lab controls">
          <Segmented
            label="Dataset"
            value={lab.dataset}
            options={[
              { value: 'moons', label: 'Moons' },
              { value: 'circles', label: 'Circles' },
              { value: 'xor', label: 'XOR' },
              { value: 'spiral', label: 'Spiral' },
            ]}
            onChange={(dataset) => setLab((l) => ({ ...l, dataset }))}
          />
          <Slider label="Neurons per layer" min={2} max={8} step={1} value={lab.width} onChange={(width) => setLab((l) => ({ ...l, width }))} />
          <Slider label="Learning rate" min={0.002} max={0.3} step={0.002} value={lab.lr} onChange={(lr) => setLab((l) => ({ ...l, lr }))} format={(v) => v.toFixed(3)} />
          <button className="btn small" onClick={() => setRunning(!running)}>
            {running ? 'Pause' : 'Train'}
          </button>
          <button className="btn small" onClick={() => setLab((l) => ({ ...l, seed: l.seed + 1 }))}>
            Reset
          </button>
        </ControlBar>
      )}
    </>
  )
}

/** Runs training steps inside the render loop and publishes a new version a few times a second. */
function Trainer({
  trainer,
  data,
  training,
  setVersion,
  setHistory,
  lr,
}: {
  trainer: React.RefObject<TrainerState>
  data: Sample[]
  training: boolean
  setVersion: React.Dispatch<React.SetStateAction<number>>
  setHistory: React.Dispatch<React.SetStateAction<number[]>>
  lr: number
}) {
  const frame = useRef(0)
  useFrame(() => {
    if (!training || !trainer.current) return
    if (trainer.current.t > 4000) return
    let loss = 0
    for (let k = 0; k < 2; k++) loss = trainStep(trainer.current, data, lr).loss
    frame.current++
    if (frame.current % 4 === 0) {
      setVersion((v) => v + 1)
      setHistory((h) => (h.length > 240 ? [...h.slice(1), loss] : [...h, loss]))
    }
  })
  return null
}
