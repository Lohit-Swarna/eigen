import { Line, OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented, Slider } from '../../components/Controls'
import { Stage } from '../../components/Stage'
import { Tex } from '../../components/Tex'
import { CameraRig } from '../../components/three/CameraRig'
import { Arrow } from '../../components/three/Primitives'
import { surfaces, trajectory, type OptimizerConfig, type Surface, type V2 } from '../../lib/math/optimizers'
import { mulberry32 } from '../../lib/math/random'
import { useQuality } from '../../lib/quality'
import { LossSurface, makeMapper } from './LossSurface'

interface Ball {
  start: V2
  cfg: OptimizerConfig
  color: string
  label: string
  steps?: number
}

interface Shot {
  surface: Surface['id']
  balls: Ball[]
  camera: [number, number, number]
  target?: [number, number, number]
  gradient?: boolean
  speed?: number
}

const sgd = (lr: number, noise = 0): OptimizerConfig => ({ kind: 'sgd', lr, beta: 0, noise })
const BASIN = ['#5ce1ff', '#ffb86b', '#ff6b9a']

function wellsRing(): Ball[] {
  const s = surfaces.wells
  return Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2
    const start: V2 = [Math.cos(a) * 2.2, Math.sin(a) * 2.2]
    const end = trajectory(s, start, sgd(0.08), 600).at(-1)!
    let best = 0
    s.minima.forEach((m, k) => {
      if (Math.hypot(m[0] - end[0], m[1] - end[1]) < Math.hypot(s.minima[best][0] - end[0], s.minima[best][1] - end[1])) best = k
    })
    return { start, cfg: sgd(0.08), color: BASIN[best], label: '', steps: 600 }
  })
}

const SHOTS: Shot[] = [
  { surface: 'bowl', balls: [], camera: [8, 7, 9] },
  { surface: 'bowl', balls: [{ start: surfaces.bowl.start, cfg: sgd(0.4), color: '#ffffff', label: 'you are here', steps: 0 }], camera: [3, 6.5, 7.5], target: [-2, 1, -1], gradient: true },
  { surface: 'bowl', balls: [{ start: surfaces.bowl.start, cfg: sgd(0.4), color: '#5ce1ff', label: 'η = 0.4' }], camera: [7, 6, 8], speed: 8 },
  {
    surface: 'bowl',
    balls: [
      { start: surfaces.bowl.start, cfg: sgd(0.05), color: '#5eead4', label: 'η = 0.05 · crawls' },
      { start: surfaces.bowl.start, cfg: sgd(0.9), color: '#ffb86b', label: 'η = 0.9 · zig-zags' },
      { start: surfaces.bowl.start, cfg: sgd(1.02), color: '#ff6b9a', label: 'η = 1.02 · diverges' },
    ],
    camera: [0.5, 9, 7.5],
    speed: 10,
  },
  {
    surface: 'valley',
    balls: [
      { start: surfaces.valley.start, cfg: sgd(0.012), color: '#5ce1ff', label: 'plain gradient descent', steps: 900 },
      { start: surfaces.valley.start, cfg: { kind: 'momentum', lr: 0.006, beta: 0.9 }, color: '#ffb86b', label: 'momentum β = 0.9', steps: 900 },
    ],
    camera: [7.5, 7, 7],
    speed: 60,
  },
  {
    surface: 'valley',
    balls: [
      { start: surfaces.valley.start, cfg: sgd(0.012), color: '#5ce1ff', label: 'gradient descent', steps: 900 },
      { start: surfaces.valley.start, cfg: { kind: 'momentum', lr: 0.006, beta: 0.9 }, color: '#ffb86b', label: 'momentum', steps: 900 },
      { start: surfaces.valley.start, cfg: { kind: 'adam', lr: 0.06, beta: 0 }, color: '#ff6b9a', label: 'Adam', steps: 900 },
    ],
    camera: [-7, 7.5, 7],
    speed: 60,
  },
  { surface: 'wells', balls: wellsRing(), camera: [0, 11, 6.5], speed: 40 },
  {
    surface: 'saddle',
    balls: [
      { start: surfaces.saddle.start, cfg: sgd(0.05), color: '#5ce1ff', label: 'exact gradient', steps: 260 },
      { start: surfaces.saddle.start, cfg: sgd(0.05, 0.6), color: '#ffb86b', label: 'noisy (stochastic) gradient', steps: 260 },
    ],
    camera: [8, 5, 5],
    speed: 24,
  },
]

function AnimatedBall({ surface, ball, speed, loop, seed }: { surface: Surface; ball: Ball; speed: number; loop: boolean; seed: number }) {
  const mapper = useMemo(() => makeMapper(surface), [surface])
  const path = useMemo(() => {
    const rng = mulberry32(seed)
    return trajectory(surface, ball.start, ball.cfg, ball.steps ?? 300, rng)
  }, [surface, ball, seed])
  // Stop drawing once a diverging path leaves the landscape.
  const pts = useMemo(() => {
    const { x, y } = surface.domain
    const mx = (x[1] - x[0]) * 0.08
    const my = (y[1] - y[0]) * 0.08
    const inside = (p: V2) => p[0] >= x[0] - mx && p[0] <= x[1] + mx && p[1] >= y[0] - my && p[1] <= y[1] + my
    const cut = path.findIndex((p) => !inside(p))
    const kept = cut === -1 ? path : path.slice(0, Math.max(cut, 1))
    return kept.map((p) => mapper.toWorld(p[0], p[1], 0.06))
  }, [path, mapper, surface])
  const reduced = useRef(typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [shown, setShown] = useState(reduced.current ? pts.length : 1)
  const t = useRef(0)
  const mesh = useRef<THREE.Mesh>(null)
  const diverges = path.length < (ball.steps ?? 300) + 1 || pts.length < path.length

  useFrame((_, dt) => {
    if (reduced.current) return
    t.current += dt * speed
    const total = pts.length + speed * 2.5 // hold at the end
    if (t.current > total) t.current = loop ? 0 : total
    const n = Math.max(1, Math.min(pts.length, Math.floor(t.current) + 1))
    if (n !== shown) setShown(n)
    if (mesh.current) {
      const i = Math.min(pts.length - 1, Math.floor(t.current))
      const f = Math.min(1, t.current - i)
      const a = pts[i]
      const b = pts[Math.min(pts.length - 1, i + 1)]
      mesh.current.position.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f + 0.1, a[2] + (b[2] - a[2]) * f)
    }
  })
  const visible = pts.slice(0, shown)
  return (
    <group>
      {visible.length > 1 && <Line points={visible} color={ball.color} lineWidth={2.4} transparent opacity={0.95} />}
      <mesh ref={mesh} position={[pts[0][0], pts[0][1] + 0.1, pts[0][2]]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshBasicMaterial color={new THREE.Color(ball.color).multiplyScalar(2)} toneMapped={false} />
      </mesh>
      {diverges && shown >= pts.length && (
        <mesh position={pts[pts.length - 1]}>
          <ringGeometry args={[0.2, 0.26, 32]} />
          <meshBasicMaterial color="#ff6b9a" side={THREE.DoubleSide} />
        </mesh>
      )}
    </group>
  )
}

function GradientArrows({ surface, at }: { surface: Surface; at: V2 }) {
  const mapper = useMemo(() => makeMapper(surface), [surface])
  const g = surface.grad(at[0], at[1])
  const n = Math.hypot(g[0], g[1])
  const d: V2 = [g[0] / n, g[1] / n]
  const len = 0.7
  const p0 = mapper.toWorld(at[0], at[1], 0.12)
  const up = mapper.toWorld(at[0] + d[0] * len, at[1] + d[1] * len, 0.12)
  const down = mapper.toWorld(at[0] - d[0] * len, at[1] - d[1] * len, 0.12)
  return (
    <group>
      <Arrow from={p0} to={up} color="#ff6b9a" width={4} head={0.3} />
      <Arrow from={p0} to={down} color="#5eead4" width={4} head={0.3} />
      <Arrow from={[p0[0], -0.58, p0[2]]} to={[up[0], -0.58, up[2]]} color="#ff6b9a" width={2} head={0.22} opacity={0.7} />
    </group>
  )
}

function Minima({ surface }: { surface: Surface }) {
  const mapper = useMemo(() => makeMapper(surface), [surface])
  return (
    <>
      {surface.minima.map((m, i) => {
        const p = mapper.toWorld(m[0], m[1], 0.02)
        return (
          <mesh key={i} position={p} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.12, 0.17, 32]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.8} side={THREE.DoubleSide} />
          </mesh>
        )
      })}
    </>
  )
}

interface Play {
  surface: Surface['id']
  kind: OptimizerConfig['kind']
  lr: number
  beta: number
  noise: number
  start: V2
  seed: number
}

const defaultLR: Record<OptimizerConfig['kind'], number> = { sgd: 0.05, momentum: 0.02, adam: 0.08 }

export default function GradientDescent() {
  const lite = useQuality((s) => s.mode === 'lite')
  const [play, setPlay] = useState<Play>({ surface: 'wells', kind: 'momentum', lr: 0.02, beta: 0.9, noise: 0, start: surfaces.wells.start, seed: 1 })
  const PLAY = SHOTS.length

  const steps: Step[] = [
    {
      title: 'Learning is going downhill',
      body: (
        <>
          <p>
            Almost every model in this curriculum learns the same way. It has some <strong>parameters</strong>, numbers it can adjust, and a <strong>loss</strong> that measures how wrong its predictions are.
          </p>
          <p>
            Picture a model with just two parameters, <Tex>{'w_1'}</Tex> and <Tex>{'w_2'}</Tex>. Every pair of values gives a loss. Plot the loss as height and you get a <strong>landscape</strong>. Training means finding the lowest point.
          </p>
          <p>The catch: the model can't see the landscape. It only feels the ground under its feet.</p>
        </>
      ),
    },
    {
      title: 'The gradient points uphill',
      body: (
        <>
          <p>What it can feel is the slope. The <strong>gradient</strong> collects the slope in every direction into a single vector:</p>
          <Tex block>{'\\nabla L(w) = \\left( \\frac{\\partial L}{\\partial w_1},\\; \\frac{\\partial L}{\\partial w_2} \\right)'}</Tex>
          <p>
            It points in the direction of <span style={{ color: '#ff6b9a' }}>steepest ascent</span>. So the direction of steepest descent is simply <span style={{ color: '#5eead4' }}>minus the gradient</span>. Notice how the arrow on the floor crosses the contour lines at right angles: the gradient is always perpendicular to the level sets.
          </p>
        </>
      ),
    },
    {
      title: 'Take a step, then another',
      body: (
        <>
          <p>Gradient descent repeats one tiny rule:</p>
          <Tex block>{'w_{t+1} = w_t - \\eta\\, \\nabla L(w_t)'}</Tex>
          <p>
            The <strong>learning rate</strong> <Tex>{'\\eta'}</Tex> sets the step size. Watch the path: it drops quickly across the steep direction, then creeps along the gentle floor of the bowl. Near the bottom the slope shrinks, so the steps shrink too.
          </p>
        </>
      ),
    },
    {
      title: 'Too small, too large, too much',
      body: (
        <>
          <p>This bowl is 10 times steeper across than along. For a quadratic like this, plain gradient descent only stays stable if</p>
          <Tex block>{'\\eta < \\frac{2}{\\lambda_{\\max}}'}</Tex>
          <p>
            where <Tex>{'\\lambda_{\\max}'}</Tex> is the curvature of the steepest direction (here 2, so the limit is <Tex>{'\\eta < 1'}</Tex>). The <span style={{ color: '#5eead4' }}>small step</span> is safe but slow. The <span style={{ color: '#ffb86b' }}>large one</span> overshoots and zig-zags. Past the limit, <span style={{ color: '#ff6b9a' }}>every step overshoots further</span> and the loss explodes.
          </p>
          <p>The gentle direction is the bottleneck: its curvature is only 0.2, so any stable step moves slowly along it. This mismatch is called <strong>ill-conditioning</strong>.</p>
        </>
      ),
    },
    {
      title: 'Momentum: give the ball some weight',
      body: (
        <>
          <p>Real loss landscapes are full of long, curved valleys. Plain gradient descent bounces between the walls and barely moves along the floor.</p>
          <p>
            <strong>Momentum</strong> gives the ball memory. It accumulates a velocity, so consistent directions build up speed and oscillations cancel out:
          </p>
          <Tex block>{'v_{t+1} = \\beta v_t + \\nabla L(w_t), \\qquad w_{t+1} = w_t - \\eta\\, v_{t+1}'}</Tex>
          <p>
            With <Tex>{'\\beta = 0.9'}</Tex> the ball effectively averages the last ~10 gradients.
          </p>
        </>
      ),
    },
    {
      title: 'Adam: a step size for every direction',
      body: (
        <>
          <p>
            <strong>Adam</strong> keeps two running averages per parameter: of the gradient (<Tex>{'m'}</Tex>, like momentum) and of its square (<Tex>{'s'}</Tex>). It divides one by the square root of the other:
          </p>
          <Tex block>{'w_{t+1} = w_t - \\eta\\, \\frac{\\hat m_t}{\\sqrt{\\hat s_t} + \\epsilon}'}</Tex>
          <p>Steep, noisy directions get smaller steps; flat, consistent ones get larger steps. That is why Adam became the default optimiser for deep networks.</p>
        </>
      ),
    },
    {
      title: 'Where you start decides where you end',
      body: (
        <>
          <p>
            Not every landscape is a single bowl. Here, ten balls start on a circle and run the same algorithm. Each settles into a different <strong>basin</strong>, coloured by the valley it ends in.
          </p>
          <p>Gradient descent finds a <em>local</em> minimum, not necessarily the global one. Initialisation matters, which is one reason deep learning uses careful random initialisation and why results can differ between training runs.</p>
        </>
      ),
    },
    {
      title: 'Saddles, and why noise helps',
      body: (
        <>
          <p>
            In high dimensions, the main trap is not local minima but <strong>saddle points</strong>: flat spots that curve up in some directions and down in others. The gradient there is almost zero, so descent stalls.
          </p>
          <p>
            Both balls start almost exactly on the ridge. The one using the <span style={{ color: '#5ce1ff' }}>exact gradient</span> lingers for a long time. The <span style={{ color: '#ffb86b' }}>noisy one</span>, like stochastic gradient descent on random mini-batches, gets kicked off the ridge and escapes sooner.
          </p>
        </>
      ),
    },
    {
      title: 'Your turn: the optimiser lab',
      body: (
        <>
          <p>Now the controls are yours. Pick a landscape and an optimiser, then click anywhere on the surface to drop a ball there.</p>
          <Try>Find the largest learning rate that still converges on the bowl, for each optimiser.</Try>
          <Try>On the rolling hills, can momentum carry a ball out of the shallow basin and into the deep one?</Try>
          <Try>On the saddle, turn the noise up and down and watch the escape time change.</Try>
        </>
      ),
    },
  ]

  const stage = (active: number) => {
    const isPlay = active >= PLAY
    const shot: Shot = isPlay
      ? {
          surface: play.surface,
          balls: [{ start: play.start, cfg: { kind: play.kind, lr: play.lr, beta: play.beta, noise: play.noise }, color: '#ffffff', label: 'your ball', steps: 500 }],
          camera: [7, 8, 8],
          speed: 30,
        }
      : SHOTS[active]
    const surface = surfaces[shot.surface]
    const legend = shot.balls.filter((b) => b.label && b.steps !== 0)
    return (
      <>
        <Stage label={`3D loss landscape: ${surface.name}. ${surface.blurb}`} camera={{ position: [8, 7, 9], fov: 42 }} bloom={0.8}>
          <color attach="background" args={['#06070e']} />
          <OrbitControls makeDefault enablePan={false} minDistance={4} maxDistance={22} enableDamping />
          <CameraRig position={shot.camera} target={shot.target ?? [0, 0.8, 0]} />
          <LossSurface
            surface={surface}
            segments={lite ? 70 : 150}
            onPick={isPlay ? (x, y) => setPlay((p) => ({ ...p, start: [x, y], seed: p.seed + 1 })) : undefined}
          />
          <Minima surface={surface} />
          {shot.gradient && <GradientArrows surface={surface} at={surface.start} />}
          {shot.balls.map((b, i) =>
            b.steps === 0 ? (
              <mesh key={`${active}-${i}`} position={makeMapper(surface).toWorld(b.start[0], b.start[1], 0.16)}>
                <sphereGeometry args={[0.14, 24, 24]} />
                <meshBasicMaterial color={new THREE.Color('#ffffff').multiplyScalar(2)} toneMapped={false} />
              </mesh>
            ) : (
              <AnimatedBall key={`${active}-${i}-${isPlay ? JSON.stringify(play) : ''}`} surface={surface} ball={b} speed={shot.speed ?? 12} loop={!isPlay} seed={isPlay ? play.seed : 3 + i} />
            ),
          )}
        </Stage>
        {legend.length > 0 && !isPlay && (
          <div className="stage-legend" aria-hidden="true">
            {legend.map((b, i) => (
              <span key={i}>
                <span className="dot" style={{ background: b.color }} />
                {b.label}
              </span>
            ))}
          </div>
        )}
        {isPlay && (
          <ControlBar label="Optimiser lab controls">
            <Segmented
              label="Landscape"
              value={play.surface}
              options={[
                { value: 'bowl', label: 'Bowl' },
                { value: 'valley', label: 'Valley' },
                { value: 'wells', label: 'Hills' },
                { value: 'saddle', label: 'Saddle' },
              ]}
              onChange={(v) => setPlay((p) => ({ ...p, surface: v, start: surfaces[v].start }))}
            />
            <Segmented
              label="Optimiser"
              value={play.kind}
              options={[
                { value: 'sgd', label: 'GD' },
                { value: 'momentum', label: 'Momentum' },
                { value: 'adam', label: 'Adam' },
              ]}
              onChange={(v) => setPlay((p) => ({ ...p, kind: v, lr: defaultLR[v] }))}
            />
            <Slider label="Learning rate η" min={0.001} max={play.kind === 'adam' ? 0.3 : 1.1} step={0.001} value={play.lr} onChange={(lr) => setPlay((p) => ({ ...p, lr }))} format={(v) => v.toFixed(3)} />
            {play.kind === 'momentum' && <Slider label="Momentum β" min={0} max={0.99} step={0.01} value={play.beta} onChange={(beta) => setPlay((p) => ({ ...p, beta }))} format={(v) => v.toFixed(2)} />}
            <Slider label="Gradient noise" min={0} max={1.5} step={0.05} value={play.noise} onChange={(noise) => setPlay((p) => ({ ...p, noise, seed: p.seed + 1 }))} format={(v) => v.toFixed(2)} />
          </ControlBar>
        )}
      </>
    )
  }

  return (
    <ChapterShell
      id="gradient-descent"
      steps={steps}
      stage={stage}
      takeaways={[
        'Training a model means descending a loss landscape using only local slope information.',
        'The negative gradient is the direction of steepest descent, perpendicular to the contour lines.',
        'The learning rate trades speed for stability; for a quadratic, η must stay below 2 / (largest curvature).',
        'Momentum smooths zig-zags in narrow valleys; Adam adapts the step size per parameter.',
        'Gradient descent finds local minima; saddle points slow it down, and gradient noise helps it escape.',
      ]}
      exercises={[
        'For the bowl L = 0.1·w₁² + w₂², work out by hand which learning rate makes the w₂ coordinate converge in a single step.',
        'Why does Adam move at roughly the same speed in both directions of the bowl, even though one is 10× steeper?',
        'Sketch a 1D loss with two minima and mark the basin of attraction of each.',
      ]}
    />
  )
}
