import { useMemo, useState } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Slider } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { Axes, Note, scale } from '../../components/charts'
import { indigo, ink, ink2, ink3, paper3, rule, sage, vermilion } from '../../lib/palette'
import { rng } from '../../lib/tree'

const BASKETS = [
  'bread milk butter',
  'bread butter jam',
  'milk tea biscuits',
  'bread milk',
  'tea biscuits',
  'bread butter milk eggs',
  'milk tea',
  'bread jam',
  'eggs bread butter',
  'tea biscuits milk',
  'bread butter',
  'milk eggs',
  'bread milk butter jam',
  'tea milk biscuits',
  'rice dal',
  'bread butter milk',
  'rice dal ghee',
  'tea biscuits',
  'bread eggs',
  'rice ghee',
].map((b) => b.split(' '))

interface Rule {
  a: string
  b: string
  support: number
  confidence: number
  lift: number
}
function mineRules(minSupport: number, minConfidence: number): Rule[] {
  const n = BASKETS.length
  const count = new Map<string, number>()
  const pair = new Map<string, number>()
  for (const bk of BASKETS) {
    const items = [...new Set(bk)].sort()
    for (const i of items) count.set(i, (count.get(i) ?? 0) + 1)
    for (let x = 0; x < items.length; x++) for (let y = x + 1; y < items.length; y++) pair.set(items[x] + '|' + items[y], (pair.get(items[x] + '|' + items[y]) ?? 0) + 1)
  }
  const out: Rule[] = []
  for (const [k, c] of pair) {
    if (c / n < minSupport) continue
    const [x, y] = k.split('|')
    for (const [a, b] of [
      [x, y],
      [y, x],
    ]) {
      const conf = c / count.get(a)!
      if (conf >= minConfidence) out.push({ a, b, support: c / n, confidence: conf, lift: conf / (count.get(b)! / n) })
    }
  }
  return out.sort((p, q) => q.confidence - p.confidence || q.support - p.support)
}

function RulesFig({ minS, minC, focus }: { minS: number; minC: number; focus?: boolean }) {
  const rules = useMemo(() => mineRules(minS, minC), [minS, minC])
  return (
    <svg viewBox="0 0 680 400" role="img" aria-label="Twenty shopping baskets and the rules mined from them">
      <text x={20} y={22} fontSize={12} fill={ink3} className="mono">
        20 BASKETS
      </text>
      {BASKETS.map((b, i) => {
        const hit = focus && b.includes('bread') && b.includes('butter')
        const half = b.includes('bread') && !b.includes('butter')
        return (
          <g key={i}>
            <rect x={20} y={32 + i * 18} width={250} height={16} fill={hit ? indigo : half && focus ? paper3 : 'transparent'} fillOpacity={hit ? 0.14 : 1} />
            <text x={26} y={44 + i * 18} fontSize={11.5} fill={ink} className="mono">
              {b.join(' · ')}
            </text>
          </g>
        )
      })}
      <text x={310} y={22} fontSize={12} fill={ink3} className="mono">
        RULE · SUPPORT · CONFIDENCE · LIFT
      </text>
      {rules.slice(0, 12).map((r, i) => (
        <g key={r.a + r.b} className="fade" style={{ animationDelay: `${i * 0.04}s` }}>
          <text x={310} y={46 + i * 26} fontSize={13} fill={focus && r.a === 'bread' && r.b === 'butter' ? vermilion : ink} className="mono">
            {r.a} → {r.b}
          </text>
          <text x={480} y={46 + i * 26} fontSize={12} fill={ink2} className="mono">
            {(r.support * 100).toFixed(0)}%
          </text>
          <text x={540} y={46 + i * 26} fontSize={12} fill={ink2} className="mono">
            {(r.confidence * 100).toFixed(0)}%
          </text>
          <text x={610} y={46 + i * 26} fontSize={12} fill={r.lift > 1.2 ? sage : ink2} className="mono">
            {r.lift.toFixed(1)}
          </text>
        </g>
      ))}
      {rules.length === 0 && (
        <text x={310} y={50} fontSize={13} fill={ink3}>
          No rules pass these thresholds.
        </text>
      )}
      {rules.length > 12 && (
        <text x={310} y={46 + 12 * 26} fontSize={12} fill={ink3}>
          and {rules.length - 12} more
        </text>
      )}
    </svg>
  )
}

const DAILY = (() => {
  const r = rng(40)
  const v = Array.from({ length: 60 }, (_, i) => 120 + 25 * Math.sin(i / 4) + (r() + r() + r() - 1.5) * 24)
  v[23] = 255
  v[47] = 18
  return v
})()
function AnomalyFig() {
  const mean = DAILY.reduce((a, b) => a + b, 0) / DAILY.length
  const sd = Math.sqrt(DAILY.reduce((a, b) => a + (b - mean) ** 2, 0) / DAILY.length)
  const box = { x: 60, y: 30, w: 580, h: 300 }
  const x = scale(0, 59, box.x, box.x + box.w)
  const y = scale(0, 280, box.y + box.h, box.y)
  return (
    <svg viewBox="0 0 680 390" role="img" aria-label="Daily orders with two days far outside the usual range">
      <rect x={box.x} y={y(mean + 3 * sd)} width={box.w} height={y(mean - 3 * sd) - y(mean + 3 * sd)} fill={paper3} fillOpacity={0.8} />
      <Axes box={box} x={x} y={y} xTicks={[0, 10, 20, 30, 40, 50]} yTicks={[0, 100, 200]} xLabel="day" yLabel="orders" />
      <line x1={box.x} x2={box.x + box.w} y1={y(mean)} y2={y(mean)} stroke={rule} strokeDasharray="4 4" />
      <path d={DAILY.map((v, i) => `${i ? 'L' : 'M'}${x(i)},${y(v)}`).join('')} fill="none" stroke={ink} strokeWidth={1.2} className="draw" style={{ ['--len' as string]: 1600 }} />
      {DAILY.map((v, i) => {
        const z = (v - mean) / sd
        return Math.abs(z) > 3 ? <circle key={i} cx={x(i)} cy={y(v)} r={7} fill="none" stroke={vermilion} strokeWidth={1.6} className="fade" style={{ animationDelay: '1s' }} /> : null
      })}
      <Note x={x(23)} y={y(DAILY[23])} dx={40} dy={10} color={vermilion}>
        z = {((DAILY[23] - mean) / sd).toFixed(1)}
      </Note>
      <text x={box.x + 8} y={y(mean + 3 * sd) + 14} fontSize={11} fill={ink3}>
        usual range: within 3 standard deviations of the mean
      </text>
    </svg>
  )
}

const PATHS = [
  ['home', 'search', 'product', 'cart', 'pay'],
  ['home', 'search', 'product', 'home'],
  ['home', 'offers', 'product', 'cart', 'pay'],
  ['home', 'search', 'search', 'product', 'cart'],
  ['home', 'offers', 'product', 'cart', 'pay'],
  ['home', 'search', 'product', 'cart', 'pay'],
]
function SequenceFig() {
  const pairs = new Map<string, number>()
  for (const p of PATHS) for (let i = 0; i < p.length - 1; i++) pairs.set(p[i] + '>' + p[i + 1], (pairs.get(p[i] + '>' + p[i + 1]) ?? 0) + 1)
  const nodes: Record<string, [number, number]> = { home: [70, 190], search: [210, 110], offers: [210, 280], product: [360, 190], cart: [500, 190], pay: [630, 190] }
  return (
    <svg viewBox="0 0 700 380" role="img" aria-label="How visitors move between pages, with the most common paths drawn thicker">
      {[...pairs].map(([k, c]) => {
        const [a, b] = k.split('>')
        if (!nodes[a] || !nodes[b] || a === b) return null
        const [x1, y1] = nodes[a]
        const [x2, y2] = nodes[b]
        return (
          <g key={k}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={c >= 4 ? vermilion : ink2} strokeWidth={1 + c * 1.1} strokeOpacity={0.75} className="draw" style={{ ['--len' as string]: 200 }} />
            <text x={(x1 + x2) / 2} y={(y1 + y2) / 2 - 8} textAnchor="middle" fontSize={11} fill={ink2} className="mono halo">
              {c}
            </text>
          </g>
        )
      })}
      {Object.entries(nodes).map(([n, [x, y]]) => (
        <g key={n}>
          <rect x={x - 38} y={y - 14} width={76} height={28} fill="#faf8f3" stroke={ink} />
          <text x={x} y={y + 5} textAnchor="middle" fontSize={13} fill={ink} className="mono">
            {n}
          </text>
        </g>
      ))}
      <text x={40} y={350} fontSize={13} fill={ink} className="serif" fontStyle="italic">
        Six visits. The common sequence: search → product → cart → pay.
      </text>
    </svg>
  )
}

function MapFig() {
  const rows: [string, string][] = [
    ['Classification', 'Decision trees, Book I; a single neuron, Book II'],
    ['Regression', 'Linear regression, seen as a shadow, Book III'],
    ['Clustering', 'Learning from examples, Book III'],
    ['Association rules', 'This lesson'],
    ['Anomaly detection', 'This lesson'],
    ['Sequence patterns', 'This lesson'],
    ['Neural networks', 'Inside an artificial neural network, Book III'],
  ]
  return (
    <svg viewBox="0 0 680 380" role="img" aria-label="Where each data mining technique is covered in Manifold">
      <text x={30} y={30} fontSize={12} fill={ink3} className="mono">
        TECHNIQUE · WHERE TO SEE IT IN MANIFOLD
      </text>
      <line x1={30} x2={650} y1={40} y2={40} stroke={ink} />
      {rows.map(([t, w], i) => (
        <g key={t} className="fade" style={{ animationDelay: `${i * 0.08}s` }}>
          {i % 2 === 0 && <rect x={30} y={46 + i * 40} width={620} height={40} fill={paper3} fillOpacity={0.6} />}
          <text x={40} y={71 + i * 40} fontSize={14} fill={ink}>
            {t}
          </text>
          <text x={240} y={71 + i * 40} fontSize={13} fill={w === 'This lesson' ? indigo : ink2}>
            {w}
          </text>
        </g>
      ))}
    </svg>
  )
}

function RulesLab() {
  const [s, setS] = useState(0.15)
  const [c, setC] = useState(0.6)
  const n = mineRules(s, c).length
  return (
    <Figure2D
      read={<><Read k="rules found" v={n} tone="signal" /><Read k="min support" v={`${Math.round(s * 100)}%`} /><Read k="min confidence" v={`${Math.round(c * 100)}%`} /></>}
      controls={
        <ControlBar label="Rule thresholds">
          <Slider label="Minimum support" value={s} min={0.05} max={0.4} step={0.05} onChange={setS} format={(v) => `${Math.round(v * 100)}%`} />
          <Slider label="Minimum confidence" value={c} min={0.3} max={1} step={0.05} onChange={setC} format={(v) => `${Math.round(v * 100)}%`} />
        </ControlBar>
      }
    >
      <RulesFig minS={s} minC={c} />
    </Figure2D>
  )
}

export default function DataMining() {
  const steps: Step[] = [
    {
      title: 'Mining for patterns',
      caption: 'Twenty baskets and the rules hiding in them',
      body: (
        <>
          <p>
            <strong>Data mining</strong> means searching large amounts of data for patterns nobody asked about in advance. The book sets out nine techniques. Several you’ve met already in other lessons; this one draws three that haven’t had their own figure yet, and maps the rest.
          </p>
          <p>
            First, <strong>association rules</strong>: “people who buy X also buy Y”. The rules on the right were found in the twenty baskets on the left.
          </p>
        </>
      ),
    },
    {
      title: 'Support, confidence and lift',
      caption: 'bread → butter, measured three ways',
      body: (
        <>
          <p>Three numbers judge a rule such as <em>bread → butter</em>:</p>
          <ul>
            <li>
              <strong>Support</strong>: how often bread and butter appear together, out of all baskets (the blue rows).
            </li>
            <li>
              <strong>Confidence</strong>: of the baskets with bread, how many also have butter.
            </li>
            <li>
              <strong>Lift</strong>: how much more likely butter is when bread is there than in general. Above 1 means a real connection.
            </li>
          </ul>
          <Aside>A rule with high confidence but lift near 1 is often just a popular item, like milk, turning up everywhere.</Aside>
        </>
      ),
    },
    {
      title: 'Anomaly detection',
      caption: 'Two days far outside the usual range',
      body: (
        <>
          <p>
            <strong>Anomaly detection</strong> finds the points that don’t fit. A simple method: measure how far each day is from the average in standard deviations, its <strong>z-score</strong>, and flag anything beyond 3.
          </p>
          <p>Here a spike and a slump stand out. One might be a festival sale; the other a website outage. The method finds them; a person explains them.</p>
        </>
      ),
    },
    {
      title: 'Sequence patterns',
      caption: 'Page to page: the most travelled paths',
      body: (
        <>
          <p>
            Order matters in some data: pages visited, songs played, steps in a process. <strong>Sequence mining</strong> counts which steps follow which. Thicker lines are more common moves.
          </p>
          <p>A shop would look for where the path breaks off: visitors who reach a product page and go back home are a lost sale worth understanding.</p>
        </>
      ),
    },
    {
      title: 'The rest of the toolkit',
      caption: 'Where each technique lives in Manifold',
      body: (
        <>
          <p>Classification, regression, clustering and neural networks all count as data mining techniques too, and each has its own lesson. Use this table to find them, and match it against the book’s list of nine.</p>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Tune the rule miner',
      body: (
        <>
          <p>Lower the minimum support to find rarer rules, and raise the confidence to keep only strong ones. Which rules survive almost any setting?</p>
          <Try>Find the rice → dal rule. It’s rare overall but very confident: a small, loyal group of shoppers.</Try>
        </>
      ),
    },
  ]
  const stage = (active: number) => {
    if (active === 0) return <Figure2D read={<Read k="technique" v="association rules" />}><RulesFig minS={0.15} minC={0.6} /></Figure2D>
    if (active === 1) return <Figure2D read={<Read k="rule" v="bread → butter" />}><RulesFig minS={0.15} minC={0.6} focus /></Figure2D>
    if (active === 2) return <Figure2D read={<Read k="technique" v="anomaly detection" />}><AnomalyFig /></Figure2D>
    if (active === 3) return <Figure2D read={<Read k="technique" v="sequence patterns" />}><SequenceFig /></Figure2D>
    if (active === 4) return <Figure2D read={<Read k="techniques" v="mapped to lessons" />}><MapFig /></Figure2D>
    return <RulesLab />
  }
  return (
    <ChapterShell
      id="data-mining"
      steps={steps}
      stage={stage}
      hint="Scroll through the techniques"
      takeaways={[
        'Data mining searches data for patterns that weren’t asked about in advance.',
        'Association rules (X → Y) are judged by support, confidence and lift.',
        'Anomaly detection flags points far from the usual pattern; a person must explain them.',
        'Sequence mining finds common orders of events, such as paths through a website.',
        'Classification, regression, clustering and neural networks are data mining techniques too.',
      ]}
      checks={[
        {
          question: 'A rule has confidence 90% but lift 1.0. What does that suggest?',
          options: ['A strong hidden connection', 'The second item is simply popular everywhere', 'The data is wrong'],
          answer: 1,
          explain: 'Lift 1 means the first item doesn’t change how likely the second is.',
        },
        {
          question: 'A day’s orders have a z-score of 4.2. What is the sensible next step?',
          options: ['Delete the day from the data', 'Find out what happened that day', 'Ignore it'],
          answer: 1,
          explain: 'An anomaly is a question to answer: a sale, an outage, a data error.',
        },
      ]}
      exercises={[<>By hand, compute the support and confidence of tea → biscuits from the twenty baskets.</>]}
    />
  )
}
