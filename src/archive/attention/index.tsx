import { Html, Line, OrbitControls, QuadraticBezierLine } from '@react-three/drei'
import { useMemo, useState } from 'react'
import * as THREE from 'three'
import { ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Segmented, Slider } from '../../components/Controls'
import { Stage } from '../../components/Stage'
import { Tex } from '../../components/Tex'
import { CameraRig } from '../../components/three/CameraRig'
import { Arrow } from '../../components/three/Primitives'
import { run } from './model'

type V3 = [number, number, number]
const N = 10
/** Tokens sit on a shallow arc facing the camera; the query/key space floats above it. */
const tokenPos = (i: number): V3 => {
  const a = Math.PI * (i / (N - 1))
  return [-Math.cos(a) * 3.9, -1.7, -Math.sin(a) * 2.6]
}
const SPACE_O: V3 = [0, 1.4, -1.2]
const VS = 0.72
const vs = (v: number[]): V3 => [SPACE_O[0] + v[0] * VS, SPACE_O[1] + v[2] * VS, SPACE_O[2] - v[1] * VS]
const hue = (i: number) => `hsl(${(i / N) * 300 + 190}, 85%, 66%)`

function TokenTile({ i, text, active, weight, label }: { i: number; text: string; active: boolean; weight: number | null; label: string | null }) {
  const p = tokenPos(i)
  const glow = weight === null ? 0.6 : 0.25 + weight * 2.4
  return (
    <group position={p}>
      <mesh>
        <boxGeometry args={[0.84, 0.42, 0.1]} />
        <meshBasicMaterial color={new THREE.Color(active ? '#ffffff' : hue(i)).multiplyScalar(active ? 1.6 : glow)} toneMapped={false} transparent opacity={0.9} />
      </mesh>
      <Html center position={[0, 0, 0.1]} style={{ pointerEvents: 'none' }} zIndexRange={[6, 0]}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 13, color: '#05060b', whiteSpace: 'nowrap' }}>{text}</div>
      </Html>
      {label && (
        <Html center position={[0, -0.6, 0]} style={{ pointerEvents: 'none' }} zIndexRange={[6, 0]}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: '#eef0ff', whiteSpace: 'nowrap', textShadow: '0 2px 8px #000' }}>{label}</div>
        </Html>
      )}
    </group>
  )
}

function Heatmap({ weights, tokens, query }: { weights: number[][]; tokens: { text: string }[]; query: number }) {
  const cell = 17
  return (
    <svg viewBox={`0 0 ${cell * N + 54} ${cell * N + 50}`} width="100%" role="img" aria-label="Attention weight matrix: rows are queries, columns are keys.">
      {tokens.map((t, j) => (
        <text key={'c' + j} x={54 + j * cell + cell / 2} y={44} transform={`rotate(-50 ${54 + j * cell + cell / 2} 44)`} fontSize={9} fill="#7c829f" fontFamily="var(--font-mono)">
          {t.text}
        </text>
      ))}
      {weights.map((row, i) => (
        <g key={i}>
          <text x={50} y={50 + i * cell + cell * 0.68} textAnchor="end" fontSize={9} fill={i === query ? '#fff' : '#7c829f'} fontFamily="var(--font-mono)">
            {tokens[i].text}
          </text>
          {row.map((wgt, j) => (
            <rect key={j} x={54 + j * cell} y={50 + i * cell} width={cell - 1.5} height={cell - 1.5} rx={2} fill={`rgba(192, 132, 252, ${Math.min(1, 0.05 + wgt * 1.1)})`} stroke={i === query ? '#ffffff' : 'none'} strokeWidth={i === query ? 0.8 : 0} />
          ))}
        </g>
      ))}
    </svg>
  )
}

interface Settings {
  query: number
  ending: 'tired' | 'soft'
  head: 'A' | 'B'
  causal: boolean
  temperature: number
}

const SHOTS: { cam: V3; target: V3 }[] = [
  { cam: [0, 0.2, 11.5], target: [0, -1, -1.2] },
  { cam: [2.4, 2.4, 5.2], target: [0.6, 1.9, -1.2] },
  { cam: [0.8, 1.4, 11], target: [0, 0, -1.2] },
  { cam: [0, 2.2, 12], target: [0, -0.4, -1.2] },
  { cam: [-2.2, 2.4, 5], target: [0.4, 1.8, -1.2] },
  { cam: [0, 2.4, 12.5], target: [0, 0, -1.2] },
  { cam: [0, 2.4, 12.5], target: [0, 0, -1.2] },
  { cam: [0, 2.6, 13], target: [0, 0, -1.2] },
]

export default function Attention() {
  const [s, setS] = useState<Settings>({ query: 9, ending: 'tired', head: 'A', causal: false, temperature: 1 })

  const steps: Step[] = [
    {
      title: 'Words need context',
      body: (
        <>
          <p>
            A language model reads text as <strong>tokens</strong>, and turns each one into a vector of numbers, its <strong>embedding</strong>. But a word's meaning depends on its neighbours. In
          </p>
          <p style={{ fontSize: 19, color: 'var(--text)' }}>“The cat sat on the mat because it was tired.”</p>
          <p>
            the word <em>tired</em> is about the cat. Change one word to <em>soft</em> and it is about the mat. <strong>Attention</strong> is the mechanism that lets every token gather information from the tokens that matter to it.
          </p>
        </>
      ),
    },
    {
      title: 'Every token asks, and every token answers',
      body: (
        <>
          <p>Each token's embedding <Tex>{'x'}</Tex> is multiplied by three learned matrices, giving three new vectors:</p>
          <Tex block>{'q = W_Q x \\quad\\text{(what am I looking for?)}'}</Tex>
          <Tex block>{'k = W_K x \\quad\\text{(what do I contain?)}'}</Tex>
          <Tex block>{'v = W_V x \\quad\\text{(what will I pass on?)}'}</Tex>
          <p>
            Above the sentence is the 3D space where queries and keys live. The white arrow is the <strong>query</strong> of <em>tired</em>; the coloured arrows are every token's <strong>key</strong>. Most function words have tiny keys: in this head, they have little to offer.
          </p>
        </>
      ),
    },
    {
      title: 'Relevance is alignment',
      body: (
        <>
          <p>How relevant is token <Tex>{'j'}</Tex> to token <Tex>{'i'}</Tex>? Measure how well the query lines up with the key, using the dot product:</p>
          <Tex block>{'\\text{score}_{ij} = \\frac{q_i \\cdot k_j}{\\sqrt{d_k}}'}</Tex>
          <p>
            Arrows pointing the same way give a big score. The <Tex>{'\\sqrt{d_k}'}</Tex> keeps scores from growing just because vectors have more dimensions. The numbers under each token are the scores for <em>tired</em>: the key of <em>cat</em> points almost exactly where the query does.
          </p>
        </>
      ),
    },
    {
      title: 'Softmax turns scores into attention',
      body: (
        <>
          <p>Scores can be any size. A softmax turns them into positive weights that sum to one:</p>
          <Tex block>{'\\alpha_{ij} = \\frac{e^{\\text{score}_{ij}}}{\\sum_{j\'} e^{\\text{score}_{ij\'}}}'}</Tex>
          <p>
            The beams show the weights: <em>tired</em> spends most of its attention on <em>cat</em>. Because of the exponential, a modest lead in score becomes a big lead in attention.
          </p>
        </>
      ),
    },
    {
      title: 'Listening means mixing values',
      body: (
        <>
          <p>Now each token collects a weighted average of everyone's <strong>value</strong> vectors:</p>
          <Tex block>{'z_i = \\sum_j \\alpha_{ij}\\, v_j'}</Tex>
          <p>
            The white point is <Tex>{'z'}</Tex> for <em>tired</em>: it sits close to the value of <em>cat</em>. The new representation of <em>tired</em> now carries information about what is tired. Stack many such layers and tokens build up rich, context-aware meanings.
          </p>
        </>
      ),
    },
    {
      title: 'All tokens at once: one matrix product',
      body: (
        <>
          <p>Every token does this in parallel. Stack the queries, keys and values into matrices and the whole layer is one line:</p>
          <Tex block>{'\\operatorname{Attention}(Q, K, V) = \\operatorname{softmax}\\!\\left(\\frac{QK^\\top}{\\sqrt{d_k}}\\right) V'}</Tex>
          <p>
            The heatmap is the full matrix of weights: row <Tex>{'i'}</Tex> shows where token <Tex>{'i'}</Tex> looks. Notice <em>sat</em> looks at its subject <em>cat</em>, while <em>it</em> is split evenly between the two nouns: one layer alone can't resolve the pronoun.
          </p>
        </>
      ),
    },
    {
      title: 'Masks and many heads',
      body: (
        <>
          <p>
            A model that generates text must not peek at future words. A <strong>causal mask</strong> sets every score above the diagonal to <Tex>{'-\\infty'}</Tex>, so token <Tex>{'i'}</Tex> only sees tokens <Tex>{'j \\le i'}</Tex>. That is how GPT-style models work.
          </p>
          <p>
            Real transformers also run several <strong>heads</strong> side by side, each with its own <Tex>{'W_Q, W_K, W_V'}</Tex>. Head B here uses only position: its query is the position rotated back one step, so each token mostly attends to the word just before it.
          </p>
          <Try>Switch between head A and head B, and toggle the causal mask.</Try>
        </>
      ),
    },
    {
      title: 'Your turn: the attention lab',
      body: (
        <>
          <p>Pick any token as the query, change the last word of the sentence, switch heads, and adjust the softmax temperature.</p>
          <Try>Switch the ending between “tired” and “soft” and watch the last token change its mind.</Try>
          <Try>Turn the temperature up: attention spreads out. Turn it down: it locks onto one token.</Try>
          <p style={{ fontSize: 14, color: 'var(--text-3)' }}>These matrices were built by hand so every number has a story. A trained model learns its own, with hundreds of dimensions and dozens of heads per layer.</p>
        </>
      ),
    },
  ]

  const stage = (active: number) => {
    const free = active >= 7
    const cfg: Settings = free ? s : active === 6 ? { ...s, query: s.query, temperature: 1, ending: 'tired' } : { query: 9, ending: 'tired', head: 'A', causal: false, temperature: 1 }
    return <AttentionStage active={active} cfg={cfg} s={s} setS={setS} free={free} />
  }

  return (
    <ChapterShell
      id="attention"
      steps={steps}
      stage={stage}
      takeaways={[
        'Each token produces a query (what it seeks), a key (what it offers) and a value (what it passes on), all by learned linear maps.',
        'Relevance is the scaled dot product of a query with each key; softmax turns relevances into weights that sum to one.',
        'The output for a token is a weighted average of value vectors: context flows into its representation.',
        'The whole layer is softmax(QKᵀ/√d)V; causal masks hide the future and multiple heads learn different relationships.',
      ]}
      exercises={[
        'Why does dividing by √d_k matter more as the dimension grows? (Think about the variance of a dot product of random vectors.)',
        'With a causal mask, what does the first token attend to?',
        'Sketch a second layer that could resolve “it”: what would its query need to contain?',
      ]}
    />
  )
}

function AttentionStage({ active, cfg, s, setS, free }: { active: number; cfg: Settings; s: Settings; setS: React.Dispatch<React.SetStateAction<Settings>>; free: boolean }) {
  const r = useMemo(() => run(cfg.ending, cfg.head, cfg.causal, cfg.temperature), [cfg.ending, cfg.head, cfg.causal, cfg.temperature])
  const q = cfg.query
  const showSpace = active >= 1 && active !== 3 && active !== 5
  const showScores = active === 2
  const showBeams = active >= 3
  const showValues = active === 4 || free
  const showHeat = active >= 5
  const shot = SHOTS[Math.min(active, SHOTS.length - 1)]
  const w = r.weights[q]
  const top = tokenPos(q)
  return (
    <>
      <Stage label={`Self-attention over the sentence "${r.tokens.map((t) => t.text).join(' ')}". The selected query token is "${r.tokens[q].text}".`} camera={{ position: [0, 1.5, 12.5], fov: 48 }} bloom={0.8}>
        <color attach="background" args={['#06070e']} />
        <OrbitControls makeDefault enableDamping minDistance={3} maxDistance={26} />
        <CameraRig position={shot.cam} target={shot.target} />
        {r.tokens.map((t, i) => (
          <group
            key={i}
            onClick={(e) => {
              if (!free && active !== 6) return
              e.stopPropagation()
              setS((c) => ({ ...c, query: i }))
            }}
          >
            <TokenTile
              i={i}
              text={t.text}
              active={i === q && active >= 1}
              weight={showBeams ? w[i] : null}
              label={showScores ? (Number.isFinite(r.scores[q][i]) ? r.scores[q][i].toFixed(2) : '−∞') : showBeams ? `${(w[i] * 100).toFixed(0)}%` : null}
            />
          </group>
        ))}
        {showBeams &&
          r.tokens.map((_, j) => {
            if (w[j] < 0.004) return null
            const b = tokenPos(j)
            const mid: V3 = [(top[0] + b[0]) / 2, -0.6 + Math.abs(j - q) * 0.18, (top[2] + b[2]) / 2 + 0.6]
            return <QuadraticBezierLine key={`${q}-${j}-${cfg.head}-${cfg.ending}-${cfg.causal}`} start={[top[0], top[1] + 0.3, top[2]]} end={[b[0], b[1] + 0.3, b[2]]} mid={mid} color={hue(j)} lineWidth={0.5 + w[j] * 14} transparent opacity={0.25 + w[j] * 0.75} />
          })}
        {showSpace && (
          <group>
            <Arrow from={SPACE_O} to={vs([2.6, 0, 0])} color="#2c3160" width={1} head={0.1} />
            <Arrow from={SPACE_O} to={vs([0, 2.6, 0])} color="#2c3160" width={1} head={0.1} />
            <Arrow from={SPACE_O} to={vs([0, 0, 2.6])} color="#2c3160" width={1} head={0.1} />
            {!showValues &&
              r.K.map((k, j) =>
                Math.hypot(...k) > 0.05 ? <Arrow key={j} from={SPACE_O} to={vs(k)} color={hue(j)} width={2.2} head={0.14} opacity={0.9} /> : null,
              )}
            {!showValues &&
              r.K.map((k, j) =>
                Math.hypot(...k) > 0.3 ? (
                  <Html key={'l' + j} position={vs(k.map((x) => x * 1.12))} center style={{ pointerEvents: 'none' }} zIndexRange={[5, 0]}>
                    <div style={{ color: hue(j), fontSize: 12.5, fontFamily: 'var(--font-display)', whiteSpace: 'nowrap', textShadow: '0 2px 8px #000' }}>k · {r.tokens[j].text}</div>
                  </Html>
                ) : null,
              )}
            {!showValues && <Arrow from={SPACE_O} to={vs(r.Q[q])} color="#ffffff" width={3.5} head={0.18} />}
            {!showValues && (
              <Html position={vs(r.Q[q].map((x) => x * 1.1))} center style={{ pointerEvents: 'none' }} zIndexRange={[5, 0]}>
                <div style={{ color: '#fff', fontSize: 13, fontFamily: 'var(--font-display)', fontWeight: 600, whiteSpace: 'nowrap', textShadow: '0 2px 8px #000' }}>q · {r.tokens[q].text}</div>
              </Html>
            )}
            {showValues && (
              <>
                {r.V.map((v, j) => (
                  <group key={'v' + j}>
                    <mesh position={vs(v)}>
                      <sphereGeometry args={[0.06 + w[j] * 0.14, 16, 16]} />
                      <meshBasicMaterial color={new THREE.Color(hue(j)).multiplyScalar(1.4)} toneMapped={false} />
                    </mesh>
                    {w[j] > 0.04 && <Line points={[vs(v), vs(r.out[q])]} color={hue(j)} lineWidth={0.5 + w[j] * 4} transparent opacity={0.6} />}
                    {w[j] > 0.04 && (
                      <Html position={vs(v)} center style={{ pointerEvents: 'none' }} zIndexRange={[5, 0]}>
                        <div style={{ color: hue(j), fontSize: 12, transform: 'translateY(-16px)', whiteSpace: 'nowrap', textShadow: '0 2px 8px #000' }}>v · {r.tokens[j].text}</div>
                      </Html>
                    )}
                  </group>
                ))}
                <mesh position={vs(r.out[q])}>
                  <sphereGeometry args={[0.14, 20, 20]} />
                  <meshBasicMaterial color={new THREE.Color('#ffffff').multiplyScalar(2.4)} toneMapped={false} />
                </mesh>
                <Html position={vs(r.out[q])} center style={{ pointerEvents: 'none' }} zIndexRange={[5, 0]}>
                  <div style={{ color: '#fff', fontSize: 13, fontWeight: 600, transform: 'translate(24px, -14px)', whiteSpace: 'nowrap', textShadow: '0 2px 8px #000' }}>z · {r.tokens[q].text}</div>
                </Html>
              </>
            )}
          </group>
        )}
      </Stage>
      <div className="stage-hud" aria-live="polite">
        <div className="readout">
          query <b>{r.tokens[q].text}</b> · head <b>{cfg.head}</b>
          {cfg.causal && ' · causal'}
          {cfg.temperature !== 1 && ` · T = ${cfg.temperature.toFixed(2)}`}
          <br />
          top attention: <b>{r.tokens[w.indexOf(Math.max(...w))].text}</b> ({(Math.max(...w) * 100).toFixed(0)}%)
        </div>
        {showHeat && (
          <div className="readout" style={{ width: 'min(250px, 44%)' }}>
            <Heatmap weights={r.weights} tokens={r.tokens} query={q} />
          </div>
        )}
      </div>
      {(active === 6 || free) && (
        <ControlBar label="Attention controls">
          <Segmented label="Head" value={s.head} options={[{ value: 'A', label: 'Head A · meaning' }, { value: 'B', label: 'Head B · position' }]} onChange={(head) => setS((c) => ({ ...c, head }))} />
          <Segmented label="Mask" value={s.causal ? 'causal' : 'full'} options={[{ value: 'full', label: 'See all' }, { value: 'causal', label: 'Causal' }]} onChange={(v) => setS((c) => ({ ...c, causal: v === 'causal' }))} />
          {free && (
            <>
              <Segmented label="Last word" value={s.ending} options={[{ value: 'tired', label: '…tired' }, { value: 'soft', label: '…soft' }]} onChange={(ending) => setS((c) => ({ ...c, ending }))} />
              <Slider label="Temperature" min={0.2} max={3} step={0.05} value={s.temperature} onChange={(temperature) => setS((c) => ({ ...c, temperature }))} format={(v) => v.toFixed(2)} />
            </>
          )}
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Click a word to make it the query</span>
        </ControlBar>
      )}
    </>
  )
}
