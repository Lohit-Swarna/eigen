import { useState } from 'react'
import { Aside, ChapterShell, type Step } from '../../components/ChapterShell'
import { Figure2D, Read } from '../../components/Figure2D'
import { indigo, ink, ink2, ink3, ochre, paper3, vermilion } from '../../lib/palette'

type Ring = 0 | 1 | 2
const RINGS = [
  { name: 'Artificial intelligence', short: 'AI', note: 'machines doing tasks that seem to need intelligence', cx: 330, cy: 210, rx: 300, ry: 190, c: ink },
  { name: 'Machine learning', short: 'ML', note: 'the rule is learned from data', cx: 380, cy: 236, rx: 210, ry: 140, c: indigo },
  { name: 'Deep learning', short: 'DL', note: 'many layers learn their own features', cx: 430, cy: 262, rx: 112, ry: 80, c: vermilion },
]
const EXAMPLES: { t: string; r: Ring; why: string; at: [number, number] }[] = [
  { t: 'route planner', r: 0, why: 'searches the map with a fixed method; nothing is learned', at: [64, 200] },
  { t: 'chess by search', r: 0, why: 'looks ahead through moves using hand-written scoring', at: [68, 282] },
  { t: 'tax rules engine', r: 0, why: 'follows rules experts wrote down', at: [262, 60] },
  { t: 'spam filter', r: 1, why: 'learns which words signal spam from labelled mail', at: [200, 238] },
  { t: 'price model', r: 1, why: 'regression learned from past house sales', at: [206, 298] },
  { t: 'decision tree', r: 1, why: 'learns its questions from examples (Book I)', at: [420, 152] },
  { t: 'photo recognition', r: 2, why: 'layers learn edges, then shapes, then objects', at: [360, 250] },
  { t: 'speech to text', r: 2, why: 'deep networks learn sounds from hours of audio', at: [370, 302] },
]

function Rings({ upTo, placed, pick }: { upTo: number; placed: Set<number>; pick?: number }) {
  return (
    <svg viewBox="0 0 660 420" role="img" aria-label="Nested rings: deep learning inside machine learning inside artificial intelligence">
      {RINGS.map((r, i) => (
        <g key={i} style={{ opacity: i <= upTo ? 1 : 0.18, transition: 'opacity .6s' }}>
          <ellipse cx={r.cx} cy={r.cy} rx={r.rx} ry={r.ry} fill={i === 0 ? paper3 : '#faf8f3'} fillOpacity={i === 0 ? 0.5 : 0.7} stroke={r.c} strokeWidth={i === upTo ? 1.8 : 1} />
          <text x={r.cx - r.rx * 0.55} y={r.cy - r.ry + 26} fontSize={14} fill={r.c} className="serif" fontStyle="italic">
            {r.name}
          </text>
        </g>
      ))}
      {EXAMPLES.map((e, i) =>
        placed.has(i) ? (
          <g key={i} className="fade">
            <rect x={e.at[0] - 4} y={e.at[1] - 14} width={e.t.length * 7 + 8} height={20} fill={i === pick ? ochre : '#faf8f3'} fillOpacity={i === pick ? 0.25 : 1} stroke={RINGS[e.r].c} strokeWidth={0.8} />
            <text x={e.at[0]} y={e.at[1]} fontSize={12} fill={ink} className="mono">
              {e.t}
            </text>
          </g>
        ) : null,
      )}
    </svg>
  )
}

function Features() {
  return (
    <svg viewBox="0 0 660 420" role="img" aria-label="Layers of a deep network learning edges, then parts, then whole objects">
      {['layer 1: edges', 'layer 2: parts', 'layer 3: objects'].map((t, i) => (
        <g key={t} className="fade" style={{ animationDelay: `${i * 0.35}s` }}>
          <rect x={40 + i * 210} y={90} width={170} height={170} fill="#faf8f3" stroke={ink} />
          <text x={125 + i * 210} y={290} textAnchor="middle" fontSize={13} fill={ink}>
            {t}
          </text>
          {i === 0 &&
            [0, 1, 2, 3].map((k) => (
              <line key={k} x1={70 + (k % 2) * 70} y1={120 + Math.floor(k / 2) * 70} x2={110 + (k % 2) * 70} y2={k % 3 ? 160 + Math.floor(k / 2) * 70 : 120 + Math.floor(k / 2) * 70} stroke={ink2} strokeWidth={3} />
            ))}
          {i === 1 && (
            <g stroke={indigo} strokeWidth={3} fill="none">
              <circle cx={300} cy={140} r={18} />
              <path d="M370 120 l20 30 l-40 0 z" />
              <path d="M280 200 q25 -30 50 0" />
              <rect x={350} y={190} width={36} height={30} />
            </g>
          )}
          {i === 2 && (
            <g stroke={vermilion} strokeWidth={3} fill="none">
              <circle cx={535} cy={165} r={46} />
              <circle cx={520} cy={155} r={5} fill={vermilion} />
              <circle cx={552} cy={155} r={5} fill={vermilion} />
              <path d="M515 185 q20 16 40 0" />
              <path d="M498 130 l12 -26 l14 22 M572 130 l-12 -26 l-14 22" />
            </g>
          )}
          {i < 2 && <path d={`M${214 + i * 210} 175 h28 m-6 -5 l6 5 l-6 5`} stroke={ink} fill="none" />}
        </g>
      ))}
      <text x={40} y={60} fontSize={14} fill={ink} className="serif" fontStyle="italic">
        Nobody tells the network what an edge or an ear is. The layers learn them.
      </text>
      <text x={40} y={340} fontSize={12} fill={ink3}>
        A sketch of the idea, not a picture of a real network’s features.
      </text>
    </svg>
  )
}

function Table() {
  const rows = [
    ['', 'Rules by hand', 'Machine learning', 'Deep learning'],
    ['Who writes the rule', 'a person', 'learned from data', 'learned from data'],
    ['Who picks the features', 'a person', 'usually a person', 'learned by the layers'],
    ['Data needed', 'none', 'hundreds to thousands', 'often millions'],
    ['Easy to explain', 'yes', 'often', 'rarely'],
  ]
  return (
    <svg viewBox="0 0 660 420" role="img" aria-label="Table comparing hand-written rules, machine learning and deep learning">
      {rows.map((r, i) => (
        <g key={i} className="fade" style={{ animationDelay: `${i * 0.12}s` }}>
          {i > 0 && i % 2 === 1 && <rect x={20} y={60 + i * 56 - 34} width={620} height={56} fill={paper3} fillOpacity={0.6} />}
          {r.map((c, k) => (
            <text key={k} x={[30, 210, 350, 500][k]} y={60 + i * 56} fontSize={i === 0 ? 12 : 13} fill={i === 0 ? [ink, ink, indigo, vermilion][k] : k === 0 ? ink2 : ink} fontWeight={i === 0 ? 600 : 400}>
              {c}
            </text>
          ))}
        </g>
      ))}
      <line x1={20} x2={640} y1={72} y2={72} stroke={ink} />
    </svg>
  )
}

function Lab() {
  const [placed, setPlaced] = useState<Set<number>>(new Set())
  const [last, setLast] = useState<number | undefined>()
  const remaining = EXAMPLES.map((_, i) => i).filter((i) => !placed.has(i))
  return (
    <Figure2D
      read={last !== undefined ? <><Read k={EXAMPLES[last].t} v={RINGS[EXAMPLES[last].r].short} tone="signal" /><Read k="because it" v={EXAMPLES[last].why} /></> : <Read k="placed" v={`0 of ${EXAMPLES.length}`} />}
      controls={
        <div className="controls" role="group" aria-label="Examples to place">
          {remaining.length ? (
            remaining.map((i) => (
              <button
                key={i}
                className="btn small"
                onClick={() => {
                  setPlaced(new Set([...placed, i]))
                  setLast(i)
                }}
              >
                {EXAMPLES[i].t}
              </button>
            ))
          ) : (
            <button className="btn small" onClick={() => (setPlaced(new Set()), setLast(undefined))}>
              Start again
            </button>
          )}
        </div>
      }
    >
      <Rings upTo={2} placed={placed} pick={last} />
    </Figure2D>
  )
}

export default function AiMlDl() {
  const all = new Set(EXAMPLES.map((_, i) => i))
  const upto = (r: number) => new Set(EXAMPLES.map((e, i) => (e.r <= r ? i : -1)).filter((i) => i >= 0))
  const steps: Step[] = [
    {
      title: 'Artificial intelligence: the big circle',
      caption: 'Programs that do tasks we’d call intelligent',
      body: (
        <>
          <p>
            <strong>Artificial intelligence</strong> is the broadest of the three terms: any program that does a task we would call intelligent if a person did it, such as planning a route or playing chess.
          </p>
          <p>Plenty of AI involves no learning at all. A route planner searches a map with a fixed method; a tax engine follows rules that experts wrote down.</p>
        </>
      ),
    },
    {
      title: 'Machine learning: rules from data',
      caption: 'The middle ring learns its rule from examples',
      body: (
        <>
          <p>
            <strong>Machine learning</strong> is the part of AI where the rule is learned from data rather than written by hand. Every model so far in this book lives here: decision trees, the single neuron, linear regression.
          </p>
          <p>A person still usually chooses the features, the measurements the model looks at, like the width and sweetness of a fruit.</p>
        </>
      ),
    },
    {
      title: 'Deep learning: many layers',
      caption: 'The innermost ring: networks with many layers',
      body: (
        <>
          <p>
            <strong>Deep learning</strong> is machine learning with neural networks of many layers. Its big difference is that the layers learn useful features for themselves, straight from raw data like pixels or sound.
          </p>
          <p>That is why deep learning took over image recognition, speech and language, where the right features are hard for people to write down.</p>
        </>
      ),
    },
    {
      title: 'Features learned layer by layer',
      caption: 'Edges, then parts, then objects',
      body: (
        <>
          <p>In an image network, early layers respond to simple patterns such as edges. Later layers combine those into parts, and later still into whole objects.</p>
          <Aside>Today’s chatbots and image generators are deep learning too, trained on very large amounts of text and pictures. They sit in the innermost ring.</Aside>
        </>
      ),
    },
    {
      title: 'Side by side',
      caption: 'What changes from ring to ring',
      body: <p>Moving inward, the computer takes over more of the work, first the rule and then the features, and needs more data to do it. What you give up is how easily you can explain a decision.</p>,
    },
    {
      title: 'Your turn',
      caption: 'Place each example in its ring',
      body: <p>Press an example under the figure to place it, and read why it belongs where it lands. Before each press, guess the ring yourself.</p>,
    },
  ]
  const stage = (active: number) => {
    if (active === 0) return <Figure2D read={<Read k="ring" v="AI" />}><Rings upTo={0} placed={upto(0)} /></Figure2D>
    if (active === 1) return <Figure2D read={<Read k="ring" v="ML" />}><Rings upTo={1} placed={upto(1)} /></Figure2D>
    if (active === 2) return <Figure2D read={<Read k="ring" v="DL" />}><Rings upTo={2} placed={all} /></Figure2D>
    if (active === 3) return <Figure2D read={<Read k="inside a deep network" v="features" />}><Features /></Figure2D>
    if (active === 4) return <Figure2D read={<Read k="compare" v="three approaches" />}><Table /></Figure2D>
    return <Lab />
  }
  return (
    <ChapterShell
      id="ai-ml-dl"
      steps={steps}
      stage={stage}
      hint="Scroll inward"
      takeaways={[
        'AI is the broad goal of programs doing intelligent tasks, with or without learning.',
        'Machine learning is the part of AI that learns its rules from data.',
        'Deep learning is machine learning with many-layered neural networks that learn their own features.',
        'Moving inward, models need more data and become harder to explain.',
      ]}
      checks={[
        {
          question: 'A chess program that searches moves using a scoring formula written by experts is…',
          options: ['AI but not machine learning', 'Machine learning', 'Deep learning'],
          answer: 0,
          explain: 'Nothing is learned from data, so it sits in the outer ring only.',
        },
        {
          question: 'What mainly sets deep learning apart from other machine learning?',
          options: ['It uses more computers', 'Its layers learn the features themselves', 'It doesn’t need data'],
          answer: 1,
          explain: 'Deep networks learn useful features from raw data instead of being handed them.',
        },
      ]}
      exercises={[<>Find two apps on your phone and decide which ring each feature you use belongs in.</>]}
    />
  )
}
