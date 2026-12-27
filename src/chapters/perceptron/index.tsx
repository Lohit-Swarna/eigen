import { useEffect, useMemo, useState } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented, Slider } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { indigo, ink, ink2, ink3, paper3, rule, vermilion } from '../../lib/palette'
import { errors, fire, learn, type LP, type PState } from '../../lib/perceptron'
import { prefersReducedMotion } from '../../lib/quality'
import { rng } from '../../lib/tree'

function separable(): LP[] {
  const r = rng(11)
  const out: LP[] = []
  while (out.length < 18) {
    const x = r() * 2 - 1
    const y = r() * 2 - 1
    const s = 0.8 * x + 0.6 * y - 0.1
    if (Math.abs(s) < 0.15) continue
    out.push({ x, y, c: s > 0 ? 1 : -1 })
  }
  return out
}
function xorish(): LP[] {
  const r = rng(5)
  return Array.from({ length: 16 }, (_, i) => {
    const qx = i % 2 ? 1 : -1
    const qy = (i >> 1) % 2 ? 1 : -1
    return { x: qx * (0.35 + r() * 0.55), y: qy * (0.35 + r() * 0.55), c: (qx * qy > 0 ? -1 : 1) as 1 | -1 }
  })
}
const SEP = separable()
const XOR = xorish()
const START: PState['w'] = [-1, 0.3, 0.2]

// plane geometry
const PX = 380
const PY = 20
const PS = 360
const L = 1.15
const px = (v: number) => PX + ((v + L) / (2 * L)) * PS
const py = (v: number) => PY + ((L - v) / (2 * L)) * PS

/** The part of the square on the side where the neuron fires. */
function firingRegion(w: PState['w']) {
  let poly = [
    [-L, -L],
    [L, -L],
    [L, L],
    [-L, L],
  ]
  const f = (p: number[]) => w[0] * p[0] + w[1] * p[1] + w[2]
  const out: number[][] = []
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]
    const b = poly[(i + 1) % poly.length]
    const fa = f(a)
    const fb = f(b)
    if (fa >= 0) out.push(a)
    if (fa >= 0 !== fb >= 0) {
      const t = fa / (fa - fb)
      out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])])
    }
  }
  poly = out
  return poly.map((p) => `${px(p[0])},${py(p[1])}`).join(' ')
}

function lineEnds(w: PState['w']) {
  const pts: number[][] = []
  if (Math.abs(w[1]) > 1e-9)
    for (const x of [-L, L]) {
      const y = -(w[0] * x + w[2]) / w[1]
      if (y >= -L && y <= L) pts.push([x, y])
    }
  if (Math.abs(w[0]) > 1e-9)
    for (const y of [-L, L]) {
      const x = -(w[1] * y + w[2]) / w[0]
      if (x >= -L && x <= L) pts.push([x, y])
    }
  return pts.length >= 2 ? pts.slice(0, 2) : null
}

function Neuron({ w, p }: { w: PState['w']; p: LP | null }) {
  const sum = p ? w[0] * p.x + w[1] * p.y + w[2] : null
  const inputs = [
    { label: 'x₁', v: p?.x, y: 110, w: w[0] },
    { label: 'x₂', v: p?.y, y: 200, w: w[1] },
    { label: '1', v: 1, y: 290, w: w[2] },
  ]
  return (
    <g>
      {inputs.map((i, k) => (
        <g key={k}>
          <line x1={66} y1={i.y} x2={190} y2={200} stroke={i.w >= 0 ? indigo : vermilion} strokeWidth={0.8 + Math.min(4, Math.abs(i.w) * 2)} className="anim" />
          <circle cx={50} cy={i.y} r={17} fill="#faf8f3" stroke={ink} />
          <text x={50} y={i.y + 5} textAnchor="middle" fontSize={14} fill={ink} className="serif" fontStyle="italic">
            {i.label}
          </text>
          {i.v !== undefined && k < 2 && (
            <text x={50} y={i.y + 34} textAnchor="middle" fontSize={11} fill={ink2} className="mono">
              {i.v.toFixed(2)}
            </text>
          )}
          <text x={120} y={i.y + (200 - i.y) * 0.45 - 8} textAnchor="middle" fontSize={11} fill={ink} className="mono halo">
            {k === 2 ? 'b' : `w${k + 1}`} {i.w.toFixed(2)}
          </text>
        </g>
      ))}
      <circle cx={210} cy={200} r={24} fill="#faf8f3" stroke={ink} strokeWidth={1.2} />
      <text x={210} y={207} textAnchor="middle" fontSize={20} fill={ink} className="serif">
        Σ
      </text>
      <line x1={234} y1={200} x2={262} y2={200} stroke={ink} />
      <rect x={262} y={182} width={44} height={36} fill="#faf8f3" stroke={ink} />
      <path d="M268 210 H284 V190 H300" fill="none" stroke={ink} />
      <line x1={306} y1={200} x2={340} y2={200} stroke={ink} />
      {sum !== null && (
        <>
          <text x={210} y={244} textAnchor="middle" fontSize={11} fill={ink2} className="mono">
            sum {sum.toFixed(2)}
          </text>
          <text x={346} y={205} fontSize={15} fill={sum >= 0 ? indigo : vermilion} className="mono" fontWeight={500}>
            {sum >= 0 ? '+1' : '−1'}
          </text>
        </>
      )}
      <text x={20} y={360} fontSize={12} fill={ink3}>
        fires (+1) when w₁x₁ + w₂x₂ + b ≥ 0
      </text>
    </g>
  )
}

function Plane({ pts, w, cause }: { pts: LP[]; w: PState['w']; cause: number }) {
  const ends = lineEnds(w)
  return (
    <g>
      <rect x={PX} y={PY} width={PS} height={PS} fill={paper3} fillOpacity={0.6} />
      <polygon points={firingRegion(w)} fill={indigo} fillOpacity={0.1} />
      <rect x={PX} y={PY} width={PS} height={PS} fill="none" stroke={ink} />
      {ends && <line x1={px(ends[0][0])} y1={py(ends[0][1])} x2={px(ends[1][0])} y2={py(ends[1][1])} stroke={ink} strokeWidth={1.6} />}
      {pts.map((p, i) => {
        const wrong = fire(w, p) !== p.c
        return (
          <g key={i}>
            {p.c > 0 ? <circle cx={px(p.x)} cy={py(p.y)} r={5} fill={indigo} /> : <circle cx={px(p.x)} cy={py(p.y)} r={4.5} fill="#faf8f3" stroke={vermilion} strokeWidth={1.6} />}
            {wrong && <circle cx={px(p.x)} cy={py(p.y)} r={10} fill="none" stroke={rule} strokeWidth={1} />}
            {i === cause && <circle cx={px(p.x)} cy={py(p.y)} r={13} fill="none" stroke={vermilion} strokeWidth={1.4} className="fade" />}
          </g>
        )
      })}
      <text x={PX} y={PY + PS + 18} fontSize={11} fill={ink3}>
        filled: +1 · ring: −1 · grey circle: currently wrong
      </text>
    </g>
  )
}

function Learner({ data, from, to, play, interactive }: { data: 'sep' | 'xor'; from: number; to: number; play: boolean; interactive?: boolean }) {
  const [set, setSet] = useState<'sep' | 'xor'>(data)
  const [rate, setRate] = useState(0.3)
  const pts = (interactive ? set : data) === 'sep' ? SEP : XOR
  const run = useMemo(() => learn(pts, START, interactive ? rate : 0.3, 60), [pts, rate, interactive])
  const last = Math.min(to, run.length - 1)
  const reduced = prefersReducedMotion()
  const [i, setI] = useState(play && !reduced ? Math.min(from, last) : last)
  const [going, setGoing] = useState(play && !reduced)
  useEffect(() => {
    setI(play && !reduced ? Math.min(from, run.length - 1) : Math.min(to, run.length - 1))
    setGoing(play && !reduced)
  }, [run, from, to, play, reduced])
  useEffect(() => {
    if (!going) return
    if (i >= last) {
      setGoing(false)
      return
    }
    const id = window.setTimeout(() => setI((k) => k + 1), 650)
    return () => window.clearTimeout(id)
  }, [going, i, last])
  const s = run[Math.min(i, run.length - 1)]
  const p = s.cause >= 0 ? pts[s.cause] : pts[0]
  return (
    <Figure2D
      read={
        <>
          <Read k="update" v={`${i} of ${run.length - 1}`} />
          <Read k="points wrong" v={errors(s.w, pts)} tone={errors(s.w, pts) ? 'signal' : undefined} />
          <Read k="weights" v={s.w.map((v) => v.toFixed(2)).join(', ')} />
        </>
      }
      controls={
        interactive && (
          <ControlBar label="Learning">
            <Segmented
              label="Data"
              value={set}
              options={[
                { value: 'sep', label: 'Separable' },
                { value: 'xor', label: 'Crossed' },
              ]}
              onChange={setSet}
            />
            <Slider label="Learning rate" value={rate} min={0.1} max={1.5} step={0.1} onChange={setRate} format={(v) => v.toFixed(1)} />
            <button className="btn small" onClick={() => setI((k) => Math.min(run.length - 1, k + 1))}>
              Step
            </button>
            <button
              className="btn small"
              onClick={() => {
                setI(0)
                setGoing(true)
              }}
            >
              Replay
            </button>
          </ControlBar>
        )
      }
    >
      <svg viewBox="0 0 760 410" role="img" aria-label="A single neuron and the line it draws through the points">
        <Neuron w={s.w} p={p} />
        <Plane pts={pts} w={s.w} cause={s.cause} />
      </svg>
    </Figure2D>
  )
}

export default function Perceptron() {
  const steps: Step[] = [
    {
      title: 'One artificial neuron',
      caption: 'Weigh the inputs, add them, compare with zero',
      body: (
        <>
          <p>
            The simplest neural network is a single artificial neuron, often called a <strong>perceptron</strong>. It takes some numbers in, multiplies each by a <strong>weight</strong>, adds them up with a <strong>bias</strong>, and fires +1 if the total is at least zero, −1 if not.
          </p>
          <p>The thickness of each line in the figure shows the size of its weight; blue weights are positive and red ones negative.</p>
          <Aside>The name and the picture borrow loosely from brain cells. The maths is just a weighted sum and a threshold.</Aside>
        </>
      ),
    },
    {
      title: 'The weights draw a line',
      caption: 'Every point on one side gets +1',
      body: (
        <>
          <p>
            Give the neuron two inputs, the two coordinates of a point, and something neat happens: the points where the sum is exactly zero form a straight line. Points on the shaded side get +1, the others −1.
          </p>
          <p>Change the weights and the line turns and slides. With these starting weights, many points land on the wrong side.</p>
        </>
      ),
    },
    {
      title: 'Learning from mistakes',
      caption: 'Each mistake nudges the line toward the point',
      body: (
        <>
          <p>The learning rule is short. Go through the points one by one. When the neuron gets one right, do nothing. When it gets one wrong, nudge each weight toward the right answer:</p>
          <p>
            <code>w = w + rate × (correct answer) × input</code>
          </p>
          <p>Watch the circled point: it was wrong, and the line moves to fix it. One fix can break another point, but over a few passes the mistakes run out.</p>
          <Try>The rate sets the size of each nudge. You can change it in the last scene.</Try>
        </>
      ),
    },
    {
      title: 'A line that separates',
      caption: 'No mistakes left',
      body: (
        <>
          <p>
            When a straight line can separate the two groups, this rule is guaranteed to find one. The neuron has learned a rule from examples, without anyone writing the rule down.
          </p>
          <p>It found <em>a</em> line, not necessarily the best one. Notice how close it sits to some points. Better models choose a line that leaves more room on both sides.</p>
        </>
      ),
    },
    {
      title: 'What one neuron can’t do',
      caption: 'Crossed groups: the line never settles',
      body: (
        <>
          <p>
            Now the groups sit in opposite corners, like a chessboard. No single straight line can separate them, so the neuron keeps correcting forever and the line wanders.
          </p>
          <p>
            The fix is to use several neurons in layers, so their lines combine into a bent boundary. That’s the network in Book III’s lesson, <em>Inside an artificial neural network</em>.
          </p>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Step, replay, change the rate or the data',
      body: <p>Press Step to apply one update at a time, or Replay to watch it learn. Switch to the crossed data and see how the mistakes never reach zero. Try a large learning rate on the separable data.</p>,
    },
  ]
  const stage = (active: number) => {
    if (active === 0) return <Learner key="a" data="sep" from={0} to={0} play={false} />
    if (active === 1) return <Learner key="b" data="sep" from={0} to={0} play={false} />
    if (active === 2) return <Learner key="c" data="sep" from={0} to={60} play />
    if (active === 3) return <Learner key="d" data="sep" from={60} to={60} play={false} />
    if (active === 4) return <Learner key="e" data="xor" from={0} to={60} play />
    return <Learner key="f" data="sep" from={0} to={60} play={false} interactive />
  }
  return (
    <ChapterShell
      id="perceptron"
      steps={steps}
      stage={stage}
      hint="Scroll to train the neuron"
      takeaways={[
        'An artificial neuron multiplies its inputs by weights, adds a bias, and fires if the total is at least zero.',
        'With two inputs, the weights define a straight line that splits the plane.',
        'The perceptron rule nudges the weights after each mistake and finds a separating line whenever one exists.',
        'A single neuron can’t separate groups that no straight line can; layers of neurons can.',
      ]}
      checks={[
        {
          question: 'A neuron has weights 2 and −1 and bias 0. What does it output for the input (1, 3)?',
          options: ['+1', '−1'],
          answer: 1,
          explain: '2×1 + (−1)×3 + 0 = −1, which is below zero.',
        },
        {
          question: 'When does the perceptron rule change the weights?',
          options: ['After every point', 'Only after a point it got wrong', 'Only at the end of a pass'],
          answer: 1,
          explain: 'Correct points leave the weights alone; each mistake nudges them.',
        },
      ]}
      exercises={[
        <>By hand, apply one perceptron update with rate 1 to weights (0, 0, 0) for the point (2, 1) with label +1.</>,
        <>Sketch four points that no straight line can separate into two groups of two.</>,
      ]}
    />
  )
}
