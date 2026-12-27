import { attention } from '../../lib/math/attention'

/**
 * A hand-built, tiny attention layer whose numbers can be read like a story.
 * Each token's embedding is a list of human-readable features (real models
 * learn thousands of unnamed ones), plus two positional features.
 */
export const FEATURES = ['noun', 'animate', 'object', 'describes', 'pronoun', 'function', 'wants-animate', 'wants-object', 'verb'] as const
const THETA = 0.35

type F = Partial<Record<(typeof FEATURES)[number], number>>
const tok = (text: string, f: F) => ({ text, f })

export const SENTENCE = (ending: 'tired' | 'soft') => [
  tok('The', { function: 1 }),
  tok('cat', { noun: 1, animate: 1 }),
  tok('sat', { verb: 1 }),
  tok('on', { function: 1 }),
  tok('the', { function: 1 }),
  tok('mat', { noun: 1, object: 1 }),
  tok('because', { function: 1 }),
  tok('it', { pronoun: 1 }),
  tok('was', { function: 1 }),
  ending === 'tired' ? tok('tired', { describes: 1, 'wants-animate': 1 }) : tok('soft', { describes: 1, 'wants-object': 1 }),
]

export function embed(tokens: ReturnType<typeof SENTENCE>): number[][] {
  return tokens.map((t, i) => [...FEATURES.map((k) => t.f[k] ?? 0), Math.cos(i * THETA), Math.sin(i * THETA)])
}

const D = FEATURES.length + 2
const zeros = () => Array.from({ length: D }, () => [0, 0, 0])
const idx = (k: (typeof FEATURES)[number]) => FEATURES.indexOf(k)
const G = 1.25

/** Head A, the "who am I about?" head: descriptors, pronouns and verbs look for nouns of the right kind. */
function headA() {
  const Wq = zeros()
  const Wk = zeros()
  const Wv = zeros()
  Wq[idx('describes')] = [0, 0, 1.2 * G]
  Wq[idx('pronoun')] = [0.5 * G, 0.5 * G, 1.5 * G]
  Wq[idx('wants-animate')] = [1.6 * G, 0, 0]
  Wq[idx('wants-object')] = [0, 1.6 * G, 0]
  Wq[idx('verb')] = [1.4 * G, 0, 0.8 * G]
  Wk[idx('noun')] = [0, 0, 1.3 * G]
  Wk[idx('animate')] = [1.5 * G, 0, 0]
  Wk[idx('object')] = [0, 1.5 * G, 0]
  Wv[idx('animate')] = [1.8, 0, 0.4]
  Wv[idx('object')] = [0, 1.8, 0.4]
  Wv[idx('noun')] = [0, 0, 1.1]
  Wv[idx('describes')] = [0.5, 0.5, -0.7]
  Wv[idx('verb')] = [0.9, -0.5, -0.5]
  return { Wq, Wk, Wv }
}

/**
 * Head B, a "neighbourhood" head built from the positional features: the
 * query is the position rotated back by one step, so each token prefers the
 * token just before it, and nearby tokens next.
 */
function headB() {
  const Wq = zeros()
  const Wk = zeros()
  const Wv = zeros()
  const c = Math.cos(THETA)
  const s = Math.sin(THETA)
  const S = 3
  Wq[FEATURES.length] = [S * c, -S * s, 0]
  Wq[FEATURES.length + 1] = [S * s, S * c, 0]
  Wk[FEATURES.length] = [3, 0, 0]
  Wk[FEATURES.length + 1] = [0, 3, 0]
  Wv[FEATURES.length] = [0.8, 0, 0]
  Wv[FEATURES.length + 1] = [0, 0.8, 0]
  Wv[idx('noun')] = [0, 0, 0.8]
  return { Wq, Wk, Wv }
}

export const HEADS = { A: headA(), B: headB() }

export function run(ending: 'tired' | 'soft', head: 'A' | 'B', causal: boolean, temperature: number) {
  const tokens = SENTENCE(ending)
  const X = embed(tokens)
  const { Wq, Wk, Wv } = HEADS[head]
  return { tokens, ...attention(X, Wq, Wk, Wv, { causal, temperature }) }
}
