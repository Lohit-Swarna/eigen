import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { Figure2D, Read } from '../../components/Figure2D'
import { Axes, scale } from '../../components/charts'
import { PythonLab } from '../../components/python/TracePlayer'
import { indigo, ink, ink2, ink3, paper3, rule, vermilion } from '../../lib/palette'

const STAGES = ['Ask', 'Collect', 'Clean', 'Analyse', 'Share']

type Row = { name: string; hours: string; score: string; issue?: string; fix?: string; drop?: boolean }
const RAW: Row[] = [
  { name: 'Asha', hours: '6', score: '78' },
  { name: 'Ravi', hours: '2', score: '51' },
  { name: 'Meera', hours: ' 9', score: '88', issue: 'stray space', fix: '9' },
  { name: 'Ravi', hours: '2', score: '51', issue: 'duplicate', drop: true },
  { name: 'Kiran', hours: '', score: '64', issue: 'missing hours', drop: true },
  { name: 'Dev', hours: '4', score: '670', issue: 'typo, 67 on the paper', fix: '67' },
  { name: 'Sara', hours: '7', score: '83' },
  { name: 'Ali', hours: '3', score: '58' },
]
const CLEAN = RAW.filter((r) => !r.drop).map((r) => ({ name: r.name, h: Number(r.fix && r.issue === 'stray space' ? r.fix : r.hours), s: Number(r.fix && r.issue !== 'stray space' ? r.fix : r.score) }))

function Pipeline({ at }: { at: number }) {
  return (
    <g>
      {STAGES.map((s, i) => {
        const x = 60 + i * 150
        const on = i === at
        const done = i < at
        return (
          <g key={s}>
            {i < STAGES.length - 1 && <line x1={x + 14} x2={x + 136} y1={34} y2={34} stroke={done ? ink : rule} strokeWidth={1} />}
            <circle cx={x} cy={34} r={on ? 9 : 6} fill={on ? vermilion : done ? ink : 'none'} stroke={on ? vermilion : ink} strokeWidth={1} className="anim" />
            <text x={x} y={62} textAnchor="middle" fontSize={13} fill={on ? ink : ink3} fontWeight={on ? 600 : 400}>
              {i + 1}. {s}
            </text>
          </g>
        )
      })}
    </g>
  )
}

function Table({ rows, marks }: { rows: Row[]; marks: boolean }) {
  return (
    <g className="fade">
      {['name', 'hours studied', 'exam score', marks ? 'problem' : ''].map((h, k) => (
        <text key={k} x={[70, 190, 320, 450][k]} y={112} fontSize={11} fill={ink3} className="mono">
          {h.toUpperCase()}
        </text>
      ))}
      <line x1={60} x2={700} y1={120} y2={120} stroke={ink} />
      {rows.map((r, i) => {
        const y = 140 + i * 30
        const bad = marks && r.issue
        return (
          <g key={i} style={{ opacity: marks && r.drop ? 0.45 : 1, transition: 'opacity .5s' }}>
            {i % 2 === 0 && <rect x={60} y={y - 18} width={640} height={30} fill={paper3} fillOpacity={0.55} />}
            <text x={70} y={y} fontSize={13} fill={ink} className="mono">
              {r.name}
            </text>
            <text x={190} y={y} fontSize={13} fill={bad && r.issue !== 'duplicate' && r.issue !== 'typo, 67 on the paper' ? vermilion : ink} className="mono" style={{ whiteSpace: 'pre' }}>
              {r.hours === '' ? '—' : JSON.stringify(r.hours)}
              {marks && r.fix && r.issue === 'stray space' ? `  → ${r.fix}` : ''}
            </text>
            <text x={320} y={y} fontSize={13} fill={bad && r.issue?.startsWith('typo') ? vermilion : ink} className="mono">
              {JSON.stringify(r.score)}
              {marks && r.fix && r.issue?.startsWith('typo') ? `  → ${r.fix}` : ''}
            </text>
            {bad && (
              <text x={450} y={y} fontSize={12} fill={vermilion} className="fade">
                {r.drop ? 'drop: ' : 'fix: '}
                {r.issue}
              </text>
            )}
            {marks && r.drop && <line x1={64} x2={420} y1={y - 4} y2={y - 4} stroke={vermilion} strokeWidth={1} className="draw" style={{ ['--len' as string]: 360 }} />}
          </g>
        )
      })}
    </g>
  )
}

function Analyse({ share }: { share: boolean }) {
  const box = { x: 110, y: 110, w: 480, h: 250 }
  const x = scale(0, 10, box.x, box.x + box.w)
  const y = scale(40, 100, box.y + box.h, box.y)
  const n = CLEAN.length
  const mx = CLEAN.reduce((s, r) => s + r.h, 0) / n
  const my = CLEAN.reduce((s, r) => s + r.s, 0) / n
  const b = CLEAN.reduce((s, r) => s + (r.h - mx) * (r.s - my), 0) / CLEAN.reduce((s, r) => s + (r.h - mx) ** 2, 0)
  const a = my - b * mx
  return (
    <g className="fade">
      <Axes box={box} x={x} y={y} xTicks={[0, 2, 4, 6, 8, 10]} yTicks={[40, 60, 80, 100]} xLabel="hours studied" yLabel="exam score" />
      <line x1={x(1)} x2={x(10)} y1={y(a + b)} y2={y(a + 10 * b)} stroke={share ? vermilion : indigo} strokeWidth={1.4} className="draw" style={{ ['--len' as string]: 520 }} />
      {CLEAN.map((r) => (
        <g key={r.name}>
          <circle cx={x(r.h)} cy={y(r.s)} r={4} fill={ink} />
          <text x={x(r.h) + 7} y={y(r.s) + 4} fontSize={11} fill={ink2}>
            {r.name}
          </text>
        </g>
      ))}
      <text x={box.x + box.w - 4} y={box.y + 14} textAnchor="end" fontSize={12} fill={ink2} className="mono">
        about +{b.toFixed(1)} points per extra hour
      </text>
      {share && (
        <text x={box.x} y={box.y + box.h + 58} fontSize={16} fill={ink} className="serif fade">
          In this class, each extra hour of study went with about {Math.round(b)} more marks.
        </text>
      )}
    </g>
  )
}

function Scene({ at }: { at: number }) {
  return (
    <svg viewBox="0 0 760 440" role="img" aria-label={`Step ${at + 1} of a data analysis: ${STAGES[at]}`}>
      <Pipeline at={at} />
      {at === 0 && (
        <g className="fade">
          <text x={380} y={190} textAnchor="middle" fontSize={30} fill={ink} className="serif" fontStyle="italic">
            Does studying longer go with higher marks?
          </text>
          <text x={380} y={232} textAnchor="middle" fontSize={14} fill={ink2}>
            What would count as an answer: a direction and a rough size, for this class.
          </text>
        </g>
      )}
      {at === 1 && <Table rows={RAW} marks={false} />}
      {at === 2 && <Table rows={RAW} marks />}
      {at >= 3 && <Analyse share={at === 4} />}
    </svg>
  )
}

const lab = `# Cleaning the survey before analysing it.
raw = [("Asha", "6", "78"), ("Ravi", "2", "51"), ("Meera", " 9", "88"),
       ("Ravi", "2", "51"), ("Kiran", "", "64"), ("Dev", "4", "67")]

seen = set()
clean = []
for name, hours, score in raw:
    if name in seen or hours.strip() == "":
        continue
    seen.add(name)
    clean.append((name, int(hours.strip()), int(score)))

print(len(raw), "rows in,", len(clean), "rows kept")
print(clean)
`

export default function AnalysisSteps() {
  const steps: Step[] = [
    {
      title: 'Ask',
      caption: 'A question with a shape for its answer',
      body: (
        <>
          <p>
            An analysis is a process, and it is usually described as a short series of steps. Here is one common way to name five of them. The book sets out its own five; read them side by side with these.
          </p>
          <p>
            Everything starts with a question, and a good one says what an answer would look like. “Does studying longer go with higher marks?” asks for a direction and a size, which tells us what data to collect.
          </p>
        </>
      ),
    },
    {
      title: 'Collect',
      caption: 'A class survey, exactly as it came in',
      body: (
        <>
          <p>
            Next, gather the data. Here a teacher asked students how long they studied and copied in their exam scores. The table shows it exactly as typed, with quotes around the values because everything arrived as text.
          </p>
          <p>Look closely before reading on. Some of these rows can’t be used as they are.</p>
        </>
      ),
    },
    {
      title: 'Clean',
      caption: 'Fix what can be fixed, drop what can’t',
      body: (
        <>
          <p>Cleaning is usually the longest step. Each problem gets a decision you could explain to someone else:</p>
          <ul>
            <li>A stray space around a number: trim it.</li>
            <li>The same student twice: keep one.</li>
            <li>A missing value: here we drop the row, and say so.</li>
            <li>A score of 670 on a test out of 100: checked against the paper, it was 67.</li>
          </ul>
          <Aside>Never fix a value by guessing what it “should” be. Check the source, or leave the row out and report it.</Aside>
        </>
      ),
    },
    {
      title: 'Analyse',
      caption: 'Six clean rows and the line through them',
      body: (
        <>
          <p>
            With clean data, the analysis itself can be short. Plot hours against score, and fit a straight line through the points. Its slope says how many marks go with each extra hour.
          </p>
          <p>The line is fitted by least squares, which Book III explains in its own lesson.</p>
          <Try>Imagine Dev’s 670 still in the data. The line would tilt sharply toward one bad value. That’s why cleaning came first.</Try>
        </>
      ),
    },
    {
      title: 'Share',
      caption: 'One chart, one sentence',
      body: (
        <>
          <p>
            The last step is telling someone. A good result fits in one sentence and one chart, and says what it rests on: six students, one class, one exam.
          </p>
          <p>It also avoids claiming more than it shows. The data shows that studying and marks go together here. It doesn’t prove that one causes the other.</p>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Clean the survey in Python',
      body: <p>The lab does the cleaning step in plain Python: skipping duplicates and blanks, trimming spaces, converting text to numbers. Add a messy row of your own and see whether it survives.</p>,
    },
  ]
  const stage = (active: number) =>
    active < 5 ? (
      <Figure2D read={<><Read k="step" v={`${active + 1} of 5`} /><Read k="rows" v={active <= 1 ? 8 : 6} /></>}>
        <Scene at={active} />
      </Figure2D>
    ) : (
      <PythonLab initial={lab} />
    )
  return (
    <ChapterShell
      id="analysis-steps"
      steps={steps}
      stage={stage}
      hint="Scroll through the steps"
      takeaways={[
        'An analysis runs through a series of steps: ask, collect, clean, analyse and share is one common way to name them.',
        'A good question says what an answer would look like.',
        'Cleaning fixes or drops problem rows, and every decision should be one you can explain.',
        'Share one clear finding with what it rests on, and don’t claim more than the data shows.',
      ]}
      checks={[
        {
          question: 'A score of 670 appears on a test out of 100. What should you do?',
          options: ['Change it to 100', 'Check the source, then fix or drop it and say so', 'Leave it in, it’s real data'],
          answer: 1,
          explain: 'Check against the source. If you can’t, leave the row out and report that you did.',
        },
        {
          question: 'The data shows longer study goes with higher marks. Which claim goes too far?',
          options: ['In this class, the two went together', 'Studying more causes higher marks', 'Each extra hour went with about 5 more marks here'],
          answer: 1,
          explain: 'Going together isn’t the same as causing. Other things, like interest in the subject, could drive both.',
        },
      ]}
      exercises={[
        <>Write a question about a topic you care about, and describe what an answer would look like before you look for data.</>,
        <>List three problems you might find in a spreadsheet of shop prices typed in by hand.</>,
      ]}
    />
  )
}
