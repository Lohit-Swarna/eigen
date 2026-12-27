import { useState } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented } from '../../components/Controls'
import { Figure2D, Read } from '../../components/Figure2D'
import { CodeBlock } from '../../components/python/highlight'
import { ink, ink2, ink3, paper3, vermilion } from '../../lib/palette'

const ZONES = [
  { id: 'data', title: 'Data and maths', libs: ['NumPy', 'pandas', 'SciPy'], job: 'Hold, clean and compute on the data' },
  { id: 'classic', title: 'Classic machine learning', libs: ['scikit-learn', 'XGBoost', 'LightGBM'], job: 'Train models on tables of features' },
  { id: 'deep', title: 'Deep learning', libs: ['TensorFlow', 'Keras', 'PyTorch'], job: 'Build and train neural networks' },
  { id: 'text', title: 'Language', libs: ['NLTK', 'spaCy'], job: 'Split, tag and understand text' },
  { id: 'vision', title: 'Images', libs: ['OpenCV', 'Pillow'], job: 'Load, transform and analyse pictures' },
  { id: 'plots', title: 'Seeing results', libs: ['Matplotlib', 'Seaborn'], job: 'Chart data and model results' },
] as const
type ZoneId = (typeof ZONES)[number]['id']

function Map({ on }: { on: ZoneId | null }) {
  return (
    <svg viewBox="0 0 680 400" role="img" aria-label="Map of machine learning libraries grouped by the job they do">
      {ZONES.map((z, i) => {
        const x = 20 + (i % 3) * 220
        const y = 40 + Math.floor(i / 3) * 170
        const lit = on === z.id
        const dim = on !== null && !lit
        return (
          <g key={z.id} style={{ opacity: dim ? 0.35 : 1, transition: 'opacity .5s' }}>
            <rect x={x} y={y} width={200} height={150} fill={lit ? '#faf8f3' : paper3} fillOpacity={lit ? 1 : 0.6} stroke={ink} strokeWidth={lit ? 1.4 : 0.8} />
            {lit && <rect x={x} y={y} width={200} height={3} fill={vermilion} className="fade" />}
            <text x={x + 12} y={y + 26} fontSize={14} fill={ink} className="serif" fontStyle="italic">
              {z.title}
            </text>
            {z.libs.map((l, k) => (
              <g key={l}>
                <rect x={x + 12} y={y + 42 + k * 30} width={l.length * 8 + 16} height={22} fill="#faf8f3" stroke={lit ? vermilion : ink3} strokeWidth={0.8} />
                <text x={x + 20} y={y + 57 + k * 30} fontSize={12} fill={ink} className="mono">
                  {l}
                </text>
              </g>
            ))}
          </g>
        )
      })}
      <text x={20} y={24} fontSize={12} fill={ink2}>
        Grouped by the job each library does. Most are built on NumPy’s arrays.
      </text>
    </svg>
  )
}

const CODE: Record<string, string> = {
  classic: `from xgboost import XGBClassifier

model = XGBClassifier(n_estimators=200, max_depth=4)
model.fit(X_train, y_train)          # the same fit / predict
print(model.score(X_test, y_test))   # pattern as scikit-learn`,
  deep: `import torch
from torch import nn

model = nn.Sequential(
    nn.Linear(2, 8), nn.ReLU(),    # a hidden layer of 8 neurons
    nn.Linear(8, 1),
)
prediction = model(torch.tensor([[0.5, -1.0]]))`,
  text: `import spacy

nlp = spacy.load("en_core_web_sm")   # a small English model
doc = nlp("Asha moved to Chennai in 2024.")
for word in doc.ents:
    print(word.text, word.label_)    # names, places, dates`,
  vision: `import cv2

img = cv2.imread("street.jpg")
gray = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
edges = cv2.Canny(gray, 100, 200)    # outlines of shapes
cv2.imwrite("edges.jpg", edges)`,
  plots: `import seaborn as sns

sns.scatterplot(data=df, x="hours", y="score", hue="passed")`,
}

function Lab() {
  const [z, setZ] = useState<ZoneId>('deep')
  const zone = ZONES.find((x) => x.id === z)!
  return (
    <Figure2D
      read={
        <>
          <Read k="job" v={zone.job} />
          <Read k="libraries" v={zone.libs.join(', ')} tone="signal" />
        </>
      }
      controls={
        <ControlBar label="Job">
          <Segmented label="Job" value={z} options={ZONES.map((x) => ({ value: x.id, label: x.title }))} onChange={setZ} />
        </ControlBar>
      }
    >
      <Map on={z} />
    </Figure2D>
  )
}

export default function MlLibraries() {
  const steps: Step[] = [
    {
      title: 'A map, by job',
      caption: 'Six jobs, the libraries that do them',
      body: (
        <>
          <p>
            The book lists twelve libraries that machine learning work leans on. Rather than learn names in a row, it helps to know what <em>job</em> each one does. This map groups widely used libraries by job; read the book’s twelve against it and place each one.
          </p>
          <p>A real project usually uses one library from several boxes: pandas to prepare the data, a model library to train, Matplotlib to look at the result.</p>
        </>
      ),
    },
    {
      title: 'Data and maths',
      caption: 'The foundation every other box stands on',
      body: (
        <>
          <p>
            NumPy, pandas and SciPy had their own lesson in Book II. They come first here because every other library expects data in their shape: NumPy arrays or pandas tables.
          </p>
        </>
      ),
    },
    {
      title: 'Classic machine learning',
      caption: 'Models for tables of features',
      body: (
        <>
          <p>
            <strong>scikit-learn</strong> covers most classic models: trees, nearest neighbours, regression, clustering. <strong>XGBoost</strong> and <strong>LightGBM</strong> specialise in boosted trees, many small trees added together, which often win on tabular data.
          </p>
          <CodeBlock code={CODE.classic} />
        </>
      ),
    },
    {
      title: 'Deep learning',
      caption: 'Layers, trained on large data',
      body: (
        <>
          <p>
            <strong>TensorFlow</strong> (usually through its friendlier layer, <strong>Keras</strong>) and <strong>PyTorch</strong> build neural networks layer by layer and train them on graphics cards. The network in the next lesson is the same kind of thing, small enough to watch.
          </p>
          <CodeBlock code={CODE.deep} />
        </>
      ),
    },
    {
      title: 'Text and images',
      caption: 'Specialists for language and pictures',
      body: (
        <>
          <p>
            Language and images need their own preparation before any model sees them. <strong>spaCy</strong> and <strong>NLTK</strong> split text into words and find names and dates; <strong>OpenCV</strong> and <strong>Pillow</strong> load, resize and transform pictures.
          </p>
          <CodeBlock code={CODE.text} />
          <Aside>Libraries change quickly. Check each one’s own documentation for its current version before you install it.</Aside>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Pick a job to see its libraries',
      body: (
        <>
          <p>Choose a job under the figure. Then, for a project you’d like to try, write down which box each step would come from.</p>
          <Try>Plan: predict house prices from a CSV. Which three boxes do you need?</Try>
        </>
      ),
    },
  ]
  const order: (ZoneId | null)[] = [null, 'data', 'classic', 'deep', 'text']
  const stage = (active: number) =>
    active < 5 ? (
      <Figure2D read={<Read k="job" v={order[active] ? ZONES.find((z) => z.id === order[active])!.job : 'all six'} />}>
        <Map on={order[active]} />
      </Figure2D>
    ) : (
      <Lab />
    )
  return (
    <ChapterShell
      id="ml-libraries"
      steps={steps}
      stage={stage}
      hint="Scroll across the map"
      takeaways={[
        'Group libraries by the job they do: data, classic models, deep learning, text, images, charts.',
        'NumPy and pandas sit underneath almost everything else.',
        'scikit-learn and the boosting libraries share the fit, predict and score pattern.',
        'TensorFlow with Keras, and PyTorch, build and train neural networks.',
        'A real project picks one library from each box it needs.',
      ]}
      checks={[
        {
          question: 'You need to find the people and places mentioned in thousands of news articles. Which library fits?',
          options: ['OpenCV', 'spaCy', 'Seaborn'],
          answer: 1,
          explain: 'Finding names and places in text is a language task.',
        },
        {
          question: 'Which pair are both deep learning libraries?',
          options: ['pandas and NumPy', 'PyTorch and TensorFlow', 'XGBoost and Matplotlib'],
          answer: 1,
          explain: 'PyTorch and TensorFlow build and train neural networks.',
        },
      ]}
      exercises={[<>Take the book’s list of twelve libraries and place each one in a box on this map.</>]}
    />
  )
}
