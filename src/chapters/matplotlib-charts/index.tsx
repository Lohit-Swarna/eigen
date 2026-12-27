import { useState } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented, Slider } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { Axes, scale, ticks } from '../../components/charts'
import { CodeBlock } from '../../components/python/highlight'
import { indigo, ink, ink2, ink3, ochre, vermilion } from '../../lib/palette'
import { rng } from '../../lib/tree'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const CITY_A = [24, 26, 29, 32, 34, 33, 31, 31, 30, 28, 26, 24]
const CITY_B = [12, 14, 18, 23, 27, 30, 31, 30, 27, 22, 17, 13]
const FRUIT = [
  ['mango', 64],
  ['banana', 48],
  ['apple', 35],
  ['guava', 22],
  ['grapes', 17],
] as const
const STUDY = (() => {
  const r = rng(21)
  return Array.from({ length: 40 }, () => {
    const h = r() * 9 + 0.5
    return { h, s: Math.max(20, Math.min(99, 42 + 5.2 * h + (r() + r() + r() - 1.5) * 16)) }
  })
})()
const SCORES = (() => {
  const r = rng(3)
  return Array.from({ length: 240 }, () => Math.max(5, Math.min(99, 64 + (r() + r() + r() + r() - 2) * 26)))
})()

const BOX = { x: 70, y: 40, w: 560, h: 260 }

function LineChart({ anatomy }: { anatomy?: boolean }) {
  const x = scale(0, 11, BOX.x + 10, BOX.x + BOX.w - 10)
  const y = scale(10, 36, BOX.y + BOX.h, BOX.y)
  const path = (v: number[]) => v.map((t, i) => `${i ? 'L' : 'M'}${x(i)},${y(t)}`).join('')
  return (
    <svg viewBox="0 0 700 384" role="img" aria-label="Line chart of monthly temperatures in two cities">
      {anatomy && <rect x={6} y={6} width={688} height={368} fill="none" stroke={ink3} strokeDasharray="3 3" />}
      <text x={BOX.x} y={22} fontSize={14} fill={ink} fontWeight={600}>
        Average temperature by month
      </text>
      <Axes box={BOX} x={x} y={y} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={[10, 20, 30]} xFmt={(i) => MONTHS[i]} yLabel="" xLabel="month" />
      <text x={BOX.x - 50} y={BOX.y + BOX.h / 2} fontSize={12} fill={ink2} transform={`rotate(-90 ${BOX.x - 50} ${BOX.y + BOX.h / 2})`} textAnchor="middle">
        °C
      </text>
      <path d={path(CITY_A)} fill="none" stroke={vermilion} strokeWidth={1.8} className="draw" style={{ ['--len' as string]: 800 }} />
      <path d={path(CITY_B)} fill="none" stroke={indigo} strokeWidth={1.8} className="draw" style={{ ['--len' as string]: 800, animationDelay: '0.3s' }} />
      <g transform={`translate(${BOX.x + BOX.w - 120}, ${BOX.y + BOX.h - 52})`}>
        <rect width={116} height={44} fill="#faf8f3" stroke={anatomy ? ink : 'none'} />
        <line x1={8} x2={26} y1={15} y2={15} stroke={vermilion} strokeWidth={2} />
        <text x={32} y={19} fontSize={12} fill={ink}>
          coastal city
        </text>
        <line x1={8} x2={26} y1={32} y2={32} stroke={indigo} strokeWidth={2} />
        <text x={32} y={36} fontSize={12} fill={ink}>
          inland city
        </text>
      </g>
      {anatomy && (
        <g className="fade">
          {[
            [BOX.x + 236, 17],
            [x(5.5), y(13)],
            [x(2), BOX.y + BOX.h + 16],
            [BOX.x + BOX.w - 128, BOX.y + BOX.h - 46],
            [14, 14],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={9} fill={vermilion} />
              <text x={cx} y={cy + 4} textAnchor="middle" fontSize={11} fill="#faf8f3" className="mono">
                {i + 1}
              </text>
            </g>
          ))}
          <text x={BOX.x} y={372} fontSize={12} fill={ink2}>
            1 title · 2 axes, the plotting area · 3 ticks and labels · 4 legend · 5 figure, the whole canvas
          </text>
        </g>
      )}
    </svg>
  )
}

function BarChart() {
  const bw = 72
  const x = (i: number) => BOX.x + 30 + i * 108
  const y = scale(0, 70, BOX.y + BOX.h, BOX.y)
  return (
    <svg viewBox="0 0 700 380" role="img" aria-label="Bar chart of fruit sold in a week">
      <text x={BOX.x} y={22} fontSize={14} fill={ink} fontWeight={600}>
        Fruit sold this week (kg)
      </text>
      <Axes box={BOX} x={() => 0} y={y} yTicks={[0, 20, 40, 60]} />
      {FRUIT.map(([n, v], i) => (
        <g key={n}>
          <rect x={x(i)} width={bw} y={y(v)} height={BOX.y + BOX.h - y(v)} fill={i === 0 ? ochre : ink2} fillOpacity={i === 0 ? 0.9 : 0.75} style={{ transformOrigin: `0 ${BOX.y + BOX.h}px`, animation: `grow-y .8s cubic-bezier(.2,.7,.2,1) ${i * 0.08}s both` }} />
          <text x={x(i) + bw / 2} y={BOX.y + BOX.h + 18} textAnchor="middle" fontSize={12} fill={ink2}>
            {n}
          </text>
          <text x={x(i) + bw / 2} y={y(v) - 6} textAnchor="middle" fontSize={12} fill={ink} className="mono fade">
            {v}
          </text>
        </g>
      ))}
    </svg>
  )
}

function ScatterChart() {
  const x = scale(0, 10, BOX.x, BOX.x + BOX.w)
  const y = scale(20, 100, BOX.y + BOX.h, BOX.y)
  return (
    <svg viewBox="0 0 700 380" role="img" aria-label="Scatter plot of hours studied against exam score">
      <text x={BOX.x} y={22} fontSize={14} fill={ink} fontWeight={600}>
        Hours studied and exam score, 40 students
      </text>
      <Axes box={BOX} x={x} y={y} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={[20, 40, 60, 80, 100]} xLabel="hours studied" yLabel="score" />
      {STUDY.map((p, i) => (
        <circle key={i} cx={x(p.h)} cy={y(p.s)} r={4.2} fill={indigo} fillOpacity={0.75} className="fade" style={{ animationDelay: `${i * 0.02}s` }} />
      ))}
    </svg>
  )
}

function Histogram({ bins }: { bins: number }) {
  const lo = 0
  const hi = 100
  const counts = Array(bins).fill(0)
  for (const v of SCORES) counts[Math.min(bins - 1, Math.floor(((v - lo) / (hi - lo)) * bins))]++
  const top = Math.max(...counts)
  const x = scale(lo, hi, BOX.x, BOX.x + BOX.w)
  const y = scale(0, top * 1.1, BOX.y + BOX.h, BOX.y)
  const w = BOX.w / bins
  return (
    <svg viewBox="0 0 700 380" role="img" aria-label={`Histogram of 240 exam scores in ${bins} bins`}>
      <text x={BOX.x} y={22} fontSize={14} fill={ink} fontWeight={600}>
        240 exam scores, {bins} bins
      </text>
      <Axes box={BOX} x={x} y={y} xTicks={[0, 20, 40, 60, 80, 100]} yTicks={ticks(0, top * 1.1, 4)} xLabel="score" yLabel="students" />
      {counts.map((c, i) => (
        <rect key={i} className="anim" x={BOX.x + i * w + 0.5} width={Math.max(0.5, w - 1)} y={y(c)} height={BOX.y + BOX.h - y(c)} fill={indigo} fillOpacity={0.7} />
      ))}
    </svg>
  )
}

const KINDS = ['line', 'bar', 'scatter', 'hist'] as const
type Kind = (typeof KINDS)[number]
const CODE: Record<Kind, (b: number) => string> = {
  line: () => `import matplotlib.pyplot as plt\n\nplt.plot(months, coastal, label="coastal city")\nplt.plot(months, inland, label="inland city")\nplt.title("Average temperature by month")\nplt.ylabel("°C")\nplt.legend()\nplt.show()`,
  bar: () => `plt.bar(fruit, kilos)\nplt.title("Fruit sold this week (kg)")\nplt.show()`,
  scatter: () => `plt.scatter(hours, scores)\nplt.xlabel("hours studied")\nplt.ylabel("score")\nplt.show()`,
  hist: (b) => `plt.hist(scores, bins=${b})\nplt.xlabel("score")\nplt.ylabel("students")\nplt.show()`,
}

function Chart({ kind, bins = 10, anatomy }: { kind: Kind; bins?: number; anatomy?: boolean }) {
  if (kind === 'line') return <LineChart anatomy={anatomy} />
  if (kind === 'bar') return <BarChart />
  if (kind === 'scatter') return <ScatterChart />
  return <Histogram bins={bins} />
}

function Lab() {
  const [kind, setKind] = useState<Kind>('hist')
  const [bins, setBins] = useState(10)
  return (
    <Figure2D
      read={<Read k="plt" v={kind === 'line' ? 'plot' : kind} />}
      controls={
        <ControlBar label="Chart">
          <Segmented label="Chart type" value={kind} options={KINDS.map((k) => ({ value: k, label: k === 'hist' ? 'histogram' : k }))} onChange={setKind} />
          {kind === 'hist' && <Slider label="Bins" value={bins} min={3} max={40} step={1} onChange={setBins} />}
        </ControlBar>
      }
    >
      <div style={{ display: 'grid', gridTemplateRows: '1fr auto', height: '100%', width: '100%', gap: 8 }}>
        <div style={{ minHeight: 0 }}>
          <Chart kind={kind} bins={bins} />
        </div>
        <CodeBlock code={CODE[kind](bins)} />
      </div>
    </Figure2D>
  )
}

export default function MatplotlibCharts() {
  const steps: Step[] = [
    {
      title: 'The parts of a chart',
      caption: 'Figure, axes, title, ticks and legend',
      body: (
        <>
          <p>
            <strong>Matplotlib</strong> is Python’s standard charting library. It draws onto a <strong>figure</strong>, the whole canvas, which holds one or more <strong>axes</strong>, the areas where data is plotted. Titles, tick labels and a legend explain what you’re looking at.
          </p>
          <p>Knowing these names matters because every Matplotlib function changes one of them.</p>
          <Aside>Matplotlib’s defaults look plainer than this page. Every part is adjustable, and libraries such as Seaborn add styles on top.</Aside>
        </>
      ),
    },
    {
      title: 'Lines show change over time',
      caption: 'Two cities across a year',
      body: (
        <>
          <p>
            Use a <strong>line chart</strong> when the horizontal axis is ordered, usually time. The line invites the eye to follow the trend: the inland city swings much further between seasons than the coastal one.
          </p>
          <CodeBlock code={CODE.line(0)} />
        </>
      ),
    },
    {
      title: 'Bars compare categories',
      caption: 'Fruit sold, longest bar first',
      body: (
        <>
          <p>
            Use a <strong>bar chart</strong> to compare amounts across categories that have no natural order. Bars should start at zero, because the eye compares their lengths.
          </p>
          <p>Sorting the bars by size, as here, makes the ranking readable at once.</p>
          <CodeBlock code={CODE.bar(0)} />
        </>
      ),
    },
    {
      title: 'Scatter plots show relationships',
      caption: 'Each dot is one student',
      body: (
        <>
          <p>
            A <strong>scatter plot</strong> puts one measure on each axis and one dot per record. It shows whether two things move together, and how loosely.
          </p>
          <CodeBlock code={CODE.scatter(0)} />
          <Try>This is the plot you’d draw before fitting the line in the steps lesson.</Try>
        </>
      ),
    },
    {
      title: 'Histograms show a distribution',
      caption: 'How 240 scores are spread',
      body: (
        <>
          <p>
            A <strong>histogram</strong> cuts one measure into ranges, called bins, and counts the records in each. It shows where values cluster and how widely they spread.
          </p>
          <p>The number of bins changes the picture. Too few hides the shape; too many turns it into noise. You can try that in the next scene.</p>
          <CodeBlock code={CODE.hist(10)} />
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Switch chart types and bins',
      body: <p>Switch between the four chart types and read the code each one needs. For the histogram, drag the bins from 3 to 40 and find a number that shows the shape honestly.</p>,
    },
  ]
  const order: Kind[] = ['line', 'line', 'bar', 'scatter', 'hist']
  const stage = (active: number) =>
    active < 5 ? (
      <Figure2D read={<Read k="chart" v={active === 0 ? 'anatomy' : order[active]} />}>
        <Chart key={active} kind={order[active]} anatomy={active === 0} />
      </Figure2D>
    ) : (
      <Lab />
    )
  return (
    <ChapterShell
      id="matplotlib-charts"
      steps={steps}
      stage={stage}
      hint="Scroll through chart types"
      takeaways={[
        'Matplotlib draws onto a figure that holds one or more axes; titles, ticks and legends explain them.',
        'Line charts show change over an ordered axis such as time.',
        'Bar charts compare amounts across categories and should start at zero.',
        'Scatter plots show whether two measures move together.',
        'Histograms show how one measure is distributed, and the number of bins changes what you see.',
      ]}
      checks={[
        {
          question: 'You want to show how a shop’s daily sales changed over a year. Which chart?',
          options: ['Bar chart', 'Line chart', 'Histogram'],
          answer: 1,
          explain: 'Change over time along an ordered axis is what line charts are for.',
        },
        {
          question: 'Why should a bar chart’s axis start at zero?',
          options: ['Matplotlib requires it', 'The eye compares bar lengths, so a cut axis exaggerates differences', 'It looks tidier'],
          answer: 1,
          explain: 'Bars encode values as lengths; starting elsewhere distorts the comparison.',
        },
      ]}
      exercises={[
        <>Install Matplotlib and draw the line chart from scene 2 with your own city’s temperatures.</>,
        <>
          Draw the same scores as a histogram with 5 bins and with 50 bins. Which would you put in a report, and why?
        </>,
      ]}
    />
  )
}
