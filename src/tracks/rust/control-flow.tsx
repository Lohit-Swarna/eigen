import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './control-flow.out.json'
import S from './control-flow.snippets.json'

const inside = shows(out)

const fee = framesPicture(
  beats(
    { t: { k: 'crate', x: 40, y: 140, value: '₹640', kind: 'total', w: 130, h: 80, size: 24, fill: C.ochreSoft }, ...cap('an order total') },
    { y: { k: 'crate', x: 260, y: 60, value: '0', kind: 'if total >= 500', w: 150, h: 70, size: 24, fill: C.paper }, n: { k: 'crate', x: 260, y: 220, value: '40', kind: 'else', w: 150, h: 70, size: 24, fill: C.paper }, ...cap('in Rust, if gives back a value') },
    { y: { fill: C.sageSoft }, f: { k: 'crate', x: 480, y: 60, value: '0', kind: 'fee', w: 120, h: 70, size: 24, fill: C.sageSoft }, ...cap('so let fee = if … { 0 } else { 40 } just works', C.sage) },
  ),
  'An if expression choosing a delivery fee',
)

const range = framesPicture(
  beats(
    { r: { k: 'text', x: 320, y: 70, text: '1..=3   (=: include the 3)', mono: true, size: 18 }, ...cap('a range of numbers') },
    { t1: { k: 'token', x: 200, y: 190, r: 34, label: 'T1', fill: C.sageSoft }, ...cap('table 1') },
    { t2: { k: 'token', x: 320, y: 190, r: 34, label: 'T2', fill: C.sageSoft } },
    { t3: { k: 'token', x: 440, y: 190, r: 34, label: 'T3', fill: C.sageSoft }, ...cap('1..3 would stop before 3', C.ink2) },
  ),
  'A for loop over the range 1 to 3',
)

const sack = framesPicture(
  beats(
    { s: { k: 'crate', x: 80, y: 120, value: '10', kind: 'rice (kg)', w: 150, h: 100, size: 28, fill: C.ochreSoft }, d: { k: 'crate', x: 400, y: 130, value: '0', kind: 'days', w: 120, h: 80, size: 28 }, ...cap('loop repeats until break') },
    { s: { value: '6' }, d: { value: '1' } },
    { s: { value: '2' }, d: { value: '2' } },
    { s: { value: '−2', fill: C.redSoft }, d: { value: '3' }, ...cap('rice <= 0: break days hands 3 out of the loop', C.ink2) },
  ),
  'A loop that ends with break, handing back a value',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'How many times does this print?',
    code: `for i in 0..3 {\n    println!("{}", i);\n}`,
    lang: 'rust',
    options: ['2', '3', '4'],
    answer: 1,
    explain: '0..3 is 0, 1 and 2. The end is left out.',
  },
  {
    kind: 'choose',
    prompt: 'What is grade?',
    code: `let marks = 68;\nlet grade = if marks >= 75 { "A" } else if marks >= 60 { "B" } else { "C" };`,
    lang: 'rust',
    options: ['"A"', '"B"', '"C"'],
    answer: 1,
    explain: '68 isn’t 75 or more, but it is 60 or more.',
  },
  {
    kind: 'choose',
    prompt: 'What does break days do inside loop?',
    options: ['Stops the loop and hands days out as the loop’s value', 'Skips one turn'],
    answer: 0,
    explain: 'loop can return a value: let n = loop { … break value; };',
  },
]

export default function ControlFlow() {
  return (
    <PictureLesson
      track="rust"
      lesson="control-flow"
      scenes={[
        {
          title: 'if gives a value',
          say: 'In Rust, if is an expression: it hands back the value of the branch that ran.',
          code: S.ifexpr,
          beats: [
            { line: 2, note: '₹640.' },
            { line: 3, note: 'Two possible values.' },
            { line: 4, note: 'The first branch wins: 0.' },
          ],
          picture: fee,
          inside: inside('ifexpr'),
          insideLabel: 'Output',
        },
        {
          title: 'for over a range',
          say: 'for x in a..=b visits every number from a to b.',
          code: S.for,
          beats: [
            { line: 2, note: 'A range.' },
            { line: 3, note: 'Table 1.' },
            { line: 3, note: 'Table 2.' },
            { line: 3, note: 'Table 3.' },
          ],
          picture: range,
          inside: inside('for'),
          insideLabel: 'Output',
        },
        {
          title: 'loop until break',
          say: 'loop repeats for ever, until break, which can carry a value out.',
          code: S.loop,
          beats: [
            { line: 2, note: '10 kg.' },
            { line: 6, note: 'Day 1.' },
            { line: 6, note: 'Day 2.' },
            { line: 9, note: 'Day 3: break.' },
          ],
          picture: sack,
          inside: inside('loop'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{
        1: { at: 3, q: 'Does 1..=3 include 3?', options: ['Yes', 'No'], answer: 0 },
        2: { at: 2, q: '2 kg left. What does the loop hand back?', options: ['3', '2'], answer: 0 },
      }}
      examples={[
        { where: 'A game loop', code: 'loop {\n    update();\n    if quit { break; }\n}' },
        { where: 'Pages of results', code: 'for page in 1..=pages { … }' },
        { where: 'A label from a value', code: 'let label = if stock == 0 { "sold out" } else { "in stock" };' },
      ]}
      lab={{ prompt: 'A multiplication table. Change n and run it in the playground.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['let x = if c { a } else { b };', 'for i in 1..=n (with n) or 1..n (without).', 'loop { … break value; } returns a value.']}
      practice={practice}
    />
  )
}
