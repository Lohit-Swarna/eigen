import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { Figure2D, Read } from '../../components/Figure2D'
import { Note } from '../../components/charts'
import { PythonLab } from '../../components/python/TracePlayer'
import { indigo, ink, ink2, ink3, paper3, rule, vermilion } from '../../lib/palette'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const WEATHER = ['sunny', 'rain', 'sunny', 'cloudy', 'sunny', 'sunny', 'rain', 'rain', 'cloudy', 'sunny', 'sunny', 'cloudy', 'rain', 'sunny']
const CUPS = [42, 38, 45, 40, 58, 81, 66, 39, 41, 47, 44, 61, 77, 70]
const ROWS = CUPS.map((cups, i) => ({ i, date: `${i + 1} Dec`, day: DAYS[i % 7], d: i % 7, weather: WEATHER[i], cups }))
const TOTAL = DAYS.map((_, d) => ROWS.filter((r) => r.d === d).reduce((s, r) => s + r.cups, 0))
const BEST = TOTAL.indexOf(Math.max(...TOTAL))

const W = 720
const BASE = 380
const S = 1.35
const cx = (d: number) => 70 + d * 96

function Cafe({ phase }: { phase: number }) {
  const shown = phase >= 1
  return (
    <svg viewBox={`0 0 ${W} 420`} role="img" aria-label="Fourteen days of café sales turning into a chart of cups sold by weekday">
      {phase <= 1 && (
        <g className="fade">
          {['date', 'day', 'weather', 'cups sold'].map((h, k) => (
            <text key={h} x={[40, 140, 220, 330][k]} y={30} fontSize={11} fill={ink3} className="mono" style={{ opacity: phase === 1 && (k === 0 || k === 2) ? 0.3 : 1, transition: 'opacity .5s' }}>
              {h.toUpperCase()}
            </text>
          ))}
          <line x1={30} x2={400} y1={38} y2={38} stroke={ink} />
        </g>
      )}
      {ROWS.map((r) => {
        const inDay = ROWS.filter((q) => q.d === r.d && q.i < r.i)
        const below = inDay.reduce((s, q) => s + q.cups, 0)
        let t = `translate(30px, ${44 + r.i * 24}px)`
        if (phase === 2) t = `translate(${cx(r.d) - 38}px, ${BASE - (inDay.length + 1) * 26}px)`
        if (phase >= 3) t = `translate(${cx(r.d) - 18}px, ${BASE - (below + r.cups) * S}px)`
        const bar = phase >= 3
        const hl = phase >= 4 && r.d === BEST
        return (
          <g key={r.i} style={{ transform: t, transition: `transform .9s cubic-bezier(.2,.7,.2,1) ${r.i * 25}ms` }}>
            <rect
              width={bar ? 36 : phase === 2 ? 76 : 370}
              height={bar ? r.cups * S - 1 : 21}
              fill={bar ? (hl ? vermilion : r.i < 7 ? ink : indigo) : phase === 2 ? paper3 : r.i % 2 ? 'transparent' : paper3}
              fillOpacity={bar ? (r.i < 7 ? 0.85 : 0.6) : 0.6}
              stroke={phase === 2 ? rule : 'none'}
              style={{ transition: 'all .9s cubic-bezier(.2,.7,.2,1)' }}
            />
            <g style={{ opacity: bar ? 0 : 1, transition: 'opacity .4s' }}>
              {phase <= 1 ? (
                <>
                  <text x={10} y={15} fontSize={12} fill={ink2} className="mono" style={{ opacity: shown ? 0.3 : 1, transition: 'opacity .5s' }}>
                    {r.date}
                  </text>
                  <text x={110} y={15} fontSize={12} fill={ink} className="mono">
                    {r.day}
                  </text>
                  <text x={190} y={15} fontSize={12} fill={ink2} className="mono" style={{ opacity: shown ? 0.3 : 1, transition: 'opacity .5s' }}>
                    {r.weather}
                  </text>
                  <text x={300} y={15} fontSize={12} fill={shown ? vermilion : ink} className="mono" fontWeight={shown ? 500 : 400}>
                    {r.cups}
                  </text>
                </>
              ) : (
                <text x={38} y={15} textAnchor="middle" fontSize={12} fill={ink} className="mono">
                  {r.cups}
                </text>
              )}
            </g>
          </g>
        )
      })}
      {phase >= 2 && (
        <g className="fade">
          <line x1={20} x2={W - 20} y1={BASE} y2={BASE} stroke={ink} />
          {DAYS.map((d, k) => (
            <text key={d} x={cx(k)} y={BASE + 18} textAnchor="middle" fontSize={12} fill={phase >= 4 && k === BEST ? vermilion : ink2}>
              {d}
            </text>
          ))}
        </g>
      )}
      {phase >= 3 &&
        TOTAL.map((v, k) => (
          <text key={k} className="mono fade" style={{ animationDelay: '0.7s' }} x={cx(k)} y={BASE - v * S - 8} textAnchor="middle" fontSize={12} fill={ink}>
            {v}
          </text>
        ))}
      {phase >= 4 && (
        <Note x={cx(BEST) + 18} y={BASE - TOTAL[BEST] * S + 30} dx={46} dy={-40} color={vermilion}>
          Saturdays sell most, two weeks running
        </Note>
      )}
    </svg>
  )
}

const LABELS = ['raw records', 'the question picks two columns', 'grouped by weekday', 'summed into totals', 'the answer']

const lab = `# The same analysis in plain Python.
cups = {"Mon": [42, 39], "Tue": [38, 41], "Wed": [45, 47],
        "Thu": [40, 44], "Fri": [58, 61], "Sat": [81, 77],
        "Sun": [66, 70]}

totals = {}
for day in cups:
    totals[day] = sum(cups[day])

best = max(totals, key=totals.get)
print(totals)
print("Busiest day:", best)
`

export default function WhatIsDataAnalysis() {
  const steps: Step[] = [
    {
      title: 'Start with records',
      caption: 'Fourteen days of a café’s sales',
      body: (
        <>
          <p>
            Data usually arrives as <strong>records</strong>: one row per thing that happened. Here a small café wrote down, for two weeks, the date, the weekday, the weather and the cups of coffee it sold.
          </p>
          <p>Fourteen rows are already hard to read at a glance. Real files have thousands. Data analysis is the work of turning rows like these into an answer someone can act on.</p>
        </>
      ),
    },
    {
      title: 'Ask a question first',
      caption: 'The question decides which columns matter',
      body: (
        <>
          <p>
            The owner wants to know <em>which day should get an extra person behind the counter?</em> That question needs only two columns: the weekday and the cups sold.
          </p>
          <p>A clear question saves work. It tells you what to keep, what to ignore for now, and when you’re done.</p>
          <Aside>The weather column isn’t useless. It’s the start of a different question, one of the exercises at the end.</Aside>
        </>
      ),
    },
    {
      title: 'Group what belongs together',
      caption: 'Each Monday joins the other Monday',
      body: (
        <>
          <p>
            To compare weekdays, gather the rows for each weekday together. Watch every record move to its day. Nothing is lost: each block is still one row, with its own number.
          </p>
          <p>Grouping is one of the most common steps in any analysis. Later in the book, a library does it in a single line.</p>
        </>
      ),
    },
    {
      title: 'Summarise each group',
      caption: 'Rows become bars; the numbers add up',
      body: (
        <>
          <p>
            Now replace each group with one number: its total. The rows turn into the segments of a bar, so the height of each bar is the sum of its rows. Dark segments are week one; lighter ones are week two.
          </p>
          <Try>Scroll back up and down between this scene and the last to see the same rows become bars.</Try>
        </>
      ),
    },
    {
      title: 'Answer, and say how sure you are',
      caption: 'Saturday, with a caveat',
      body: (
        <>
          <p>
            The chart answers the question: Saturday sells most, with Sunday next. Both weeks agree, which makes the answer more believable than one week alone.
          </p>
          <p>
            An honest analysis also says what it can’t tell you. Two weeks in December is a short window; a holiday or a rainy month could change the picture. That caveat is part of the answer.
          </p>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'The same analysis in plain Python',
      body: (
        <p>
          The lab does the grouping and summing in a few lines of Python. Add a third week’s numbers, or change it to find the quietest day with <code>min</code>.
        </p>
      ),
    },
  ]
  const stage = (active: number) =>
    active < 5 ? (
      <Figure2D read={<><Read k="stage" v={LABELS[active]} /><Read k="rows" v={14} /></>}>
        <Cafe phase={active} />
      </Figure2D>
    ) : (
      <PythonLab initial={lab} />
    )
  return (
    <ChapterShell
      id="what-is-data-analysis"
      steps={steps}
      stage={stage}
      hint="Scroll to move the data"
      takeaways={[
        'Data analysis turns raw records into an answer to a question.',
        'The question comes first: it decides which data matters.',
        'Grouping and summarising are the core moves: gather rows that belong together, then reduce each group to a number.',
        'A chart makes the answer visible; a caveat says how far to trust it.',
      ]}
      checks={[
        {
          question: 'Why decide on the question before touching the data?',
          options: ['It makes the data smaller on disk', 'It tells you which data matters and when you’re finished', 'Libraries need it to run'],
          answer: 1,
          explain: 'The question picks the columns, the steps and the point at which you have an answer.',
        },
        {
          question: 'Two weeks of data show Saturday busiest. What is the most honest way to report it?',
          options: ['Saturday is always the busiest day', 'Saturday was busiest in both weeks we have; more weeks would make it surer', 'We can’t say anything from two weeks'],
          answer: 1,
          explain: 'Report what the data shows and how much data it rests on.',
        },
      ]}
      exercises={[
        <>Using the weather column, compare average cups on sunny and rainy days. Is that fair, when the busy weekend days and the sunny days aren’t spread evenly?</>,
        <>Write down one question about your own week that a small table of records could answer.</>,
      ]}
    />
  )
}
