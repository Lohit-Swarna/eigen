import { Line, OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented, Slider } from '../../components/Controls'
import { Stage } from '../../components/Stage'
import { Tex } from '../../components/Tex'
import { CameraRig } from '../../components/three/CameraRig'
import { errorCurve, runExperiment, type Experiment } from '../../lib/math/biasVariance'
import { ErrorChart } from './ErrorChart'

type V3 = [number, number, number]
const SX = 4
const SY = 1.35
const GAP = 0.55
const clampY = (v: number) => Math.max(-2.6, Math.min(2.6, v))
const w = (x: number, y: number, z: number): V3 => [x * SX, clampY(y) * SY, z]

function World({ exp, m, stackZ, collapsed, showPoints, color }: { exp: Experiment; m: number; stackZ: number; collapsed: boolean; showPoints: boolean; color: string }) {
  const g = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (!g.current) return
    const target = collapsed ? 0 : stackZ
    g.current.position.z += (target - g.current.position.z) * (1 - Math.exp(-3 * dt))
  })
  const fit = exp.grid.map((x, i) => w(x, exp.fits[m][i], 0))
  const d = exp.datasets[m]
  return (
    <group ref={g} position={[0, 0, stackZ]}>
      <Line points={fit} color={color} lineWidth={collapsed ? 1.2 : 1.8} transparent opacity={collapsed ? 0.35 : 0.9} />
      {showPoints &&
        d.xs.map((x, i) => (
          <mesh key={i} position={w(x, d.ys[i], 0)}>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={collapsed ? 0.15 : 0.75} />
          </mesh>
        ))}
      {!collapsed && <Line points={[w(-1, -2.6, 0), w(1, -2.6, 0)]} color="#252a4d" lineWidth={1} />}
    </group>
  )
}

function Band({ exp }: { exp: Experiment }) {
  const geo = useMemo(() => {
    const pos: number[] = []
    const n = exp.grid.length
    const sd = exp.grid.map((_, g) => Math.sqrt(exp.fits.reduce((s, f) => s + (f[g] - exp.mean[g]) ** 2, 0) / exp.fits.length))
    for (let i = 0; i < n - 1; i++) {
      const a0 = w(exp.grid[i], exp.mean[i] - sd[i], -0.02)
      const a1 = w(exp.grid[i], exp.mean[i] + sd[i], -0.02)
      const b0 = w(exp.grid[i + 1], exp.mean[i + 1] - sd[i + 1], -0.02)
      const b1 = w(exp.grid[i + 1], exp.mean[i + 1] + sd[i + 1], -0.02)
      pos.push(...a0, ...b0, ...b1, ...a0, ...b1, ...a1)
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    return g
  }, [exp])
  return (
    <mesh geometry={geo}>
      <meshBasicMaterial color="#ffb86b" transparent opacity={0.16} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  )
}

interface Params {
  degree: number
  n: number
  noise: number
  worlds: number
}

const SHOT_PARAMS: Partial<Params>[] = [{ degree: 3 }, { degree: 1 }, { degree: 12 }, { degree: 12 }, {}, {}, {}]

export default function BiasVariance() {
  const [p, setP] = useState<Params>({ degree: 4, n: 15, noise: 0.35, worlds: 30 })
  const [collapseFree, setCollapseFree] = useState(false)

  const steps: Step[] = [
    {
      title: "Nature's hidden curve",
      body: (
        <>
          <p>
            Somewhere there is a true relationship <span style={{ color: '#5eead4' }}>f(x)</span>, but we never see it directly. We only get a handful of noisy measurements:
          </p>
          <Tex block>{'y = f(x) + \\varepsilon, \\qquad \\mathbb E[\\varepsilon] = 0,\\; \\operatorname{Var}(\\varepsilon) = \\sigma^2'}</Tex>
          <p>From those points we fit a model <Tex>{'\\hat f'}</Tex>, here a polynomial. The question that runs through all of machine learning: how well will <Tex>{'\\hat f'}</Tex> predict points it has never seen?</p>
        </>
      ),
    },
    {
      title: 'A rigid model in thirty parallel worlds',
      body: (
        <>
          <p>
            Imagine rerunning the data collection thirty times. Each <strong>world</strong> measures at the same x positions but gets its own random noise, and we fit the same kind of model in each one. Here the model is a straight line (degree 1).
          </p>
          <p>
            The lines barely change from world to world: <strong>low variance</strong>. But they are all wrong in the same way, unable to bend with the curve: <strong>high bias</strong>. This is <strong>underfitting</strong>.
          </p>
        </>
      ),
    },
    {
      title: 'A flexible model in thirty parallel worlds',
      body: (
        <>
          <p>Now give the model freedom: a degree-12 polynomial. Each fit chases its own world's noise, threading through the points with wild swings, especially near the edges where data is thin.</p>
          <p>
            Each curve is a different answer to the same question: <strong>high variance</strong>. On average they might be right, but any single one is untrustworthy. This is <strong>overfitting</strong>.
          </p>
        </>
      ),
    },
    {
      title: 'Collapse the worlds',
      body: (
        <>
          <p>Slide all thirty worlds on top of each other. Two things become visible:</p>
          <ul>
            <li>
              the <strong>average fit</strong> <Tex>{'\\mathbb E[\\hat f(x)]'}</Tex> (white): how far it sits from the truth is the <span style={{ color: '#5ce1ff' }}>bias</span>
            </li>
            <li>
              the <span style={{ color: '#ffb86b' }}>orange band</span>, one standard deviation of the fits around their average: its width is the <span style={{ color: '#ffb86b' }}>variance</span>
            </li>
          </ul>
          <Tex block>{'\\text{Bias}(x) = \\mathbb E[\\hat f(x)] - f(x), \\quad \\text{Var}(x) = \\mathbb E\\big[(\\hat f(x) - \\mathbb E \\hat f(x))^2\\big]'}</Tex>
        </>
      ),
    },
    {
      title: 'Error splits into three pieces',
      body: (
        <>
          <p>For a fresh point at <Tex>{'x'}</Tex>, the expected squared error, averaged over all possible training sets, decomposes exactly:</p>
          <Tex block>{'\\mathbb E\\big[(y - \\hat f(x))^2\\big] = \\text{Bias}(x)^2 + \\text{Var}(x) + \\sigma^2'}</Tex>
          <p>
            The chart plots each piece against model complexity, estimated live from the simulated worlds. <span style={{ color: '#5ce1ff' }}>Bias²</span> falls as the model gets flexible, <span style={{ color: '#ffb86b' }}>variance</span> rises, and the <span style={{ color: '#7c829f' }}>noise floor σ²</span> can never be beaten. Their sum, the <strong>total error</strong>, is U-shaped.
          </p>
          <Try>Drag the degree slider and watch the 3D fan of curves and the marker on the chart move together.</Try>
        </>
      ),
    },
    {
      title: 'More data moves the sweet spot',
      body: (
        <>
          <p>The best complexity (green dot) is not a property of the model alone. It depends on how much data you have and how noisy it is.</p>
          <Try>Raise the sample size. Variance shrinks, so the sweet spot slides toward more complex models.</Try>
          <Try>Raise the noise. The floor rises and simpler models become the safer bet.</Try>
          <p>This is why a model that overfits a small dataset can be exactly right for a large one, and why we use validation data to choose complexity.</p>
        </>
      ),
    },
    {
      title: 'Your turn: the multiverse lab',
      body: (
        <>
          <p>Every control is live. Stack or collapse the worlds, and change the complexity, data size, noise and number of worlds.</p>
          <Try>With only 5 worlds the chart gets bumpy. Why? (The decomposition is itself an estimate from samples.)</Try>
          <Try>Find a setting where a degree-10 polynomial beats a straight line, and one where it loses badly.</Try>
        </>
      ),
    },
  ]

  const stage = (active: number) => {
    const free = active >= 6
    const fixed = active <= 3 ? SHOT_PARAMS[active] : {}
    const q: Params = { ...p, ...fixed }
    const worlds = active === 0 ? 1 : q.worlds
    const collapsed = free ? collapseFree : active >= 3
    return <BVStage key={active === 0 ? 'one' : 'many'} active={active} q={{ ...q, worlds }} collapsed={collapsed} free={free} setP={setP} p={p} collapseFree={collapseFree} setCollapseFree={setCollapseFree} />
  }

  return (
    <ChapterShell
      id="bias-variance"
      steps={steps}
      stage={stage}
      takeaways={[
        'Prediction error has three sources: bias (systematic error), variance (sensitivity to the particular sample) and irreducible noise.',
        'Rigid models underfit: low variance, high bias. Flexible models overfit: low bias, high variance.',
        'Total error is U-shaped in model complexity; the best complexity balances the two.',
        'More data reduces variance and lets you afford more flexible models; more noise favours simpler ones.',
      ]}
      exercises={[
        'Why is the variance largest near the edges of the x range for high-degree polynomials?',
        'If the true function were itself a cubic, what would the bias of a degree-5 fit be?',
        'Explain why k-fold cross-validation is a practical way to find the bottom of the U-curve.',
      ]}
    />
  )
}

function BVStage({
  active,
  q,
  collapsed,
  free,
  p,
  setP,
  collapseFree,
  setCollapseFree,
}: {
  active: number
  q: Params
  collapsed: boolean
  free: boolean
  p: Params
  setP: React.Dispatch<React.SetStateAction<Params>>
  collapseFree: boolean
  setCollapseFree: (b: boolean) => void
}) {
  const exp = useMemo(() => runExperiment({ degree: q.degree, n: q.n, noise: q.noise, worlds: q.worlds, seed: 11 }), [q.degree, q.n, q.noise, q.worlds])
  const maxDeg = Math.min(12, q.n - 1)
  const curve = useMemo(() => errorCurve({ maxDegree: maxDeg, n: q.n, noise: q.noise, worlds: Math.max(q.worlds, 20), seed: 11 }), [q.n, q.noise, q.worlds, maxDeg])
  const showChart = active >= 4
  const truth = exp.grid.map((x, i) => w(x, exp.truth[i], 0.03))
  const depth = (q.worlds - 1) * GAP
  const cam: { pos: V3; target: V3 } =
    active === 0
      ? { pos: [0, 0.6, 12], target: [0, 0, 0] }
      : collapsed
        ? { pos: [1.5, 1.2, 12], target: [0, 0, 0] }
        : { pos: [11, 4.5, 6], target: [0, 0, -depth / 2] }
  return (
    <>
      <Stage label={`Bias and variance: ${q.worlds} simulated training sets, each fitted with a degree ${q.degree} polynomial.`} camera={{ position: [0, 1, 10], fov: 45 }} bloom={0.5}>
        <color attach="background" args={['#06070e']} />
        <OrbitControls makeDefault enableDamping minDistance={3} maxDistance={40} />
        <CameraRig position={cam.pos} target={cam.target} speed={1.8} />
        {Array.from({ length: q.worlds }, (_, m) => (
          <World key={m} exp={exp} m={m} stackZ={-m * GAP} collapsed={collapsed} showPoints={q.worlds === 1 || !collapsed || m === 0} color={collapsed ? '#ffb86b' : `hsl(${200 + (m / q.worlds) * 120}, 90%, 68%)`} />
        ))}
        <Line points={truth} color="#5eead4" lineWidth={3.5} />
        {collapsed && (
          <>
            <Band exp={exp} />
            <Line points={exp.grid.map((x, i) => w(x, exp.mean[i], 0.05))} color="#ffffff" lineWidth={3} />
          </>
        )}
      </Stage>
      <div className="stage-hud" aria-live="polite">
        <div className="readout">
          degree <b>{q.degree}</b> · n <b>{q.n}</b> · σ <b>{q.noise.toFixed(2)}</b> · worlds <b>{q.worlds}</b>
          {active >= 3 && (
            <>
              <br />
              bias² <b style={{ color: '#5ce1ff' }}>{exp.bias2.toFixed(3)}</b> · var <b style={{ color: '#ffb86b' }}>{exp.variance.toFixed(3)}</b> · σ² {exp.noiseVar.toFixed(3)} · total <b>{exp.expectedError.toFixed(3)}</b>
            </>
          )}
        </div>
        {showChart && (
          <div className="readout" style={{ width: 'min(330px, 46%)' }}>
            <ErrorChart curve={curve} noiseVar={q.noise ** 2} degree={q.degree} />
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', fontSize: 11 }}>
              <span style={{ color: '#5ce1ff' }}>bias²</span>
              <span style={{ color: '#ffb86b' }}>variance</span>
              <span style={{ color: '#7c829f' }}>σ²</span>
              <span>total</span>
              <span style={{ color: '#5eead4' }}>● best</span>
            </div>
          </div>
        )}
      </div>
      {active >= 4 && (
        <ControlBar label="Experiment controls">
          <Slider label="Polynomial degree" min={0} max={Math.min(12, p.n - 1)} step={1} value={Math.min(p.degree, p.n - 1)} onChange={(degree) => setP((c) => ({ ...c, degree }))} />
          {active >= 5 && (
            <>
              <Slider label="Sample size n" min={8} max={80} step={1} value={p.n} onChange={(n) => setP((c) => ({ ...c, n, degree: Math.min(c.degree, n - 1) }))} />
              <Slider label="Noise σ" min={0.05} max={1} step={0.05} value={p.noise} onChange={(noise) => setP((c) => ({ ...c, noise }))} format={(v) => v.toFixed(2)} />
            </>
          )}
          {free && (
            <>
              <Slider label="Worlds" min={5} max={60} step={1} value={p.worlds} onChange={(worlds) => setP((c) => ({ ...c, worlds }))} />
              <Segmented label="View" value={collapseFree ? 'collapse' : 'stack'} options={[{ value: 'stack', label: 'Stack' }, { value: 'collapse', label: 'Collapse' }]} onChange={(v) => setCollapseFree(v === 'collapse')} />
            </>
          )}
        </ControlBar>
      )}
    </>
  )
}
