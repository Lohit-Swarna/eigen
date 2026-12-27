import { useMemo, useState } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { accuracyOf, dataset, linear, naiveBayes, nearest, tree, type Model, type Shape } from '../../lib/classifiers'
import { indigo, ink, ink2, ochre, paper3 } from '../../lib/palette'
import type { Labelled } from '../../lib/ml'

const ALGOS = {
  data: { name: 'The data', fit: null },
  linear: { name: 'Linear classifier', fit: linear },
  bayes: { name: 'Naive Bayes', fit: naiveBayes },
  knn: { name: 'k-nearest neighbours (k = 7)', fit: nearest(7) },
  tree: { name: 'Decision tree (depth 5)', fit: tree(5) },
} as const
type Algo = keyof typeof ALGOS
const COL = [ochre, indigo]

const S = 360
const OX = 40
const OY = 16
const N = 48

function Board({ algo, shape }: { algo: Algo; shape: Shape }) {
  const train = useMemo(() => dataset(shape, 160, 7), [shape])
  const test = useMemo(() => dataset(shape, 400, 99), [shape])
  const fit = ALGOS[algo].fit as ((p: Labelled[]) => Model) | null
  const model = useMemo(() => (fit ? fit(train) : null), [fit, train])
  const cells = useMemo(() => {
    if (!model) return []
    const out: { i: number; j: number; c: number }[] = []
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) out.push({ i, j, c: model((i + 0.5) / N, 1 - (j + 0.5) / N) })
    return out
  }, [model])
  const tr = model ? accuracyOf(model, train) : 0
  const te = model ? accuracyOf(model, test) : 0
  return (
    <Figure2D
      read={
        model ? (
          <>
            <Read k="method" v={ALGOS[algo].name} />
            <Read k="right on training points" v={`${Math.round(tr * 100)}%`} />
            <Read k="right on new points" v={`${Math.round(te * 100)}%`} tone="signal" />
          </>
        ) : (
          <Read k="points" v={`${train.length}, two kinds`} />
        )
      }
    >
      <svg viewBox="0 0 640 392" role="img" aria-label={`${ALGOS[algo].name} on ${shape}-shaped data`}>
        <rect x={OX} y={OY} width={S} height={S} fill={paper3} fillOpacity={0.5} />
        {cells.map((c) => (
          <rect key={`${c.i}-${c.j}`} x={OX + (c.i * S) / N} y={OY + (c.j * S) / N} width={S / N + 0.4} height={S / N + 0.4} fill={COL[c.c]} fillOpacity={0.16} className="fade" />
        ))}
        <rect x={OX} y={OY} width={S} height={S} fill="none" stroke={ink} />
        {train.map((p, i) => (
          <circle key={i} cx={OX + p.x * S} cy={OY + (1 - p.y) * S} r={3.6} fill={COL[p.c]} stroke="#faf8f3" strokeWidth={0.8} />
        ))}
        <g transform={`translate(${OX + S + 28}, ${OY + 10})`}>
          <text fontSize={15} fill={ink} className="serif" fontStyle="italic">
            {ALGOS[algo].name}
          </text>
          {DESC[algo].map((l, k) => (
            <text key={k} y={28 + k * 19} fontSize={12.5} fill={ink2}>
              {l}
            </text>
          ))}
        </g>
      </svg>
    </Figure2D>
  )
}

const DESC: Record<Algo, string[]> = {
  data: ['Two kinds of point in', 'interlocking crescents.', 'Each method must draw', 'a border between them.'],
  linear: ['Draws one straight line,', 'the best fit by least', 'squares. Fast and easy', 'to explain, but it can', 'only ever be straight.'],
  bayes: ['Models each kind as a', 'bell shape along each', 'axis, then asks which', 'is more likely. Curved', 'borders, very little data.'],
  knn: ['No training at all: a', 'new point takes the vote', 'of its 7 nearest. Any', 'shape of border, but', 'slow on big data.'],
  tree: ['Asks yes-or-no questions', 'about one feature at a', 'time, so its border is', 'made of steps. Easy to', 'read, prone to overfit.'],
}

function Lab() {
  const [algo, setAlgo] = useState<Exclude<Algo, 'data'>>('knn')
  const [shape, setShape] = useState<Shape>('rings')
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>
        <Board algo={algo} shape={shape} />
      </div>
      <ControlBar label="Gallery">
        <Segmented label="Method" value={algo} options={(['linear', 'bayes', 'knn', 'tree'] as const).map((a) => ({ value: a, label: a === 'knn' ? 'neighbours' : a === 'bayes' ? 'naive Bayes' : a }))} onChange={setAlgo} />
        <Segmented
          label="Data"
          value={shape}
          options={[
            { value: 'blobs', label: 'blobs' },
            { value: 'moons', label: 'crescents' },
            { value: 'rings', label: 'rings' },
          ]}
          onChange={setShape}
        />
      </ControlBar>
    </div>
  )
}

export default function KeyAlgorithms() {
  const steps: Step[] = [
    {
      title: 'One problem, several minds',
      caption: 'Two kinds of point to separate',
      body: (
        <>
          <p>
            The book describes seven key algorithms and models. Rather than list names, this lesson puts several widely used methods on the <em>same</em> data, so you can see how differently each one thinks. Compare them with the book’s seven as you read.
          </p>
          <p>The task: learn a border between the orange and blue points, so that any new point can be labelled.</p>
        </>
      ),
    },
    {
      title: 'Linear classifier',
      caption: 'One straight border',
      body: (
        <>
          <p>
            A linear model can only draw a straight line. On crescents that interlock, it gets the broad split right and the curved tips wrong. Its strength is simplicity: two weights and a bias you can read and explain.
          </p>
          <p>Linear regression, from Book III, is the same idea predicting a number instead of a side.</p>
        </>
      ),
    },
    {
      title: 'Naive Bayes',
      caption: 'Two bell shapes, compared',
      body: (
        <>
          <p>
            <strong>Naive Bayes</strong> summarises each kind of point by its average and spread on each axis, and labels a new point with whichever kind makes it more likely. “Naive” because it treats the two axes as unrelated.
          </p>
          <p>It needs very little data and is a classic for sorting text, such as spam filters counting words.</p>
        </>
      ),
    },
    {
      title: 'k-nearest neighbours',
      caption: 'A border of votes',
      body: (
        <>
          <p>
            Neighbours draw whatever border the data suggests, curved crescents included, because they learn nothing up front and simply ask the closest examples each time.
          </p>
          <p>The cost comes at prediction: every new point is compared with every training point.</p>
        </>
      ),
    },
    {
      title: 'Decision tree',
      caption: 'A border of steps',
      body: (
        <>
          <p>A tree’s border is made of horizontal and vertical steps, one per question. It follows the crescents well, and the readout shows the gap between training and new points that warns of overfitting.</p>
          <Aside>Forests of many trees, and boosted trees, smooth these steps out. They are among the most used models on tables of data.</Aside>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Every method on every shape',
      body: (
        <>
          <p>Pick a method and a data shape. Which methods handle the rings? Which one wins on the simple blobs, and is the winner worth its extra complexity there?</p>
          <Try>Watch the “new points” score, not the training score. That’s the one that matters.</Try>
        </>
      ),
    },
  ]
  const order: Algo[] = ['data', 'linear', 'bayes', 'knn', 'tree']
  const stage = (active: number) => (active < 5 ? <Board key={active} algo={order[active]} shape="moons" /> : <Lab />)
  return (
    <ChapterShell
      id="key-algorithms"
      steps={steps}
      stage={stage}
      hint="Scroll through the methods"
      takeaways={[
        'Different algorithms draw different kinds of border: straight, smooth, voted or stepped.',
        'Linear models are simple and explainable but can only draw straight borders.',
        'Naive Bayes compares simple probability shapes and needs little data.',
        'Nearest neighbours fit any shape but are slow to predict on large data.',
        'Trees draw stepped borders and overfit unless limited.',
        'Judge every method on new data, not on the data it trained on.',
      ]}
      checks={[
        {
          question: 'Points of one kind form a ring around the other kind. Which method will do worst?',
          options: ['Linear classifier', 'k-nearest neighbours', 'Decision tree'],
          answer: 0,
          explain: 'No straight line can separate a ring from its centre.',
        },
        {
          question: 'Which method does almost no work while training but a lot while predicting?',
          options: ['Naive Bayes', 'k-nearest neighbours', 'Linear classifier'],
          answer: 1,
          explain: 'Neighbours just store the examples and search them for every prediction.',
        },
      ]}
      exercises={[<>For each of the book’s seven algorithms, write one sentence saying what shape of border, or what kind of output, it produces.</>]}
    />
  )
}
