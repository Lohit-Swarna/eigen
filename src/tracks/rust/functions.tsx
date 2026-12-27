import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './functions.out.json'
import S from './functions.snippets.json'

const inside = shows(out)
const machine = { k: 'crate' as const, x: 240, y: 130, value: 'with_gst', kind: 'f64 in → f64 out', w: 170, h: 90, size: 20, fill: C.ochreSoft }

const fn = framesPicture(
  beats(
    { m: machine, ...cap('every input and output has a type') },
    { a: { k: 'crate', x: 40, y: 150, value: '500.0', kind: 'price: f64', w: 120, h: 54, size: 18 }, ...cap('500.0 goes in') },
    { a: { x: 480, value: '590', kind: 'returned', fill: C.sageSoft }, ...cap('the last line, with no semicolon, is the answer', C.sage) },
  ),
  'A typed GST machine',
)

const semi = framesPicture(
  beats(
    { m: { ...machine, value: 'double', kind: 'i32 → i32' }, ...cap('a function that promises an i32') },
    { s: { k: 'crate', x: 240, y: 270, value: 'n * 2;', kind: 'a statement: gives back nothing', w: 170, h: 54, size: 18, fill: C.redSoft }, ...cap('the semicolon turns the answer into a statement') },
    { e: { k: 'bubble', x: 325, y: 110, text: 'E0308: expected i32, found ()' }, ...cap('so it returns nothing, and the compiler says so', C.red) },
  ),
  'A stray semicolon makes a function return nothing',
)

const two = framesPicture(
  beats(
    { t: { k: 'crate', x: 40, y: 140, value: '[31, 28, 35, 30]', kind: 'temperatures', w: 200, h: 70, size: 16 }, ...cap('a week of temperatures') },
    { m: { k: 'crate', x: 300, y: 140, value: 'min_max', kind: '→ (i32, i32)', w: 140, h: 70, size: 18, fill: C.ochreSoft }, ...cap('one function, two answers in a tuple') },
    { lo: { k: 'tag', x: 470, y: 120, text: 'low 28' }, hi: { k: 'tag', x: 470, y: 220, text: 'high 35', c: C.blue }, ...cap('unpacked with let (low, high) = …', C.ink2) },
  ),
  'A function returning two answers at once',
)

const practice: PracticeItem[] = [
  {
    kind: 'lines',
    prompt: 'Which line stops this compiling?',
    code: S.semicolon,
    lang: 'rust',
    answer: 2,
    explain: 'n * 2; is a statement. Remove the semicolon so it’s the returned value.',
  },
  {
    kind: 'choose',
    prompt: 'What does fn area(w: f64, h: f64) -> f64 { w * h } return for area(3.0, 4.0)?',
    options: ['12.0', 'Nothing', 'An error: no return keyword'],
    answer: 0,
    explain: 'The last expression is returned. return is only needed to leave early.',
  },
  {
    kind: 'choose',
    prompt: 'Why must parameters have types in Rust?',
    options: ['So the compiler can check every call before running', 'To make the code longer'],
    answer: 0,
    explain: 'A call with the wrong kind of value is caught at compile time.',
  },
]

export default function Functions() {
  return (
    <PictureLesson
      track="rust"
      lesson="functions"
      scenes={[
        {
          title: 'Typed machines',
          say: 'fn name(x: Type) -> Type. The last expression is the answer.',
          code: S.define,
          beats: [
            { line: 1, note: 'f64 in, f64 out.' },
            { line: 6, note: 'Call it.' },
            { line: 2, note: 'No semicolon: returned.' },
          ],
          picture: fn,
          inside: inside('define'),
          insideLabel: 'Output',
        },
        {
          title: 'The semicolon that matters',
          say: 'A semicolon turns an expression into a statement, which returns nothing.',
          code: S.semicolon,
          beats: [
            { line: 1, note: 'Promises an i32.' },
            { line: 2, note: 'n * 2; — a statement.' },
            { line: 2, note: 'Refused.' },
          ],
          picture: semi,
          inside: inside('semicolon'),
          insideLabel: 'The compiler says',
        },
        {
          title: 'Two answers',
          say: 'Return a tuple to hand back several values.',
          code: S.tuple,
          beats: [
            { line: 8, note: 'Temperatures.' },
            { line: 1, note: 'A tuple of two.' },
            { line: 9, note: 'Unpacked.' },
          ],
          picture: two,
          inside: inside('tuple'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 1: { at: 1, q: 'With n * 2; does double compile?', options: ['No', 'Yes, it returns 42'], answer: 0 } }}
      examples={[
        { where: 'A pricing rule', code: 'fn discount(total: u32) -> u32 { … }' },
        { where: 'Parsing a line', code: 'fn parse(line: &str) -> (String, u32) { … }' },
        { where: 'Leaving early', code: 'if list.is_empty() { return 0; }' },
      ]}
      lab={{ prompt: 'Write your own function, then call it. Run it in the playground.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['fn f(x: T) -> R { … }', 'The last expression (no ;) is returned.', 'Return a tuple for several answers.']}
      practice={practice}
    />
  )
}
