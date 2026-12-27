import { useEffect, useState } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { Axes, scale } from '../../components/charts'
import { CodeBlock } from '../../components/python/highlight'
import { indigo, ink, ink2, ink3, ochre, paper3, rule, sage, vermilion } from '../../lib/palette'

const PRICES = [120, 45, 80, 210, 60, 95]

function NumpyFig() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setOn(true), 700)
    return () => window.clearTimeout(id)
  }, [])
  return (
    <svg viewBox="0 0 700 260" role="img" aria-label="An array of six prices multiplied by 1.18 all at once">
      <text x={40} y={40} fontSize={12} fill={ink3} className="mono">
        prices
      </text>
      <text x={40} y={150} fontSize={12} fill={ink3} className="mono">
        prices * 1.18
      </text>
      {PRICES.map((p, i) => (
        <g key={i}>
          <rect x={40 + i * 100} y={52} width={92} height={46} fill="#faf8f3" stroke={ink} />
          <text x={86 + i * 100} y={81} textAnchor="middle" fontSize={16} fill={ink} className="mono">
            {p}
          </text>
          <line x1={86 + i * 100} x2={86 + i * 100} y1={100} y2={156} stroke={on ? vermilion : rule} strokeWidth={1} style={{ transition: 'stroke .3s' }} />
          <rect x={40 + i * 100} y={160} width={92} height={46} fill={on ? paper3 : '#faf8f3'} stroke={ink} style={{ transition: 'fill .4s' }} />
          <text x={86 + i * 100} y={189} textAnchor="middle" fontSize={16} fill={ink} className="mono" style={{ opacity: on ? 1 : 0, transition: 'opacity .4s' }}>
            {(Math.round(p * 1.18 * 10) / 10).toFixed(1)}
          </text>
        </g>
      ))}
      <text x={40} y={240} fontSize={13} fill={ink2}>
        One expression, every cell at once. No loop in your code.
      </text>
    </svg>
  )
}

const DF = [
  ['Mon', 'tea', 42],
  ['Tue', 'coffee', 38],
  ['Mon', 'coffee', 39],
  ['Tue', 'tea', 41],
  ['Wed', 'tea', 45],
  ['Wed', 'coffee', 47],
] as const

function PandasFig() {
  const [grouped, setGrouped] = useState(false)
  useEffect(() => {
    const id = window.setInterval(() => setGrouped((g) => !g), 2600)
    return () => window.clearInterval(id)
  }, [])
  const days = ['Mon', 'Tue', 'Wed']
  return (
    <svg viewBox="0 0 700 300" role="img" aria-label="A table of sales grouped by day and summed">
      {['', 'day', 'item', 'cups'].map((h, k) => (
        <text key={k} x={[40, 90, 170, 270][k]} y={30} fontSize={12} fill={ink3} className="mono">
          {h}
        </text>
      ))}
      <line x1={36} x2={330} y1={38} y2={38} stroke={ink} />
      {DF.map((r, i) => {
        const d = days.indexOf(r[0])
        const k = DF.filter((q, j) => q[0] === r[0] && j < i).length
        const t = grouped ? `translate(0px, ${44 + (d * 2 + k) * 34}px)` : `translate(0px, ${44 + i * 34}px)`
        return (
          <g key={i} style={{ transform: t, transition: 'transform .9s cubic-bezier(.2,.7,.2,1)' }}>
            <rect x={36} y={0} width={294} height={30} fill={grouped ? [paper3, '#ece7f4', '#efe9d9'][d] : i % 2 ? 'transparent' : paper3} style={{ transition: 'fill .6s' }} />
            <text x={40} y={20} fontSize={12} fill={ink3} className="mono">
              {i}
            </text>
            <text x={90} y={20} fontSize={14} fill={ink} className="mono">
              {r[0]}
            </text>
            <text x={170} y={20} fontSize={14} fill={ink2} className="mono">
              {r[1]}
            </text>
            <text x={270} y={20} fontSize={14} fill={ink} className="mono">
              {r[2]}
            </text>
          </g>
        )
      })}
      <g style={{ opacity: grouped ? 1 : 0, transition: 'opacity .6s .5s' }}>
        {days.map((d, k) => {
          const total = DF.filter((r) => r[0] === d).reduce((s, r) => s + r[2], 0)
          const y = 44 + k * 68 + 30
          return (
            <g key={d}>
              <path d={`M338 ${y - 24} h10 v48 h-10`} fill="none" stroke={ink} />
              <line x1={350} x2={420} y1={y} y2={y} stroke={ink} />
              <text x={430} y={y + 5} fontSize={15} fill={ink} className="mono">
                {d} <tspan fill={vermilion}>{total}</tspan>
              </text>
            </g>
          )
        })}
        <text x={430} y={26} fontSize={12} fill={ink3} className="mono">
          .groupby("day")["cups"].sum()
        </text>
      </g>
    </svg>
  )
}

function ScipyFig() {
  const box = { x: 70, y: 30, w: 560, h: 200 }
  const x = scale(0, 6, box.x, box.x + box.w)
  const y = scale(0, 10, box.y + box.h, box.y)
  const f = (v: number) => (v - 3) ** 2 + 1
  const path = Array.from({ length: 121 }, (_, i) => i * 0.05).map((v, i) => `${i ? 'L' : 'M'}${x(v)},${y(Math.min(10, f(v)))}`).join('')
  const trail = [0.5, 1.6, 2.4, 2.8, 2.97, 3]
  const [k, setK] = useState(0)
  useEffect(() => {
    if (k >= trail.length - 1) return
    const id = window.setTimeout(() => setK(k + 1), 600)
    return () => window.clearTimeout(id)
  }, [k, trail.length])
  return (
    <svg viewBox="0 0 700 290" role="img" aria-label="An optimiser stepping down a curve to its lowest point at x equals 3">
      <Axes box={box} x={x} y={y} xTicks={[0, 1, 2, 3, 4, 5, 6]} yTicks={[0, 5, 10]} xLabel="x" yLabel="cost" />
      <path d={path} fill="none" stroke={indigo} strokeWidth={1.6} />
      {trail.slice(0, k + 1).map((v, i) => (
        <circle key={i} cx={x(v)} cy={y(f(v))} r={i === k ? 6 : 3} fill={i === k ? vermilion : ink3} className="anim" />
      ))}
      {k === trail.length - 1 && (
        <text x={x(3)} y={y(1) + 26} textAnchor="middle" fontSize={13} fill={vermilion} className="mono fade">
          minimum at x = 3.0, cost 1.0
        </text>
      )}
    </svg>
  )
}

function SklearnFig() {
  const boxes = [
    { t: 'data', s: 'rows of features X\nand answers y', c: paper3 },
    { t: 'split', s: 'train 80%\ntest 20%', c: paper3 },
    { t: 'model.fit', s: 'learn from\nthe training rows', c: '#ece7f4' },
    { t: 'model.predict', s: 'answer the\ntest rows', c: '#ece7f4' },
    { t: 'score', s: 'compare with\nthe true answers', c: '#efe9d9' },
  ]
  return (
    <svg viewBox="0 0 700 240" role="img" aria-label="The scikit-learn pattern: split, fit, predict, score">
      {boxes.map((b, i) => (
        <g key={i} className="fade" style={{ animationDelay: `${i * 0.25}s` }}>
          <rect x={20 + i * 136} y={60} width={118} height={96} fill={b.c} stroke={ink} />
          <text x={79 + i * 136} y={86} textAnchor="middle" fontSize={13} fill={ink} className="mono" fontWeight={500}>
            {b.t}
          </text>
          {b.s.split('\n').map((l, k) => (
            <text key={k} x={79 + i * 136} y={114 + k * 17} textAnchor="middle" fontSize={12} fill={ink2}>
              {l}
            </text>
          ))}
          {i < boxes.length - 1 && <path d={`M${140 + i * 136} 108 h14 m-5 -4 l5 4 l-5 4`} fill="none" stroke={ink} />}
        </g>
      ))}
      <text x={20} y={200} fontSize={13} fill={ink2}>
        Every model in the library follows the same three calls, so swapping one model for another is one line.
      </text>
    </svg>
  )
}

const TASKS = [
  { id: 'arrays', label: 'Fast maths on many numbers', lib: 0 },
  { id: 'tables', label: 'Load and group a CSV', lib: 1 },
  { id: 'charts', label: 'Draw a chart', lib: 2 },
  { id: 'stats', label: 'Statistics and optimising', lib: 3 },
  { id: 'models', label: 'Train a model', lib: 4 },
] as const
const LIBS = [
  { name: 'NumPy', what: 'arrays', c: indigo },
  { name: 'pandas', what: 'tables', c: sage },
  { name: 'Matplotlib', what: 'charts', c: ochre },
  { name: 'SciPy', what: 'science', c: ink2 },
  { name: 'scikit-learn', what: 'models', c: vermilion },
]

function MapFig({ pick }: { pick: number }) {
  return (
    <svg viewBox="0 0 700 300" role="img" aria-label="Map of the data analysis libraries, all built on NumPy">
      <rect x={60} y={220} width={580} height={46} fill={pick === 0 ? '#e5e9f2' : paper3} stroke={pick === 0 ? indigo : ink} strokeWidth={pick === 0 ? 1.6 : 1} />
      <text x={350} y={249} textAnchor="middle" fontSize={15} fill={ink} className="mono">
        NumPy: arrays of numbers
      </text>
      {LIBS.slice(1).map((l, k) => {
        const i = k + 1
        const on = pick === i
        return (
          <g key={l.name}>
            <line x1={135 + k * 145} x2={135 + k * 145} y1={176} y2={220} stroke={rule} />
            <rect x={70 + k * 145} y={110} width={130} height={66} fill={on ? '#faf8f3' : paper3} stroke={on ? l.c : ink} strokeWidth={on ? 1.8 : 1} className="anim" />
            <text x={135 + k * 145} y={140} textAnchor="middle" fontSize={14} fill={ink} className="mono">
              {l.name}
            </text>
            <text x={135 + k * 145} y={160} textAnchor="middle" fontSize={12} fill={ink2}>
              {l.what}
            </text>
          </g>
        )
      })}
      <text x={60} y={60} fontSize={22} fill={ink} className="serif" fontStyle="italic">
        {TASKS.find((t) => t.lib === pick)?.label} → {LIBS[pick].name}
      </text>
      <text x={60} y={86} fontSize={12} fill={ink3}>
        Most of the toolkit is built on NumPy’s arrays, so the pieces work together.
      </text>
    </svg>
  )
}

function Lab() {
  const [t, setT] = useState<(typeof TASKS)[number]['id']>('tables')
  const pick = TASKS.find((x) => x.id === t)!.lib
  return (
    <Figure2D
      read={<Read k="reach for" v={LIBS[pick].name} />}
      controls={
        <ControlBar label="Task">
          <Segmented label="Task" value={t} options={TASKS.map((x) => ({ value: x.id, label: x.label }))} onChange={setT} />
        </ControlBar>
      }
    >
      <MapFig pick={pick} />
    </Figure2D>
  )
}

const CODE = {
  numpy: { code: `import numpy as np\n\nprices = np.array([120, 45, 80, 210, 60, 95])\nprint(prices * 1.18)\nprint(prices.mean(), (prices > 90).sum())`, output: `[141.6  53.1  94.4 247.8  70.8 112.1]\n101.66666666666667 3` },
  pandas: { code: `import pandas as pd\n\ndf = pd.read_csv("sales.csv")   # day, item, cups\nprint(df.groupby("day")["cups"].sum())`, output: `day\nMon    81\nTue    79\nWed    92\nName: cups, dtype: int64` },
  scipy: { code: `from scipy.optimize import minimize_scalar\n\nresult = minimize_scalar(lambda x: (x - 3) ** 2 + 1)\nprint(round(result.x, 3), round(result.fun, 3))`, output: `3.0 1.0` },
  sklearn: { code: `from sklearn.model_selection import train_test_split\nfrom sklearn.tree import DecisionTreeClassifier\n\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)\nmodel = DecisionTreeClassifier(max_depth=3)\nmodel.fit(X_train, y_train)\nprint(model.score(X_test, y_test))` },
}

export default function DataAnalysisLibraries() {
  const steps: Step[] = [
    {
      title: 'NumPy: numbers in bulk',
      caption: 'One operation applied to every cell',
      body: (
        <>
          <p>
            The book introduces a set of seven libraries for data analysis. This lesson draws the ones almost every analysis uses, so you can see what each is <em>for</em>.
          </p>
          <p>
            <strong>NumPy</strong> stores numbers in an <strong>array</strong>, a block of numbers all of one type. Arithmetic on an array applies to every element at once, so <code>prices * 1.18</code> adds 18% tax to all six prices without a loop, and much faster than a loop.
          </p>
          <CodeBlock {...CODE.numpy} />
        </>
      ),
    },
    {
      title: 'pandas: tables with labels',
      caption: 'groupby gathers rows, sum reduces them',
      body: (
        <>
          <p>
            <strong>pandas</strong> adds the <strong>DataFrame</strong>: a table with named columns, like a spreadsheet you control from code. It reads CSV and Excel files, filters rows, and groups and summarises in one line.
          </p>
          <p>This is the grouping step from the first lesson of this book, done for you.</p>
          <CodeBlock {...CODE.pandas} />
        </>
      ),
    },
    {
      title: 'SciPy: maths for science',
      caption: 'An optimiser walking down to the lowest point',
      body: (
        <>
          <p>
            <strong>SciPy</strong> builds on NumPy with tools from statistics, optimisation, signal processing and more. Here its optimiser finds where a curve is lowest, the same idea that trains models in Book III.
          </p>
          <CodeBlock {...CODE.scipy} />
          <Aside>
            The next lesson is about <strong>Matplotlib</strong>, the library that draws charts, so it gets a lesson of its own.
          </Aside>
        </>
      ),
    },
    {
      title: 'scikit-learn: models with one pattern',
      caption: 'Split, fit, predict, score',
      body: (
        <>
          <p>
            <strong>scikit-learn</strong> holds dozens of machine learning models, and they all work the same way: make a model, <code>fit</code> it to training rows, <code>predict</code> new ones, and <code>score</code> how well it did.
          </p>
          <CodeBlock {...CODE.sklearn} />
          <Try>That last line is the decision tree from Book I, the one you grew with a slider.</Try>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Pick a task, find its library',
      body: <p>Choose a task under the figure to see which library you’d reach for. Then install two of them in a virtual environment, as in Book I’s tools lesson, and run the NumPy example above.</p>,
    },
  ]
  const stage = (active: number) => {
    if (active === 0) return <Figure2D read={<Read k="library" v="NumPy" />}><NumpyFig /></Figure2D>
    if (active === 1) return <Figure2D read={<Read k="library" v="pandas" />}><PandasFig /></Figure2D>
    if (active === 2) return <Figure2D read={<Read k="library" v="SciPy" />}><ScipyFig /></Figure2D>
    if (active === 3) return <Figure2D read={<Read k="library" v="scikit-learn" />}><SklearnFig /></Figure2D>
    return <Lab />
  }
  return (
    <ChapterShell
      id="data-analysis-libraries"
      steps={steps}
      stage={stage}
      hint="Scroll through the toolkit"
      takeaways={[
        'NumPy stores numbers in arrays and applies arithmetic to every element at once.',
        'pandas gives you DataFrames: labelled tables you can load, filter, group and summarise.',
        'SciPy adds scientific tools such as statistics and optimisation on top of NumPy.',
        'scikit-learn’s models share one pattern: fit, predict, score.',
        'Matplotlib draws the charts; it has its own lesson next.',
      ]}
      checks={[
        {
          question: 'You have a CSV of sales and want totals per region. Which library fits best?',
          options: ['NumPy', 'pandas', 'scikit-learn'],
          answer: 1,
          explain: 'Loading a table and grouping its rows is what pandas is for.',
        },
        {
          question: (
            <>
              What does <code>np.array([1, 2, 3]) * 2</code> give?
            </>
          ),
          options: [<code>[1, 2, 3, 1, 2, 3]</code>, <code>[2, 4, 6]</code>, 'An error'],
          answer: 1,
          explain: 'Arithmetic on an array applies to each element. (A plain list would repeat instead.)',
        },
      ]}
      exercises={[
        <>
          Install NumPy and pandas in a virtual environment, and run the two examples from this lesson.
        </>,
        <>
          Using pandas, load any CSV you have and print <code>df.describe()</code>. What does each row of the result mean?
        </>,
      ]}
    />
  )
}
