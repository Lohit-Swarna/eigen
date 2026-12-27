import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { AT, cap, MAX } from './common'
import { contractsPlay } from './contracts.play'

const LARGER = `from Prim.Native.Nat use ℕ
from native.Bool use ltb
from std.Bool use cond

abbrev pub larger : ℕ → ℕ → ℕ
larger x y = cond (ltb x y) y x`

const row = Object.assign({}, ...['a', 'b', 'c', 'd', 'e'].map((v, i) => ({ [`c${i}`]: { k: 'crate' as const, x: 60 + i * 105, y: 90, value: v, kind: String(i), w: 90, h: 64, size: 20 } })))

const at = framesPicture(
  beats(
    { ...row, ...cap('a vector of 5. requires { index < length }') },
    { i: { k: 'crate', x: 60, y: 250, value: 'at(3)', kind: 'caller proves 3 < 5', w: 160, h: 64, size: 18, fill: C.sageSoft }, c3: { fill: C.sageSoft }, ...cap('the caller proves it, so the read needs no check at run time') },
    { j: { k: 'crate', x: 420, y: 250, value: 'at(7)', kind: 'can’t prove 7 < 5', w: 160, h: 64, size: 18, fill: C.redSoft }, ...cap('a call that can’t be proved stops the build, before it ever runs', C.red) },
  ),
  'Reading a vector where each caller proves the index fits',
)

const max = framesPicture(
  beats(
    { x: { k: 'token', x: 90, y: 120, r: 36, label: '3' }, y: { k: 'token', x: 90, y: 250, r: 36, label: '9' }, m: { k: 'crate', x: 240, y: 150, value: 'max', kind: 'fn max(x, y)', w: 150, h: 80, size: 22, fill: C.blueSoft }, ...cap('two numbers go in') },
    { o: { k: 'token', x: 520, y: 190, r: 36, label: '9' }, ...cap('9 comes out') },
    { e: { k: 'crate', x: 210, y: 20, value: 'ensures', kind: 'result ≡ larger x y', w: 210, h: 64, size: 18, fill: C.ochreSoft }, ...cap('ensures: for every x and y, the result is the larger one. Not just for 3 and 9', C.ink2) },
  ),
  'A max function and the promise it keeps for all inputs',
)

const spec = framesPicture(
  beats(
    { r: { k: 'crate', x: 30, y: 130, value: 'if x < y { y } else { x }', kind: 'the code that runs', w: 270, h: 80, size: 15, fill: C.paper }, ...cap('two descriptions of the same idea') },
    { s: { k: 'crate', x: 340, y: 130, value: 'cond (ltb x y) y x', kind: 'the spec, in AnTT', w: 270, h: 80, size: 15, fill: C.paper3 }, ...cap('the spec is maths. It never runs') },
    { eq: { k: 'text', x: 320, y: 175, text: '≡', size: 28, c: C.sage }, ...cap('the proof shows the code always matches the spec', C.sage) },
  ),
  'The code beside its specification',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'requires { index < length self.now } means…',
    options: ['Every caller must prove the index fits', 'The function checks the index when it runs'],
    answer: 0,
    explain: 'Nothing checks requires at run time; callers prove it.',
  },
  {
    kind: 'choose',
    prompt: 'ensures { Q } promises that Q holds…',
    options: ['If the function returns', 'Before the function starts'],
    answer: 0,
    explain: 'requires is before; ensures is after.',
  },
  {
    kind: 'choose',
    prompt: 'In AnTT, specs.larger x y is like…',
    options: ['specs::larger(x, y)', 'specs.larger * x * y'],
    answer: 0,
    explain: 'AnTT applies functions without parentheses.',
  },
  {
    kind: 'lines',
    prompt: 'Which line holds the promise about the result?',
    code: MAX,
    lang: 'rust',
    answer: 3,
    explain: 'The ensures clause.',
  },
]

export default function Contracts() {
  return (
    <PictureLesson
      track="rattle"
      lesson="contracts"
      scenes={[
        {
          title: 'Before: requires',
          say: 'requires is what every caller must prove. Then the function can skip the check.',
          code: AT,
          beats: [
            { line: 3, note: 'The rule.' },
            { line: 6, note: 'A fast, unchecked read.' },
            { line: 3, note: 'A call that can’t prove it.' },
          ],
          picture: at,
        },
        {
          title: 'After: ensures',
          say: 'ensures is what’s true when the function returns, for every input.',
          code: MAX,
          beats: [
            { line: 2, note: 'Two numbers.' },
            { line: 5, note: 'The larger.' },
            { line: 3, note: 'The promise.' },
          ],
          picture: max,
        },
        {
          title: 'The spec',
          say: 'Contracts talk in AnTT, a language for maths that never runs.',
          code: LARGER,
          beats: [
            { line: 5, note: 'Two naturals in, one out.' },
            { line: 6, note: 'The definition.' },
            { line: 6, note: 'Proved equal.' },
          ],
          picture: spec,
        },
      ]}
      guesses={{ 0: { at: 1, q: 'A caller asks for at(7) on 5 items and can’t prove it fits. When is that caught?', options: ['When it builds', 'When it runs'], answer: 0 } }}
      play={{
        title: 'Be the prover',
        prompt: 'Pick the check a caller makes. The picture shows every value that could get through, and whether any of them breaks the contract.',
        count: 3,
        node: contractsPlay,
      }}
      examples={[
        { where: 'Safe, fast indexing', code: 'requires { index < length self.now }' },
        { where: 'Growing a vector', code: 'ensures { self.new ≡ self.old ++ [ value ] }' },
        { where: 'A maximum', code: 'ensures { result ≡ specs.larger x y }' },
      ]}
      remember={['requires: callers must prove it first.', 'ensures: true whenever it returns.', 'Clauses are AnTT and never run.']}
      practice={practice}
    />
  )
}
