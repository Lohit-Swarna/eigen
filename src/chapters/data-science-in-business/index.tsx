import { useMemo, useState } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Slider } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { Axes, scale } from '../../components/charts'
import { indigo, ink, ink2, ink3, rule, vermilion } from '../../lib/palette'
import { rng } from '../../lib/tree'

// 200 subscribers with a model's churn risk and what actually happened.
const CUSTOMERS = (() => {
  const r = rng(12)
  return Array.from({ length: 200 }, () => {
    const latent = r()
    const risk = Math.min(0.99, Math.max(0.01, latent * 0.8 + (r() - 0.5) * 0.35 + 0.1))
    return { risk, left: r() < latent ** 2 * 0.9 }
  }).sort((a, b) => b.risk - a.risk)
})()
const ACCEPT = 0.5

function profitAt(n: number, cost: number, value: number) {
  let p = 0
  for (let i = 0; i < n; i++) p += (CUSTOMERS[i].left ? ACCEPT * value : 0) - cost
  return p
}

function Business({ show, t, cost, value }: { show: 'plain' | 'risk' | 'threshold' | 'profit'; t: number; cost: number; value: number }) {
  const n = CUSTOMERS.filter((c) => c.risk >= t).length
  const curve = useMemo(() => Array.from({ length: 201 }, (_, k) => profitAt(k, cost, value)), [cost, value])
  const best = curve.indexOf(Math.max(...curve))
  const bw = 600 / 200
  const box = { x: 70, y: 200, w: 560, h: 170 }
  const lo = Math.min(...curve, 0)
  const hi = Math.max(...curve, 1)
  const x = scale(0, 200, box.x, box.x + box.w)
  const y = scale(lo, hi, box.y + box.h, box.y)
  const caught = CUSTOMERS.slice(0, n).filter((c) => c.left).length
  return (
    <svg viewBox="0 0 680 410" role="img" aria-label="Customers ranked by churn risk, with the profit from contacting the riskiest">
      <text x={40} y={22} fontSize={12} fill={ink2}>
        {show === 'plain' ? '200 subscribers' : '200 subscribers, highest predicted risk on the left'}
      </text>
      {CUSTOMERS.map((c, i) => {
        const h = show === 'plain' ? 40 : 14 + c.risk * 90
        const on = show !== 'plain' && show !== 'risk' && i < n
        return <rect key={i} x={40 + i * bw} y={130 - h} width={bw - 0.6} height={h} fill={show === 'plain' ? ink3 : c.left ? vermilion : ink2} fillOpacity={show === 'plain' ? 0.5 : on ? 1 : 0.45} className="anim" />
      })}
      {show !== 'plain' && (
        <text x={40} y={148} fontSize={11} fill={ink3}>
          red: actually left within three months · grey: stayed
        </text>
      )}
      {(show === 'threshold' || show === 'profit') && (
        <g>
          <line x1={40 + n * bw} x2={40 + n * bw} y1={30} y2={140} stroke={ink} strokeWidth={1.4} className="anim" />
          <text x={40 + n * bw + 6} y={40} fontSize={12} fill={ink} className="mono">
            contact {n} (risk ≥ {t.toFixed(2)})
          </text>
        </g>
      )}
      {show === 'profit' && (
        <g className="fade">
          <Axes box={box} x={x} y={y} xTicks={[0, 50, 100, 150, 200]} yTicks={[lo, 0, hi].map((v) => Math.round(v / 1000) * 1000).filter((v, i, a) => a.indexOf(v) === i)} xLabel="customers contacted, riskiest first" yLabel="profit (₹)" yFmt={(v) => (v / 1000).toFixed(0) + 'k'} />
          <line x1={box.x} x2={box.x + box.w} y1={y(0)} y2={y(0)} stroke={rule} />
          <path d={curve.map((v, k) => `${k ? 'L' : 'M'}${x(k)},${y(v)}`).join('')} fill="none" stroke={indigo} strokeWidth={1.6} />
          <circle cx={x(best)} cy={y(curve[best])} r={4} fill={ink} />
          <text x={x(best)} y={y(curve[best]) - 10} textAnchor="middle" fontSize={11} fill={ink} className="mono">
            best: {best}
          </text>
          <circle cx={x(n)} cy={y(curve[n])} r={6} fill={vermilion} className="anim" />
        </g>
      )}
      {show === 'threshold' && (
        <text x={40} y={200} fontSize={14} fill={ink} className="serif fade" fontStyle="italic">
          Of the {n} contacted, {caught} would really have left. The other {n - caught} get an offer they didn’t need.
        </text>
      )}
    </svg>
  )
}

function Scene({ show, t = 0.5, cost = 100, value = 1000, interactive }: { show: 'plain' | 'risk' | 'threshold' | 'profit'; t?: number; cost?: number; value?: number; interactive?: boolean }) {
  const [tt, setT] = useState(t)
  const [cc, setC] = useState(cost)
  const [vv, setV] = useState(value)
  const T = interactive ? tt : t
  const C = interactive ? cc : cost
  const V = interactive ? vv : value
  const n = CUSTOMERS.filter((c) => c.risk >= T).length
  return (
    <Figure2D
      read={
        show === 'profit' ? (
          <>
            <Read k="offer costs" v={`₹${C}`} />
            <Read k="a saved customer is worth" v={`₹${V}`} />
            <Read k="profit" v={`₹${Math.round(profitAt(n, C, V)).toLocaleString('en-IN')}`} tone="signal" />
          </>
        ) : (
          <Read k="customers" v={200} />
        )
      }
      controls={
        interactive && (
          <ControlBar label="Campaign">
            <Slider label="Risk threshold" value={tt} min={0.05} max={0.95} step={0.01} onChange={setT} format={(v) => v.toFixed(2)} />
            <Slider label="Cost per offer (₹)" value={cc} min={20} max={500} step={10} onChange={setC} />
            <Slider label="Value of a saved customer (₹)" value={vv} min={200} max={3000} step={100} onChange={setV} />
          </ControlBar>
        )
      }
    >
      <Business show={show} t={T} cost={C} value={V} />
    </Figure2D>
  )
}

export default function DataScienceInBusiness() {
  const steps: Step[] = [
    {
      title: 'A business question',
      caption: 'Two hundred subscribers; some will leave',
      body: (
        <>
          <p>
            A streaming service loses some subscribers every month. It can send a discount to customers it fears will leave, but every discount costs money, including the ones sent to people who would have stayed anyway.
          </p>
          <p>
            The business question isn’t “who will leave?” but <em>“whom should we send the offer to, to make the most money?”</em> Data science in business means keeping that second question in view.
          </p>
        </>
      ),
    },
    {
      title: 'A model ranks the risk',
      caption: 'Customers sorted by predicted risk of leaving',
      body: (
        <>
          <p>
            A model trained on past customers gives each current customer a <strong>risk score</strong> between 0 and 1. Sorted by score, the bars show the ranking; red marks the customers who, as it turned out, did leave.
          </p>
          <p>The model is useful but not perfect: red bars bunch up on the left, yet some high-risk customers stayed and some low-risk ones left.</p>
        </>
      ),
    },
    {
      title: 'Choosing a threshold',
      caption: 'Everyone left of the line gets an offer',
      body: (
        <>
          <p>To act, pick a <strong>threshold</strong>: contact everyone whose risk is at least that high. A threshold is a business decision, not a property of the model.</p>
          <p>A low threshold catches more of the leavers but sends many wasted offers. A high one wastes little but lets most leavers go.</p>
        </>
      ),
    },
    {
      title: 'Putting money on it',
      caption: 'Profit for every possible cut-off',
      body: (
        <>
          <p>
            Give each outcome a value. Here an offer costs ₹100, half the would-be leavers accept it, and a saved customer is worth ₹1,000. Now every threshold has a profit, and the curve shows them all.
          </p>
          <p>The red dot is our threshold of 0.5; the black dot is the best one. Contacting no one saves nobody, and contacting everyone earns much less than the best cut-off, because most offers go to people who were staying anyway.</p>
          <Try>Notice the curve rises steeply, flattens, then falls. Each extra customer contacted is worth less than the one before.</Try>
        </>
      ),
    },
    {
      title: 'Costs change the answer',
      caption: 'A dearer offer moves the best cut-off',
      body: (
        <>
          <p>Raise the offer’s cost to ₹300 and the best threshold moves: it now pays to contact only the very riskiest customers.</p>
          <Aside>The same model gives different decisions under different costs. That’s why data scientists work with the people who know the numbers of the business.</Aside>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Set the threshold and the costs',
      body: <p>Drag the threshold to find the best profit, then change the offer’s cost and the value of a saved customer and find it again. How high must the offer’s cost go before contacting anyone loses money?</p>,
    },
  ]
  const stage = (active: number) => {
    if (active === 0) return <Scene show="plain" />
    if (active === 1) return <Scene show="risk" />
    if (active === 2) return <Scene show="threshold" />
    if (active === 3) return <Scene show="profit" />
    if (active === 4) return <Scene show="profit" cost={300} />
    return <Scene show="profit" interactive />
  }
  return (
    <ChapterShell
      id="data-science-in-business"
      steps={steps}
      stage={stage}
      hint="Scroll, then set the costs"
      takeaways={[
        'Business data science starts from a decision, not from a model.',
        'A model’s score ranks cases; a threshold turns the ranking into an action.',
        'Putting money on each outcome turns every threshold into a profit you can compare.',
        'Change the costs and the best decision changes, even with the same model.',
      ]}
      checks={[
        {
          question: 'Offers get much cheaper. What happens to the best threshold?',
          options: ['It goes up: contact fewer', 'It goes down: contact more', 'It stays the same'],
          answer: 1,
          explain: 'Cheaper offers make it worth reaching further down the risk ranking.',
        },
        {
          question: 'Who should usually set the cost of a wasted offer?',
          options: ['The model', 'People who know the business’s numbers', 'Whoever wrote the code'],
          answer: 1,
          explain: 'Costs and values come from the business, not from the data.',
        },
      ]}
      exercises={[<>Describe a decision at a business you know that could be framed the same way: a score, a threshold and a cost for each kind of mistake.</>]}
    />
  )
}
