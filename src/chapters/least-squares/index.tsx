import { Html, Line, OrbitControls } from '@react-three/drei'
import { useMemo, useState } from 'react'
import * as THREE from 'three'
import { ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Slider } from '../../components/Controls'
import { Stage } from '../../components/Stage'
import { Tex } from '../../components/Tex'
import { CameraRig } from '../../components/three/CameraRig'
import { Arrow } from '../../components/three/Primitives'
import { add, cross3, dot, norm, projectOntoColumns, scale, sub, type Vec } from '../../lib/math/linalg'

type V3 = [number, number, number]
const XS = [-1, 0.6, 2]
const DATA_ORIGIN: V3 = [-7.5, -1, 0]
const OBS_SCALE = 1.25

/** observation-space vector (o1, o2, o3) → world coordinates of the right-hand scene */
const obs = (v: Vec): V3 => [v[0] * OBS_SCALE + 2.5, v[2] * OBS_SCALE - 0.5, -v[1] * OBS_SCALE]
const OBS_O = obs([0, 0, 0])
/** data-space point (x, y) → world coordinates of the left-hand chart */
const dp = (x: number, y: number, z = 0): V3 => [DATA_ORIGIN[0] + x * 1.1, DATA_ORIGIN[1] + y * 1.1, DATA_ORIGIN[2] + z]

const C = { y: '#ffffff', one: '#5ce1ff', x: '#ffb86b', yhat: '#c084fc', r: '#ff6b9a', cand: '#5eead4', mean: '#7c829f' }

function Label({ at, color, children }: { at: V3; color: string; children: string }) {
  return (
    <Html position={at} center style={{ pointerEvents: 'none' }} zIndexRange={[5, 0]}>
      <div style={{ color, fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, textShadow: '0 2px 10px #000', whiteSpace: 'nowrap' }}>{children}</div>
    </Html>
  )
}

function DataChart({ y, b0, b1, best, showSquares, showBest }: { y: Vec; b0: number; b1: number; best: Vec; showSquares: boolean; showBest: boolean }) {
  const line = (c0: number, c1: number): V3[] => [dp(-1.8, c0 + c1 * -1.8, 0.01), dp(2.8, c0 + c1 * 2.8, 0.01)]
  return (
    <group>
      {/* axes and grid */}
      <Line points={[dp(-2, 0), dp(3, 0)]} color="#3b4170" lineWidth={1.5} />
      <Line points={[dp(0, -1), dp(0, 3.6)]} color="#3b4170" lineWidth={1.5} />
      {[-1, 1, 2, 3].map((v) => (
        <Line key={'h' + v} points={[dp(-2, v), dp(3, v)]} color="#1a1e3a" lineWidth={1} />
      ))}
      {[-1, 1, 2].map((v) => (
        <Line key={'v' + v} points={[dp(v, -1), dp(v, 3.6)]} color="#1a1e3a" lineWidth={1} />
      ))}
      <Label at={dp(3.25, 0)} color="#7c829f">x</Label>
      <Label at={dp(0, 3.85)} color="#7c829f">y</Label>
      {showBest && <Line points={line(best[0], best[1])} color={C.yhat} lineWidth={3} />}
      <Line points={line(b0, b1)} color={C.cand} lineWidth={2} dashed={showBest} dashSize={0.15} gapSize={0.1} />
      {XS.map((x, i) => {
        const pred = b0 + b1 * x
        const e = y[i] - pred
        const side = Math.abs(e)
        return (
          <group key={i}>
            <Line points={[dp(x, y[i], 0.02), dp(x, pred, 0.02)]} color={C.r} lineWidth={2.5} />
            {showSquares && side > 1e-3 && (
              <mesh position={dp(x + side / 2, (y[i] + pred) / 2, -0.01)}>
                <planeGeometry args={[side * 1.1, side * 1.1]} />
                <meshBasicMaterial color={C.r} transparent opacity={0.22} side={THREE.DoubleSide} depthWrite={false} />
              </mesh>
            )}
            <mesh position={dp(x, y[i], 0.03)}>
              <sphereGeometry args={[0.11, 24, 24]} />
              <meshBasicMaterial color={new THREE.Color('#ffffff').multiplyScalar(1.6)} toneMapped={false} />
            </mesh>
          </group>
        )
      })}
    </group>
  )
}

function Plane({ u, v, size = 2.6 }: { u: Vec; v: Vec; size?: number }) {
  const geo = useMemo(() => {
    const corners = [
      add(scale(u, size), scale(v, size)),
      add(scale(u, -size), scale(v, size)),
      add(scale(u, -size), scale(v, -size)),
      add(scale(u, size), scale(v, -size)),
    ].map(obs)
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute([...corners[0], ...corners[1], ...corners[2], ...corners[0], ...corners[2], ...corners[3]], 3))
    return g
  }, [u, v, size])
  const grid = useMemo(() => {
    const lines: V3[][] = []
    for (let k = -4; k <= 4; k++) {
      const t = (k / 4) * size
      lines.push([obs(add(scale(u, t), scale(v, -size))), obs(add(scale(u, t), scale(v, size)))])
      lines.push([obs(add(scale(v, t), scale(u, -size))), obs(add(scale(v, t), scale(u, size)))])
    }
    return lines
  }, [u, v, size])
  return (
    <group>
      <mesh geometry={geo}>
        <meshBasicMaterial color="#6d5bd0" transparent opacity={0.13} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      {grid.map((pts, i) => (
        <Line key={i} points={pts} color="#8b7bff" lineWidth={1} transparent opacity={0.22} />
      ))}
    </group>
  )
}

function RightAngle({ at, a, b, s = 0.22 }: { at: Vec; a: Vec; b: Vec; s?: number }) {
  const na = norm(a)
  const nb = norm(b)
  if (na < 1e-6 || nb < 1e-6) return null
  const ua = scale(a, s / na / OBS_SCALE)
  const ub = scale(b, s / nb / OBS_SCALE)
  return <Line points={[obs(add(at, ua)), obs(add(add(at, ua), ub)), obs(add(at, ub))]} color="#ffffff" lineWidth={1.5} />
}

const SHOTS: { cam: V3; target: V3 }[] = [
  { cam: [-6.5, 1.2, 8.5], target: [-6.9, 0.4, 0] },
  { cam: [-6.5, 1.2, 8], target: [-6.9, 0.4, 0] },
  { cam: [6.5, 3.5, 7.5], target: [2.6, 0.6, -0.6] },
  { cam: [7.5, 4, 6.5], target: [2.6, 0.6, -0.8] },
  { cam: [6.8, 2.6, 7.8], target: [2.8, 0.8, -1] },
  { cam: [8.5, 5, 4.5], target: [2.8, 0.8, -1] },
  { cam: [5.5, 2.5, 8.5], target: [2.8, 0.8, -1] },
  { cam: [-2.5, 3.5, 17.5], target: [-2.5, 0.8, 0] },
]

export default function LeastSquares() {
  const [y, setY] = useState<Vec>([0.3, 2.3, 1.6])
  const [cand, setCand] = useState({ b0: 1.4, b1: -0.15 })
  const X = XS.map((x) => [1, x])
  const { beta, yHat, residual } = useMemo(() => projectOntoColumns(X, y), [y]) // eslint-disable-line react-hooks/exhaustive-deps
  const one: Vec = [1, 1, 1]
  const xv: Vec = XS
  const u = scale(one, 1 / norm(one))
  const vRaw = sub(xv, scale(u, dot(xv, u)))
  const v = scale(vRaw, 1 / norm(vRaw))
  const candPred = XS.map((x) => cand.b0 + cand.b1 * x)
  const rssCand = y.reduce((s, yi, i) => s + (yi - candPred[i]) ** 2, 0)
  const rss = dot(residual, residual)
  const ybar = y.reduce((a, b) => a + b, 0) / 3
  const meanVec: Vec = [ybar, ybar, ybar]
  const tss = y.reduce((s, yi) => s + (yi - ybar) ** 2, 0)
  const r2 = 1 - rss / tss

  const steps: Step[] = [
    {
      title: 'Three points, one line',
      body: (
        <>
          <p>
            Linear regression asks for the straight line <Tex>{'\\hat y = \\beta_0 + \\beta_1 x'}</Tex> that best describes some data. We'll use the smallest dataset that is still interesting: <strong>three points</strong>.
          </p>
          <p>
            No line passes through all three, so every candidate line misses each point by a <span style={{ color: C.r }}>residual</span> <Tex>{'e_i = y_i - \\hat y_i'}</Tex>. Which line is best?
          </p>
        </>
      ),
    },
    {
      title: 'Least squares means literal squares',
      body: (
        <>
          <p>The classic answer: make the sum of <em>squared</em> residuals as small as possible. Each squared residual is the area of a real square drawn on the residual:</p>
          <Tex block>{'\\text{RSS}(\\beta) = \\sum_{i=1}^{n} (y_i - \\beta_0 - \\beta_1 x_i)^2'}</Tex>
          <Try>Use the intercept and slope sliders to make the total pink area as small as you can. The readout shows how close you are to the best possible value.</Try>
        </>
      ),
    },
    {
      title: 'Flip your point of view',
      body: (
        <>
          <p>
            Here is the twist that makes regression geometric. Stop thinking of three points in the <Tex>{'(x,y)'}</Tex> plane. Instead, stack the three <Tex>{'y'}</Tex> values into one vector:
          </p>
          <Tex block>{'\\mathbf y = (y_1, y_2, y_3) \\in \\mathbb R^3'}</Tex>
          <p>
            Now each axis is one <strong>observation</strong>, and your entire dataset is a single <strong>arrow</strong> in 3D. With <Tex>{'n'}</Tex> observations, it would be one arrow in <Tex>{'\\mathbb R^n'}</Tex>.
          </p>
        </>
      ),
    },
    {
      title: 'Every line lives on a plane',
      body: (
        <>
          <p>
            Do the same for the predictors. The intercept column is <span style={{ color: C.one }}>𝟏 = (1, 1, 1)</span> and the feature column is <span style={{ color: C.x }}>x = (x₁, x₂, x₃)</span>. Any line's predictions are a mix of the two:
          </p>
          <Tex block>{'\\hat{\\mathbf y} = \\beta_0 \\mathbf 1 + \\beta_1 \\mathbf x = X\\beta'}</Tex>
          <p>
            All such mixes form a flat <strong>plane</strong> through the origin: the <strong>column space</strong> of <Tex>{'X'}</Tex>. Your candidate line is the <span style={{ color: C.cand }}>green point</span> on it, and its RSS is just the squared distance from that point to <Tex>{'\\mathbf y'}</Tex>.
          </p>
          <Try>Move the sliders again and watch the green point slide around the plane.</Try>
        </>
      ),
    },
    {
      title: 'The best fit is a shadow',
      body: (
        <>
          <p>
            Minimising RSS now has a picture: find the point of the plane <strong>closest</strong> to the tip of <Tex>{'\\mathbf y'}</Tex>. That point is the <strong>orthogonal projection</strong>, the shadow <Tex>{'\\mathbf y'}</Tex> casts straight down onto the plane.
          </p>
          <p>
            That shadow is <span style={{ color: C.yhat }}>ŷ</span>, the fitted values. The leftover <span style={{ color: C.r }}>residual vector</span> <Tex>{'\\mathbf r = \\mathbf y - \\hat{\\mathbf y}'}</Tex> meets the plane at a right angle.
          </p>
        </>
      ),
    },
    {
      title: 'Right angles give the normal equations',
      body: (
        <>
          <p>"Perpendicular to the plane" means perpendicular to both columns that span it. Write that as dot products equal to zero:</p>
          <Tex block>{'X^\\top (\\mathbf y - X\\hat\\beta) = 0 \\;\\Longrightarrow\\; \\hat\\beta = (X^\\top X)^{-1} X^\\top \\mathbf y'}</Tex>
          <p>
            These are the <strong>normal equations</strong> ("normal" as in perpendicular). The famous formula is nothing more than a right angle written in algebra. Check the readout: both dot products are zero.
          </p>
        </>
      ),
    },
    {
      title: 'Pythagoras is hiding in R²',
      body: (
        <>
          <p>
            The point <Tex>{'\\bar y\\,\\mathbf 1'}</Tex> (every prediction equal to the mean) also lies on the plane. Together with <Tex>{'\\hat{\\mathbf y}'}</Tex> and <Tex>{'\\mathbf y'}</Tex> it makes a right triangle, so Pythagoras gives:
          </p>
          <Tex block>{'\\underbrace{\\|\\mathbf y - \\bar y \\mathbf 1\\|^2}_{\\text{TSS}} = \\underbrace{\\|\\hat{\\mathbf y} - \\bar y \\mathbf 1\\|^2}_{\\text{explained}} + \\underbrace{\\|\\mathbf y - \\hat{\\mathbf y}\\|^2}_{\\text{RSS}}'}</Tex>
          <p>
            <Tex>{'R^2 = 1 - \\text{RSS}/\\text{TSS}'}</Tex> is the squared cosine of the angle between <Tex>{'\\mathbf y - \\bar y\\mathbf 1'}</Tex> and the plane. A small angle means a good fit.
          </p>
        </>
      ),
    },
    {
      title: 'Your turn: both worlds at once',
      body: (
        <>
          <p>Drag the three data values. On the left, the line refits. On the right, the arrow moves and its shadow follows. They are the same computation seen from two sides.</p>
          <Try>Make the three points collinear. What happens to the residual vector, and to R²?</Try>
          <Try>Make y a multiple of (1, 1, 1). Which line do you get, and where is y relative to the plane?</Try>
        </>
      ),
    },
  ]

  // For the projection scenes, look along the plane so the right angle between r and the plane is visible.
  const nRaw = cross3(one, xv)
  const n = scale(nRaw, (dot(nRaw, y) >= 0 ? 1 : -1) / norm(nRaw))
  const along = scale(cross3(n, yHat), 1 / Math.max(norm(cross3(n, yHat)), 1e-9))
  const projShot = (dist: number, up: number) => ({
    cam: obs(add(add(scale(yHat, 0.55), scale(along, dist)), scale(n, up))),
    target: obs(add(scale(yHat, 0.6), scale(n, 0.3))),
  })

  const stage = (active: number) => {
    const s = active === 4 || active === 5 ? projShot(4.2, 1.2) : active === 6 ? projShot(4.6, 2.2) : SHOTS[Math.min(active, SHOTS.length - 1)]
    const showObs = active >= 2
    const showCols = active >= 3
    const showProj = active >= 4 || active === 0
    const candOnPlane = active === 3 || active === 1
    const free = active === 7
    const shownLine = active === 0 || active >= 4 ? { b0: beta[0], b1: beta[1] } : cand
    return (
      <>
        <Stage label="Two linked views of least squares: a line through three points, and the projection of the data vector onto a plane in 3D." camera={{ position: [-6.5, 1.2, 8.5], fov: 45 }} bloom={0.6}>
          <color attach="background" args={['#06070e']} />
          <OrbitControls makeDefault enableDamping minDistance={3} maxDistance={24} />
          <CameraRig position={s.cam} target={s.target} />
          <DataChart y={y} b0={shownLine.b0} b1={shownLine.b1} best={beta} showSquares={active === 1 || active === 3 || free} showBest={active === 1 || active === 3} />
          {showObs && (
            <group>
              {/* observation axes */}
              <Arrow from={OBS_O} to={obs([2.6, 0, 0])} color="#3b4170" width={1.2} head={0.12} />
              <Arrow from={OBS_O} to={obs([0, 2.6, 0])} color="#3b4170" width={1.2} head={0.12} />
              <Arrow from={OBS_O} to={obs([0, 0, 2.6])} color="#3b4170" width={1.2} head={0.12} />
              <Label at={obs([2.85, 0, 0])} color="#7c829f">obs 1</Label>
              <Label at={obs([0, 2.85, 0])} color="#7c829f">obs 2</Label>
              <Label at={obs([0, 0, 2.85])} color="#7c829f">obs 3</Label>
              <Arrow from={OBS_O} to={obs(y)} color={C.y} width={3.5} head={0.22} />
              <Label at={obs(scale(y, 1.12))} color={C.y}>y</Label>
              {showCols && (
                <>
                  <Plane u={u} v={v} />
                  <Arrow from={OBS_O} to={obs(one)} color={C.one} width={3} head={0.18} />
                  <Label at={obs(scale(one, 1.18))} color={C.one}>𝟏</Label>
                  <Arrow from={OBS_O} to={obs(xv)} color={C.x} width={3} head={0.18} />
                  <Label at={obs(scale(xv, 1.1))} color={C.x}>x</Label>
                </>
              )}
              {candOnPlane && (
                <>
                  <mesh position={obs(candPred)}>
                    <sphereGeometry args={[0.09, 20, 20]} />
                    <meshBasicMaterial color={new THREE.Color(C.cand).multiplyScalar(1.8)} toneMapped={false} />
                  </mesh>
                  <Line points={[obs(candPred), obs(y)]} color={C.cand} lineWidth={2} dashed dashSize={0.1} gapSize={0.07} />
                </>
              )}
              {showProj && active >= 4 && (
                <>
                  <Arrow from={OBS_O} to={obs(yHat)} color={C.yhat} width={3.5} head={0.2} />
                  <Label at={obs(scale(yHat, 1.15))} color={C.yhat}>ŷ</Label>
                  <Arrow from={obs(yHat)} to={obs(y)} color={C.r} width={3} head={0.16} />
                  <Label at={obs(add(yHat, scale(residual, 0.55)))} color={C.r}>r</Label>
                  <RightAngle at={yHat} a={residual} b={sub(meanVec, yHat)} />
                  <Line points={[obs(y), obs(yHat)]} color="#ffffff" lineWidth={0.5} transparent opacity={0.3} />
                </>
              )}
              {active >= 6 && (
                <>
                  <mesh position={obs(meanVec)}>
                    <sphereGeometry args={[0.08, 20, 20]} />
                    <meshBasicMaterial color="#ffffff" />
                  </mesh>
                  <Label at={obs(add(meanVec, [0.15, -0.25, -0.2]))} color={C.mean}>ȳ𝟏</Label>
                  <Line points={[obs(meanVec), obs(y)]} color="#ffffff" lineWidth={2} dashed dashSize={0.08} gapSize={0.06} />
                  <Line points={[obs(meanVec), obs(yHat)]} color={C.yhat} lineWidth={2} dashed dashSize={0.08} gapSize={0.06} />
                </>
              )}
            </group>
          )}
        </Stage>
        <div className="stage-hud" aria-live="polite">
          <div className="readout">
            {active === 1 || active === 3 ? (
              <>
                your line: <b>ŷ = {cand.b0.toFixed(2)} {cand.b1 >= 0 ? '+' : '−'} {Math.abs(cand.b1).toFixed(2)}x</b>
                <br />
                your RSS: <b>{rssCand.toFixed(3)}</b> · best: <b>{rss.toFixed(3)}</b>
              </>
            ) : (
              <>
                β̂ = (<b>{beta[0].toFixed(3)}</b>, <b>{beta[1].toFixed(3)}</b>) · RSS <b>{rss.toFixed(3)}</b>
                {active >= 5 && (
                  <>
                    <br />
                    r·𝟏 = <b>{dot(residual, one).toFixed(6)}</b> · r·x = <b>{dot(residual, xv).toFixed(6)}</b>
                  </>
                )}
                {active >= 6 && (
                  <>
                    <br />
                    TSS <b>{tss.toFixed(3)}</b> = {(tss - rss).toFixed(3)} + {rss.toFixed(3)} · R² = <b>{r2.toFixed(3)}</b>
                  </>
                )}
              </>
            )}
          </div>
        </div>
        {(active === 1 || active === 3) && (
          <ControlBar label="Candidate line">
            <Slider label="Intercept β₀" min={-1} max={3} step={0.01} value={cand.b0} onChange={(b0) => setCand((c) => ({ ...c, b0 }))} format={(v) => v.toFixed(2)} />
            <Slider label="Slope β₁" min={-1.5} max={1.5} step={0.01} value={cand.b1} onChange={(b1) => setCand((c) => ({ ...c, b1 }))} format={(v) => v.toFixed(2)} />
          </ControlBar>
        )}
        {free && (
          <ControlBar label="Data values">
            {[0, 1, 2].map((i) => (
              <Slider key={i} label={`y${i + 1} (at x = ${XS[i]})`} min={-1} max={3.2} step={0.01} value={y[i]} onChange={(val) => setY((cur) => cur.map((c, k) => (k === i ? val : c)))} format={(v) => v.toFixed(2)} />
            ))}
          </ControlBar>
        )}
      </>
    )
  }

  return (
    <ChapterShell
      id="least-squares"
      steps={steps}
      stage={stage}
      takeaways={[
        'A dataset with n observations is a single vector y in n-dimensional space.',
        'The predictions any linear model can make form a subspace: the column space of X.',
        'Least squares picks the point of that subspace closest to y: the orthogonal projection ŷ.',
        'The residual is perpendicular to every column, which is exactly the normal equations Xᵀ(y − Xβ̂) = 0.',
        'TSS = explained + RSS is Pythagoras; R² measures the angle between the centred data and the model space.',
      ]}
      exercises={[
        'Show that the residuals of a regression with an intercept always sum to zero. (Hint: what is r · 𝟏?)',
        'If you add a fourth observation, what dimension does the picture live in, and what shape is the column space?',
        'Why does adding a new predictor column never increase the RSS?',
      ]}
    />
  )
}
