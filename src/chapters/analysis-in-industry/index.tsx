import { useState } from 'react'
import { Aside, ChapterShell, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { Axes, Note, scale } from '../../components/charts'
import { indigo, ink, ink2, paper3, vermilion } from '../../lib/palette'
import { rng } from '../../lib/tree'

const BOX = { x: 70, y: 50, w: 560, h: 250 }

// Retail: how often pairs of items share a basket (of 500 baskets)
const ITEMS = ['bread', 'milk', 'eggs', 'butter', 'tea', 'rice']
const PAIRS: number[][] = [
  [0, 120, 64, 96, 18, 9],
  [120, 0, 71, 40, 88, 12],
  [64, 71, 0, 22, 14, 10],
  [96, 40, 22, 0, 11, 6],
  [18, 88, 14, 11, 0, 31],
  [9, 12, 10, 6, 31, 0],
]
function Retail() {
  const c = 46
  const max = 120
  return (
    <svg viewBox="0 0 700 380" role="img" aria-label="Grid of how often pairs of grocery items are bought together">
      <text x={160} y={30} fontSize={14} fill={ink} fontWeight={600}>
        Baskets holding both items, out of 500
      </text>
      {ITEMS.map((n, i) => (
        <g key={n}>
          <text x={150} y={72 + i * c} textAnchor="end" fontSize={12} fill={ink2}>
            {n}
          </text>
          <text x={183 + i * c} y={52} textAnchor="middle" fontSize={12} fill={ink2}>
            {n}
          </text>
          {PAIRS[i].map((v, j) => (
            <g key={j}>
              <rect x={160 + j * c} y={52 + 6 + i * c - 4} width={c - 2} height={c - 2} fill={i === j ? paper3 : indigo} fillOpacity={i === j ? 1 : 0.08 + (v / max) * 0.8} className="fade" style={{ animationDelay: `${(i + j) * 0.04}s` }} />
              {i !== j && (
                <text x={160 + j * c + c / 2 - 1} y={52 + 6 + i * c + c / 2 - 1} textAnchor="middle" fontSize={11} fill={v > 70 ? '#faf8f3' : ink} className="mono">
                  {v}
                </text>
              )}
            </g>
          ))}
        </g>
      ))}
      {[
        [0, 1],
        [0, 3],
        [1, 4],
      ].map(([i, j]) => (
        <rect key={`${i}${j}`} x={160 + j * c} y={54 + i * c} width={c - 2} height={c - 2} fill="none" stroke={vermilion} strokeWidth={2} className="fade" style={{ animationDelay: '.6s' }} />
      ))}
      <text x={160} y={350} fontSize={13} fill={ink} className="serif" fontStyle="italic">
        Strongest pairs: bread and milk (120), bread and butter (96), milk and tea (88).
      </text>
    </svg>
  )
}

// Healthcare: average wait by hour of arrival at a clinic
const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
const WAIT = [12, 28, 41, 37, 22, 18, 24, 33, 29, 15]
function Clinic() {
  const x = scale(8, 17, BOX.x + 10, BOX.x + BOX.w - 10)
  const y = scale(0, 50, BOX.y + BOX.h, BOX.y)
  const path = WAIT.map((w, i) => `${i ? 'L' : 'M'}${x(HOURS[i])},${y(w)}`).join('')
  return (
    <svg viewBox="0 0 700 380" role="img" aria-label="Average clinic waiting time by hour of arrival, peaking at 10 am">
      <text x={BOX.x} y={28} fontSize={14} fill={ink} fontWeight={600}>
        Average wait by arrival time (minutes)
      </text>
      <Axes box={BOX} x={x} y={y} xTicks={HOURS} yTicks={[0, 10, 20, 30, 40, 50]} xFmt={(h) => (h > 12 ? h - 12 : h) + (h >= 12 ? 'pm' : 'am')} xLabel="arrival" />
      <rect x={x(9.5)} width={x(11.5) - x(9.5)} y={BOX.y} height={BOX.h} fill={vermilion} fillOpacity={0.07} />
      <path d={path} fill="none" stroke={ink} strokeWidth={1.8} className="draw" style={{ ['--len' as string]: 900 }} />
      {WAIT.map((w, i) => (
        <circle key={i} cx={x(HOURS[i])} cy={y(w)} r={3.5} fill={w > 35 ? vermilion : ink} />
      ))}
      <Note x={x(10)} y={y(41)} dx={60} dy={-14} color={vermilion}>
        mid-morning queue
      </Note>
    </svg>
  )
}

// Banking: card payments by hour and amount, with unusual ones flagged
const PAY = (() => {
  const r = rng(17)
  const out = Array.from({ length: 90 }, () => {
    const h = 8 + r() * 14
    return { h, a: Math.exp(2.6 + r() * 1.8 + (h > 18 ? 0.3 : 0)), odd: false }
  })
  out.push({ h: 3.2, a: 410, odd: true }, { h: 2.4, a: 380, odd: true }, { h: 14, a: 620, odd: true })
  return out
})()
function Bank() {
  const x = scale(0, 24, BOX.x, BOX.x + BOX.w)
  const y = scale(0, 700, BOX.y + BOX.h, BOX.y)
  return (
    <svg viewBox="0 0 700 380" role="img" aria-label="Card payments by hour and amount, three unusual ones ringed">
      <text x={BOX.x} y={28} fontSize={14} fill={ink} fontWeight={600}>
        One customer’s card payments, last three months
      </text>
      <Axes box={BOX} x={x} y={y} xTicks={[0, 6, 12, 18, 24]} yTicks={[0, 200, 400, 600]} xFmt={(h) => `${h}:00`} xLabel="time of day" yLabel="amount" />
      {PAY.map((p, i) => (
        <g key={i}>
          <circle cx={x(p.h)} cy={y(p.a)} r={3.4} fill={p.odd ? vermilion : indigo} fillOpacity={p.odd ? 1 : 0.6} />
          {p.odd && <circle cx={x(p.h)} cy={y(p.a)} r={11} fill="none" stroke={vermilion} className="fade" style={{ animationDelay: '.5s' }} />}
        </g>
      ))}
      <Note x={x(3.2)} y={y(410)} dx={40} dy={-40} color={vermilion}>
        large, and at night: worth a check
      </Note>
    </svg>
  )
}

// Transport: riders per hour, weekday vs Sunday
const RIDERS_WK = [80, 420, 610, 380, 220, 200, 240, 230, 260, 450, 640, 410, 210, 120]
const RIDERS_SU = [30, 60, 110, 170, 230, 260, 270, 280, 270, 250, 210, 170, 110, 70]
function Transit() {
  const x = scale(6, 19, BOX.x + 10, BOX.x + BOX.w - 10)
  const y = scale(0, 700, BOX.y + BOX.h, BOX.y)
  const path = (v: number[]) => v.map((t, i) => `${i ? 'L' : 'M'}${x(6 + i)},${y(t)}`).join('')
  return (
    <svg viewBox="0 0 700 380" role="img" aria-label="Bus riders per hour on weekdays and Sundays">
      <text x={BOX.x} y={28} fontSize={14} fill={ink} fontWeight={600}>
        Riders per hour on one bus route
      </text>
      <Axes box={BOX} x={x} y={y} xTicks={[6, 8, 10, 12, 14, 16, 18]} yTicks={[0, 200, 400, 600]} xFmt={(h) => `${h}:00`} xLabel="hour" />
      <path d={path(RIDERS_WK)} fill="none" stroke={ink} strokeWidth={1.8} className="draw" style={{ ['--len' as string]: 1100 }} />
      <path d={path(RIDERS_SU)} fill="none" stroke={indigo} strokeWidth={1.8} strokeDasharray="5 4" />
      <text x={x(8) + 8} y={y(610) - 8} fontSize={12} fill={ink}>
        weekday
      </text>
      <text x={x(13)} y={y(270) - 10} fontSize={12} fill={indigo}>
        Sunday
      </text>
      <Note x={x(16)} y={y(640)} dx={50} dy={-6} color={vermilion}>
        two peaks: commuting
      </Note>
    </svg>
  )
}

const CASES = [
  { id: 'retail', label: 'Retail', q: 'Which items are bought together?', m: 'Count pairs across baskets', d: 'Shelve butter beside bread; bundle tea with milk', Fig: Retail },
  { id: 'health', label: 'Healthcare', q: 'When do patients wait longest?', m: 'Average waits by hour of arrival', d: 'Add a doctor from 9:30 to 11:30', Fig: Clinic },
  { id: 'bank', label: 'Banking', q: 'Which payments look unusual?', m: 'Compare each payment with the customer’s pattern', d: 'Ask the customer to confirm, don’t block outright', Fig: Bank },
  { id: 'transport', label: 'Transport', q: 'When do we need more buses?', m: 'Riders per hour, weekdays against Sundays', d: 'More buses at commuting peaks; fewer, steadier ones on Sundays', Fig: Transit },
] as const

function Case({ i }: { i: number }) {
  const c = CASES[i]
  return (
    <Figure2D read={<><Read k="question" v={c.q} /><Read k="decision" v={c.d} tone="signal" /></>}>
      <c.Fig />
    </Figure2D>
  )
}

function Lab() {
  const [id, setId] = useState<(typeof CASES)[number]['id']>('retail')
  const i = CASES.findIndex((c) => c.id === id)
  const c = CASES[i]
  return (
    <Figure2D
      read={
        <>
          <Read k="question" v={c.q} />
          <Read k="method" v={c.m} />
          <Read k="decision" v={c.d} tone="signal" />
        </>
      }
      controls={
        <ControlBar label="Industry">
          <Segmented label="Industry" value={id} options={CASES.map((x) => ({ value: x.id, label: x.label }))} onChange={setId} />
        </ControlBar>
      }
    >
      <c.Fig key={id} />
    </Figure2D>
  )
}

export default function AnalysisInIndustry() {
  const steps: Step[] = [
    {
      title: 'Retail: what goes in the same basket',
      caption: 'Pairs of items counted across 500 baskets',
      body: (
        <>
          <p>
            The book walks through a range of industries that use data analysis. This lesson takes four of them and shows one worked question from each, from the question to the decision. The data is made up for teaching, but the methods are the real ones.
          </p>
          <p>
            A supermarket counts how often each pair of items appears in the same basket. Dark cells are strong pairs. Bread goes with milk and with butter; tea goes with milk. That suggests where to place shelves and which items to offer together.
          </p>
        </>
      ),
    },
    {
      title: 'Healthcare: when the queue builds',
      caption: 'Average wait by time of arrival',
      body: (
        <>
          <p>
            A clinic logs when each patient arrives and when they’re seen. Averaging the waits by hour shows a clear mid-morning peak, with a smaller one mid-afternoon.
          </p>
          <p>The decision follows directly: add a doctor from 9:30 to 11:30. Next month’s data then shows whether it worked, which is how analysis becomes a loop rather than a single report.</p>
        </>
      ),
    },
    {
      title: 'Banking: spotting the unusual',
      caption: 'Three payments that don’t fit the pattern',
      body: (
        <>
          <p>
            A bank looks at each customer’s usual pattern: when they pay and how much. Payments far from that pattern, like large ones in the middle of the night, are flagged.
          </p>
          <p>A flag is a reason to check, not proof of fraud. Asking the customer to confirm keeps honest unusual payments from being blocked.</p>
          <Aside>This is anomaly detection, one of the data mining techniques in Book IV.</Aside>
        </>
      ),
    },
    {
      title: 'Transport: planning around peaks',
      caption: 'Weekdays have two peaks; Sundays have one hump',
      body: (
        <>
          <p>
            A bus operator counts riders per hour. Weekdays show two sharp commuting peaks; Sundays show a gentle hump around midday. One timetable for every day would be wrong for both.
          </p>
          <p>The decision: more buses at the peaks on weekdays, an even service on Sundays.</p>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Question, method, decision',
      body: <p>Switch between the four cases and read each one as three lines: the question, the method, and the decision it led to. Then try writing the same three lines for a business you know, like a canteen or a bookshop.</p>,
    },
  ]
  const stage = (active: number) => (active < 4 ? <Case key={active} i={active} /> : <Lab />)
  return (
    <ChapterShell
      id="analysis-in-industry"
      steps={steps}
      stage={stage}
      hint="Scroll through four industries"
      takeaways={[
        'The same few moves (count, group, average, compare) answer questions in very different industries.',
        'Every case runs from a question, through a method, to a decision someone can make.',
        'An unusual data point is a reason to check, not a conclusion.',
        'Analysis is a loop: the next round of data shows whether the decision worked.',
      ]}
      checks={[
        {
          question: 'A bank’s analysis flags a large payment at 3 am. What is the most sensible action?',
          options: ['Block the card immediately', 'Ask the customer to confirm the payment', 'Ignore it, most payments are fine'],
          answer: 1,
          explain: 'A flag means “check”. Confirming with the customer catches fraud without punishing honest payments.',
        },
        {
          question: 'After adding a doctor at the busiest hours, what should the clinic do next?',
          options: ['Nothing, the problem is solved', 'Look at next month’s waits to see if it worked', 'Remove the extra doctor'],
          answer: 1,
          explain: 'New data tells you whether the decision helped.',
        },
      ]}
      exercises={[<>Pick a business near you and write one question, the data that would answer it, and a decision it might lead to.</>]}
    />
  )
}
