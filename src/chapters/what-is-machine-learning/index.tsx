import { useEffect, useMemo, useState, type MouseEvent } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Slider } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { indigo, ink, ink2, ink3, ochre, rule, sage, vermilion } from '../../lib/palette'
import { kmeans, knn, type Labelled, type P2 } from '../../lib/ml'
import { prefersReducedMotion } from '../../lib/quality'
import { rng } from '../../lib/tree'

// Fruit: x = width (cm, 3–10), y = sweetness (0–10). 0 = lime, 1 = orange.
const FRUIT: Labelled[] = (() => {
  const r = rng(8)
  const out: Labelled[] = []
  for (let i = 0; i < 22; i++) out.push({ x: 0.15 + r() * 0.42, y: 0.1 + r() * 0.45, c: 0 })
  for (let i = 0; i < 22; i++) out.push({ x: 0.42 + r() * 0.5, y: 0.4 + r() * 0.5, c: 1 })
  return out
})()
const CLUSTERS: P2[] = (() => {
  const r = rng(30)
  const centres = [
    [0.25, 0.72],
    [0.7, 0.75],
    [0.55, 0.25],
  ]
  return centres.flatMap(([cx, cy]) => Array.from({ length: 16 }, () => ({ x: cx + (r() + r() - 1) * 0.17, y: cy + (r() + r() - 1) * 0.17 })))
})()
const COL = [ochre, indigo]
const KCOL = [vermilion, indigo, sage]

const S = 340
const OX = 60
const OY = 20
const sx = (v: number) => OX + v * S
const sy = (v: number) => OY + (1 - v) * S

function Frame({ xl, yl }: { xl: string; yl: string }) {
  return (
    <g>
      <rect x={OX} y={OY} width={S} height={S} fill="#faf8f3" stroke={ink} />
      <text x={OX + S / 2} y={OY + S + 22} textAnchor="middle" fontSize={12} fill={ink2}>
        {xl}
      </text>
      <text x={OX - 14} y={OY + S / 2} textAnchor="middle" fontSize={12} fill={ink2} transform={`rotate(-90 ${OX - 14} ${OY + S / 2})`}>
        {yl}
      </text>
    </g>
  )
}

function Fruit({ show }: { show: 'plain' | 'labels' | 'rule' }) {
  return (
    <g>
      {show === 'rule' && (
        <g className="fade">
          <rect x={sx(0.5)} y={OY} width={S * 0.5} height={S} fill={indigo} fillOpacity={0.07} />
          <line x1={sx(0.5)} x2={sx(0.5)} y1={OY} y2={OY + S} stroke={vermilion} strokeWidth={1.4} strokeDasharray="5 4" />
          <text x={sx(0.5) + 6} y={OY + 16} fontSize={12} fill={vermilion} className="mono">
            if width &gt; 6.5 cm: orange
          </text>
        </g>
      )}
      {FRUIT.map((p, i) => {
        const wrong = show === 'rule' && (p.x > 0.5 ? 1 : 0) !== p.c
        return (
          <g key={i}>
            <circle cx={sx(p.x)} cy={sy(p.y)} r={5} fill={show === 'plain' ? ink3 : COL[p.c]} className="anim" />
            {wrong && <circle cx={sx(p.x)} cy={sy(p.y)} r={10} fill="none" stroke={vermilion} />}
          </g>
        )
      })}
    </g>
  )
}

function Legend() {
  return (
    <g transform={`translate(${OX + S + 30}, ${OY + 10})`}>
      <circle cx={6} cy={0} r={5} fill={ochre} />
      <text x={18} y={4} fontSize={12} fill={ink}>
        lime
      </text>
      <circle cx={6} cy={22} r={5} fill={indigo} />
      <text x={18} y={26} fontSize={12} fill={ink}>
        orange
      </text>
    </g>
  )
}

function Neighbours({ q, k }: { q: P2; k: number }) {
  const res = knn(FRUIT, q, k)
  return (
    <g>
      <circle cx={sx(q.x)} cy={sy(q.y)} r={res.radius * S + 6} fill="none" stroke={rule} strokeDasharray="3 3" />
      {res.near.map((i) => (
        <line key={i} x1={sx(q.x)} y1={sy(q.y)} x2={sx(FRUIT[i].x)} y2={sy(FRUIT[i].y)} stroke={COL[FRUIT[i].c]} strokeWidth={1} />
      ))}
      <rect x={sx(q.x) - 7} y={sy(q.y) - 7} width={14} height={14} fill={COL[res.label]} stroke={ink} strokeWidth={1.4} />
      <text x={OX + S + 30} y={OY + 80} fontSize={13} fill={ink}>
        {k} nearest:
      </text>
      <text x={OX + S + 30} y={OY + 100} fontSize={13} fill={ink2} className="mono">
        {res.near.filter((i) => FRUIT[i].c === 1).length} orange · {res.near.filter((i) => FRUIT[i].c === 0).length} lime
      </text>
      <text x={OX + S + 30} y={OY + 128} fontSize={16} fill={COL[res.label]} className="serif" fontStyle="italic">
        → {res.label ? 'orange' : 'lime'}
      </text>
    </g>
  )
}

function Classify({ moving, k = 5, interactive }: { moving?: boolean; k?: number; interactive?: boolean }) {
  const [t, setT] = useState(0)
  const [kk, setK] = useState(k)
  const [q, setQ] = useState<P2>({ x: 0.5, y: 0.45 })
  const reduced = prefersReducedMotion()
  useEffect(() => {
    if (!moving || reduced) return
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      setT(((now - t0) / 9000) % 1)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [moving, reduced])
  const path = moving && !reduced ? { x: 0.5 + 0.28 * Math.cos(t * 2 * Math.PI), y: 0.5 + 0.28 * Math.sin(t * 2 * Math.PI) } : q
  const place = (e: MouseEvent<SVGSVGElement>) => {
    if (!interactive) return
    const svg = e.currentTarget
    const pt = svg.createSVGPoint()
    pt.x = e.clientX
    pt.y = e.clientY
    const m = svg.getScreenCTM()
    if (!m) return
    const p = pt.matrixTransform(m.inverse())
    const x = (p.x - OX) / S
    const y = 1 - (p.y - OY) / S
    if (x >= 0 && x <= 1 && y >= 0 && y <= 1) setQ({ x, y })
  }
  const useK = interactive ? kk : k
  return (
    <Figure2D
      read={
        <>
          <Read k="k" v={useK} />
          <Read k="new fruit" v={`${(3 + path.x * 7).toFixed(1)} cm, sweetness ${(path.y * 10).toFixed(1)}`} />
        </>
      }
      controls={
        interactive && (
          <ControlBar label="Neighbours">
            <Slider label="k, neighbours that vote" value={kk} min={1} max={15} step={2} onChange={setK} />
          </ControlBar>
        )
      }
    >
      <svg viewBox="0 0 640 400" role="img" aria-label="Classifying a new fruit by its nearest labelled neighbours" onClick={place} style={{ cursor: interactive ? 'crosshair' : undefined }}>
        <Frame xl="width" yl="sweetness" />
        <Fruit show="labels" />
        <Neighbours q={path} k={useK} />
        <Legend />
        {interactive && (
          <text x={OX + S + 30} y={OY + 170} fontSize={12} fill={ink3}>
            Click the square to place a fruit
          </text>
        )}
      </svg>
    </Figure2D>
  )
}

function Regression() {
  const r = rng(4)
  const pts = Array.from({ length: 24 }, () => {
    const x = 0.1 + r() * 0.8
    return { x, y: 0.15 + 0.7 * x + (r() - 0.5) * 0.16 }
  })
  return (
    <Figure2D read={<><Read k="task" v="regression" /><Read k="predicts" v="a number" /></>}>
      <svg viewBox="0 0 640 400" role="img" aria-label="Regression: fitting a line to predict price from floor area">
        <Frame xl="floor area" yl="price" />
        {pts.map((p, i) => (
          <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={4.5} fill={indigo} />
        ))}
        <line x1={sx(0.05)} y1={sy(0.15 + 0.7 * 0.05)} x2={sx(0.95)} y2={sy(0.15 + 0.7 * 0.95)} stroke={vermilion} strokeWidth={1.6} className="draw" style={{ ['--len' as string]: 450 }} />
        <line x1={sx(0.62)} x2={sx(0.62)} y1={OY + S} y2={sy(0.15 + 0.7 * 0.62)} stroke={ink} strokeDasharray="3 3" className="fade" style={{ animationDelay: '.8s' }} />
        <line x1={OX} x2={sx(0.62)} y1={sy(0.15 + 0.7 * 0.62)} y2={sy(0.15 + 0.7 * 0.62)} stroke={ink} strokeDasharray="3 3" className="fade" style={{ animationDelay: '.8s' }} />
        <text x={OX + S + 30} y={OY + 40} fontSize={13} fill={ink}>
          A new flat of this size
        </text>
        <text x={OX + S + 30} y={OY + 60} fontSize={13} fill={ink}>
          is predicted a price
        </text>
        <text x={OX + S + 30} y={OY + 80} fontSize={13} fill={ink}>
          on the line.
        </text>
      </svg>
    </Figure2D>
  )
}

function Clusters() {
  const steps = useMemo(
    () =>
      kmeans(CLUSTERS, [
        { x: 0.15, y: 0.2 },
        { x: 0.3, y: 0.3 },
        { x: 0.9, y: 0.1 },
      ]),
    [],
  )
  const reduced = prefersReducedMotion()
  const [i, setI] = useState(reduced ? steps.length - 1 : 0)
  useEffect(() => {
    if (reduced) return
    const id = window.setTimeout(() => setI((k) => (k >= steps.length - 1 ? 0 : k + 1)), i >= steps.length - 1 ? 3000 : 900)
    return () => window.clearTimeout(id)
  }, [i, steps.length, reduced])
  const s = steps[i]
  return (
    <Figure2D read={<><Read k="task" v="clustering, no labels" /><Read k="round" v={`${Math.ceil(i / 2)} of ${Math.floor((steps.length - 1) / 2)}`} /><Read k="step" v={i === 0 ? 'place three centres' : i % 2 ? 'assign each point to its nearest centre' : 'move each centre to the middle of its points'} /></>}>
      <svg viewBox="0 0 640 400" role="img" aria-label="k-means grouping unlabelled customers into three clusters">
        <Frame xl="visits per month" yl="average spend" />
        {CLUSTERS.map((p, j) => (
          <circle key={j} cx={sx(p.x)} cy={sy(p.y)} r={4.5} fill={s.assign[j] >= 0 ? KCOL[s.assign[j]] : ink3} style={{ transition: 'fill .4s' }} />
        ))}
        {s.centres.map((c, k) => (
          <g key={k} style={{ transform: `translate(${sx(c.x)}px, ${sy(c.y)}px)`, transition: 'transform .8s cubic-bezier(.2,.7,.2,1)' }}>
            <path d="M-9 0 H9 M0 -9 V9" stroke={KCOL[k]} strokeWidth={3} />
            <circle r={12} fill="none" stroke={KCOL[k]} strokeWidth={1.2} />
          </g>
        ))}
        <text x={OX + S + 30} y={OY + 20} fontSize={13} fill={ink}>
          No labels this time.
        </text>
        <text x={OX + S + 30} y={OY + 40} fontSize={13} fill={ink2}>
          The groups are found,
        </text>
        <text x={OX + S + 30} y={OY + 58} fontSize={13} fill={ink2}>
          not given.
        </text>
      </svg>
    </Figure2D>
  )
}

function Plain({ show }: { show: 'plain' | 'labels' | 'rule' }) {
  const wrong = FRUIT.filter((p) => (p.x > 0.5 ? 1 : 0) !== p.c).length
  return (
    <Figure2D read={show === 'rule' ? <><Read k="rule" v="written by hand" /><Read k="wrong" v={`${wrong} of ${FRUIT.length}`} tone="signal" /></> : <><Read k="examples" v={FRUIT.length} /><Read k="labels" v={show === 'labels' ? 'yes' : 'not yet'} /></>}>
      <svg viewBox="0 0 640 400" role="img" aria-label="Limes and oranges plotted by width and sweetness">
        <Frame xl="width" yl="sweetness" />
        <Fruit show={show} />
        {show !== 'plain' && <Legend />}
      </svg>
    </Figure2D>
  )
}

export default function WhatIsMachineLearning() {
  const steps: Step[] = [
    {
      title: 'Rules written by hand',
      caption: 'One hand-written rule, several mistakes',
      body: (
        <>
          <p>
            Suppose a fruit-packing machine must sort limes from oranges using two measurements: width and sweetness. The traditional way is to write a rule yourself: <em>if it’s wider than 6.5 cm, it’s an orange</em>.
          </p>
          <p>The ringed fruit are the rule’s mistakes. You could keep adding exceptions, but rules written by hand get long, fragile and hard to update.</p>
        </>
      ),
    },
    {
      title: 'Learning from examples instead',
      caption: '44 fruit, each with its correct label',
      body: (
        <>
          <p>
            <strong>Machine learning</strong> turns the job around. Instead of writing the rule, you collect <strong>examples</strong> where the right answer is known, called <strong>labels</strong>, and let an algorithm find the rule.
          </p>
          <p>
            Learning from labelled examples is called <strong>supervised learning</strong>. The measurements (width, sweetness) are the <strong>features</strong>; the label is what we want to predict.
          </p>
        </>
      ),
    },
    {
      title: 'Predicting by asking the neighbours',
      caption: 'The square is a new fruit; its five nearest neighbours vote',
      body: (
        <>
          <p>
            One of the simplest learners is <strong>k-nearest neighbours</strong>. To label a new fruit, find the <em>k</em> labelled fruit closest to it and take a vote.
          </p>
          <p>Watch the new fruit travel around the plane. The colour of the square is the prediction, and it flips as the vote changes near the border between the groups.</p>
          <Try>In the last scene you choose k and place the fruit yourself.</Try>
        </>
      ),
    },
    {
      title: 'Numbers, not just names',
      caption: 'Regression predicts a quantity',
      body: (
        <>
          <p>
            Predicting a category, like lime or orange, is <strong>classification</strong>. Predicting a number, like the price of a flat from its floor area, is <strong>regression</strong>.
          </p>
          <p>Both are supervised: they learn from examples with known answers. Linear regression has its own lesson later in this book.</p>
        </>
      ),
    },
    {
      title: 'Finding groups with no labels',
      caption: 'k-means: assign, move, repeat',
      body: (
        <>
          <p>
            Sometimes there are no labels at all. A shop has customers’ visit counts and spending, and wants to know what kinds of customer it has. That is <strong>unsupervised learning</strong>.
          </p>
          <p>
            <strong>k-means</strong> places three centres, colours each customer by the nearest centre, moves each centre to the middle of its customers, and repeats until nothing moves.
          </p>
          <Aside>The groups are found, not given, so a person still has to look at them and decide what they mean: regulars, big spenders, occasional visitors.</Aside>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Click to place a fruit, slide to change k',
      body: <p>Click anywhere in the square to place a new fruit. Try k = 1 near the border, where a single odd neighbour decides, then raise k and watch the vote steady.</p>,
    },
  ]
  const stage = (active: number) => {
    if (active === 0) return <Plain show="rule" />
    if (active === 1) return <Plain show="labels" />
    if (active === 2) return <Classify moving />
    if (active === 3) return <Regression />
    if (active === 4) return <Clusters />
    return <Classify interactive />
  }
  return (
    <ChapterShell
      id="what-is-machine-learning"
      steps={steps}
      stage={stage}
      hint="Scroll through the ideas"
      takeaways={[
        'Machine learning finds a rule from examples instead of having a person write it.',
        'Supervised learning uses labelled examples: classification predicts a category, regression a number.',
        'k-nearest neighbours predicts by a vote among the closest labelled examples.',
        'Unsupervised learning finds structure without labels; k-means groups points around moving centres.',
      ]}
      checks={[
        {
          question: 'Predicting tomorrow’s temperature in degrees is which kind of task?',
          options: ['Classification', 'Regression', 'Clustering'],
          answer: 1,
          explain: 'The answer is a number, so it is regression.',
        },
        {
          question: 'A shop groups its customers without any labels. Which kind of learning is that?',
          options: ['Supervised', 'Unsupervised'],
          answer: 1,
          explain: 'No known answers are given, so the method has to find the groups itself.',
        },
        {
          question: 'With k = 1, what decides the label of a new point?',
          options: ['The single closest example', 'The average of all examples', 'The largest group'],
          answer: 0,
          explain: 'One neighbour votes alone, which makes k = 1 sensitive to odd examples.',
        },
      ]}
      exercises={[
        <>Name one task from your own life that could be classification and one that could be regression.</>,
        <>Run k-means by hand on six points on a number line with two centres, for two rounds.</>,
      ]}
    />
  )
}
