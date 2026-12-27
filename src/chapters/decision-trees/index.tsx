import { useMemo, useState } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Slider } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { CodeBlock } from '../../components/python/highlight'
import { indigo, ink, ink2, ink3, paper3, rule, vermilion } from '../../lib/palette'
import { accuracy, grow, leaves, majority, rng, type Node, type Pt } from '../../lib/tree'

/** Hours studied (x) and hours slept (y), both 0–10 shown as 0–1; 1 = passed. */
function makeData(n: number, seed: number, noise: number): Pt[] {
  const r = rng(seed)
  return Array.from({ length: n }, () => {
    const x = r()
    const y = r()
    let c: 0 | 1 = 0.65 * x + 0.35 * y + 0.12 * Math.sin(9 * y) > 0.5 ? 1 : 0
    if (r() < noise) c = (1 - c) as 0 | 1
    return { x, y, c }
  })
}
const TRAIN = makeData(70, 7, 0.1)
const TEST = makeData(400, 99, 0.1)

const S = 320
const OX = 46
const OY = 24
const sx = (x: number) => OX + x * S
const sy = (y: number) => OY + (1 - y) * S
const hours = (v: number) => (v * 10).toFixed(1)

function Scatter({ tree, showGini }: { tree: Node; showGini: boolean }) {
  const ls = leaves(tree)
  const splits: { x1: number; y1: number; x2: number; y2: number; d: number }[] = []
  const walk = (n: Node) => {
    if (n.leaf) return
    if (n.axis === 'x') splits.push({ x1: sx(n.t), y1: sy(n.box.y0), x2: sx(n.t), y2: sy(n.box.y1), d: n.depth })
    else splits.push({ x1: sx(n.box.x0), y1: sy(n.t), x2: sx(n.box.x1), y2: sy(n.t), d: n.depth })
    walk(n.lo)
    walk(n.hi)
  }
  walk(tree)
  return (
    <g>
      {ls.map((l, i) => (
        <rect key={i} className="anim" x={sx(l.box.x0)} y={sy(l.box.y1)} width={(l.box.x1 - l.box.x0) * S} height={(l.box.y1 - l.box.y0) * S} fill={majority(l.counts) ? indigo : paper3} fillOpacity={majority(l.counts) ? 0.1 : 0.7} />
      ))}
      <rect x={OX} y={OY} width={S} height={S} fill="none" stroke={ink} strokeWidth={1} />
      {splits.map((s, i) => (
        <line key={i} className="fade" style={{ animationDelay: `${s.d * 0.12}s` }} x1={s.x1} y1={s.y1} x2={s.x2} y2={s.y2} stroke={ink} strokeWidth={s.d === 0 ? 1.6 : 1} />
      ))}
      {TRAIN.map((p, i) =>
        p.c ? <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={3.6} fill={indigo} /> : <circle key={i} cx={sx(p.x)} cy={sy(p.y)} r={3.2} fill="none" stroke={vermilion} strokeWidth={1.4} />,
      )}
      {showGini &&
        ls.map((l, i) => (
          <text key={'g' + i} className="mono fade halo" x={(sx(l.box.x0) + sx(l.box.x1)) / 2} y={(sy(l.box.y0) + sy(l.box.y1)) / 2} textAnchor="middle" fontSize={12} fill={ink}>
            <tspan x={(sx(l.box.x0) + sx(l.box.x1)) / 2} dy="-0.2em" fontWeight={500}>
              gini {l.gini.toFixed(2)}
            </tspan>
            <tspan x={(sx(l.box.x0) + sx(l.box.x1)) / 2} dy="1.3em" fill={ink2} fontSize={11}>
              {l.counts[1]} pass · {l.counts[0]} not
            </tspan>
          </text>
        ))}
      {[0, 0.5, 1].map((v) => (
        <g key={v}>
          <text x={sx(v)} y={OY + S + 16} textAnchor="middle" fontSize={11} fill={ink3} className="mono">
            {v * 10}
          </text>
          <text x={OX - 8} y={sy(v) + 4} textAnchor="end" fontSize={11} fill={ink3} className="mono">
            {v * 10}
          </text>
        </g>
      ))}
      <text x={OX + S / 2} y={OY + S + 34} textAnchor="middle" fontSize={12} fill={ink2}>
        hours studied
      </text>
      <text x={14} y={OY + S / 2} textAnchor="middle" fontSize={12} fill={ink2} transform={`rotate(-90 14 ${OY + S / 2})`}>
        hours slept
      </text>
    </g>
  )
}

function TreeDiagram({ tree, x0, width }: { tree: Node; x0: number; width: number }) {
  const ls = leaves(tree)
  const depth = Math.max(...ls.map((l) => l.depth))
  const compact = ls.length > 10
  const leafX = new Map<Node, number>()
  ls.forEach((l, i) => leafX.set(l, x0 + ((i + 0.5) / ls.length) * width))
  const xOf = (n: Node): number => (n.leaf ? leafX.get(n)! : (xOf(n.lo) + xOf(n.hi)) / 2)
  const rowH = Math.min(70, 330 / Math.max(1, depth))
  const yOf = (n: Node) => OY + 14 + n.depth * rowH
  const out: React.ReactNode[] = []
  const walk = (n: Node) => {
    const x = xOf(n)
    const y = yOf(n)
    if (!n.leaf) {
      for (const [c, lab] of [
        [n.lo, 'yes'],
        [n.hi, 'no'],
      ] as const) {
        out.push(<line key={out.length} className="fade" x1={x} y1={y} x2={xOf(c)} y2={yOf(c)} stroke={rule} strokeWidth={1} />)
        if (!compact)
          out.push(
            <text key={out.length} x={(x + xOf(c)) / 2 + (lab === 'yes' ? -6 : 6)} y={(y + yOf(c)) / 2} fontSize={10} fill={ink3} textAnchor={lab === 'yes' ? 'end' : 'start'}>
              {lab}
            </text>,
          )
        walk(c)
      }
    }
    if (n.leaf) {
      const pass = majority(n.counts)
      out.push(compact ? <circle key={out.length} cx={x} cy={y} r={3} fill={pass ? indigo : 'none'} stroke={pass ? indigo : vermilion} strokeWidth={1.2} /> : <g key={out.length} className="fade"><rect x={x - 28} y={y - 11} width={56} height={22} fill={pass ? indigo : paper3} fillOpacity={pass ? 0.12 : 1} stroke={pass ? indigo : vermilion} strokeWidth={0.8} /><text x={x} y={y + 4} textAnchor="middle" fontSize={11} fill={ink}>{pass ? 'pass' : 'not'} {n.counts[1]}:{n.counts[0]}</text></g>)
    } else {
      const q = `${n.axis === 'x' ? 'studied' : 'slept'} ≤ ${hours(n.t)}?`
      out.push(
        compact ? (
          <rect key={out.length} x={x - 3} y={y - 3} width={6} height={6} fill={ink} />
        ) : (
          <g key={out.length} className="fade">
            <rect x={x - 52} y={y - 11} width={104} height={22} fill="#faf8f3" stroke={ink} strokeWidth={0.9} />
            <text x={x} y={y + 4} textAnchor="middle" fontSize={11} fill={ink} className="mono">
              {q}
            </text>
          </g>
        ),
      )
    }
  }
  walk(tree)
  return <g>{out}</g>
}

function TreeFigure({ depth, showGini, interactive }: { depth: number; showGini?: boolean; interactive?: boolean }) {
  const [d, setD] = useState(depth)
  const use = interactive ? d : depth
  const tree = useMemo(() => grow(TRAIN, use), [use])
  const train = accuracy(tree, TRAIN)
  const test = accuracy(tree, TEST)
  return (
    <Figure2D
      read={
        <>
          <Read k="depth" v={use} />
          <Read k="leaves" v={leaves(tree).length} />
          <Read k="right on training data" v={`${Math.round(train * 100)}%`} />
          <Read k="right on new students" v={`${Math.round(test * 100)}%`} tone={train - test > 0.08 ? 'signal' : undefined} />
        </>
      }
      controls={
        interactive && (
          <ControlBar label="Tree">
            <Slider label="Maximum depth" value={d} min={0} max={9} step={1} onChange={setD} />
          </ControlBar>
        )
      }
    >
      <svg viewBox="0 0 780 390" role="img" aria-label={`Decision tree of depth ${use} splitting students into pass and not pass`}>
        <Scatter tree={tree} showGini={!!showGini} />
        <TreeDiagram tree={tree} x0={410} width={360} />
      </svg>
    </Figure2D>
  )
}

const code = `from sklearn.tree import DecisionTreeClassifier

# X: one row per student, [hours_studied, hours_slept]
# y: 1 if they passed, else 0
model = DecisionTreeClassifier(max_depth=3)
model.fit(X_train, y_train)

print(model.score(X_train, y_train))   # right on training data
print(model.score(X_test, y_test))     # right on new students
print(model.predict([[6.5, 7.0]]))     # one new student`

export default function DecisionTrees() {
  const steps: Step[] = [
    {
      title: 'A question about students',
      caption: 'Seventy students: filled dots passed',
      body: (
        <>
          <p>
            Seventy students, two facts about each: how many hours they studied and how many they slept before the exam. Filled dots passed; rings didn’t.
          </p>
          <p>
            A <strong>decision tree</strong> learns a set of yes-or-no questions that sort a new student into “likely to pass” or not. With no questions yet, the best it can do is guess the most common outcome for everyone.
          </p>
          <Aside>The data here is made up for the lesson, with some noise added on purpose, because real outcomes never follow a rule exactly.</Aside>
        </>
      ),
    },
    {
      title: 'One good question',
      caption: 'The first split, on hours studied',
      body: (
        <>
          <p>
            The tree tries every possible question of the form “is this feature at most some value?” and keeps the one that separates the two groups best.
          </p>
          <p>Here it chose hours studied. Everyone to the left of the line answers yes, everyone to the right answers no, and each side predicts its most common outcome.</p>
        </>
      ),
    },
    {
      title: 'How “best” is measured',
      caption: 'Gini impurity in each half',
      body: (
        <>
          <p>
            To compare questions, the tree scores how mixed each side is with <strong>Gini impurity</strong>. A side with only one kind of student scores 0. A half-and-half side scores 0.5, the worst it can be with two outcomes.
          </p>
          <p>The tree picks the question whose two sides have the lowest impurity, weighted by how many students land on each side.</p>
          <Try>Compare the two numbers: one side is much purer than the other. That’s where the next question will help least.</Try>
        </>
      ),
    },
    {
      title: 'Asking again',
      caption: 'Depth 3: each region asks its own next question',
      body: (
        <>
          <p>
            The tree repeats the same search inside each side, splitting regions into smaller regions. After three rounds the plane is cut into rectangles, each with its own prediction.
          </p>
          <p>Read a path from the top of the diagram to a box: that is the list of questions a new student would answer to get a prediction. This is why trees are easy to explain.</p>
        </>
      ),
    },
    {
      title: 'Too many questions',
      caption: 'Depth 9: every stray dot gets its own box',
      body: (
        <>
          <p>
            Let the tree keep going and it carves out a box for every unusual student. It is now right about almost every student it was trained on.
          </p>
          <p>
            But look at the readout for <em>new</em> students it hasn’t seen. It does worse than the smaller tree. The extra boxes learned the noise, not the pattern. This is called <strong>overfitting</strong>.
          </p>
          <Aside>Limiting depth is the simplest fix. Later in the book, models that average many trees are another.</Aside>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Pick a depth and watch both scores',
      body: (
        <>
          <p>Drag the depth slider. Find the depth where the score on new students is highest, then keep going and watch it fall.</p>
          <p>In Python, the scikit-learn library builds the same kind of tree in a few lines:</p>
          <CodeBlock code={code} />
        </>
      ),
    },
  ]
  const depths = [0, 1, 1, 3, 9]
  const stage = (active: number) => (active < depths.length ? <TreeFigure key={active} depth={depths[active]} showGini={active === 2} /> : <TreeFigure key="lab" depth={3} interactive />)
  return (
    <ChapterShell
      id="decision-trees"
      steps={steps}
      stage={stage}
      hint="Scroll to grow the tree"
      takeaways={[
        'A decision tree predicts by asking a series of yes-or-no questions about the features.',
        'At each step it picks the question that leaves the two sides least mixed, measured by Gini impurity.',
        'Each leaf predicts the most common outcome among the training examples that reach it.',
        'Deep trees fit their training data almost perfectly but do worse on new data: overfitting.',
        'Limiting the depth trades a little training accuracy for better predictions on new data.',
      ]}
      checks={[
        {
          question: 'A group holds 5 passes and 5 fails. What is its Gini impurity?',
          options: ['0', '0.5', '1'],
          answer: 1,
          explain: '1 − 0.5² − 0.5² = 0.5, the most mixed a two-outcome group can be.',
        },
        {
          question: 'A tree scores 100% on its training data and 70% on new data. What is the likely problem?',
          options: ['It is too shallow', 'It is overfitting', 'The data has too few features'],
          answer: 1,
          explain: 'A large gap between training and new-data scores is the sign of overfitting.',
        },
      ]}
      exercises={[
        <>For one leaf in the depth-3 figure, write out its questions as a single if-statement in Python.</>,
        <>Compute the Gini impurity of a group with 8 passes and 2 fails by hand.</>,
        <>
          With scikit-learn installed, fit <code>DecisionTreeClassifier</code> to the iris dataset with depths 1 to 6 and print both scores.
        </>,
      ]}
    />
  )
}
