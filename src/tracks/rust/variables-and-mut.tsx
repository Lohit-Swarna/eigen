import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './variables-and-mut.out.json'
import S from './variables-and-mut.snippets.json'

const inside = shows(out)
const crate = (x: number, v: string, fill: string = C.paper) => ({ k: 'crate' as const, x, y: 150, value: v, w: 120, h: 90, size: 30, fill })

const fixed = framesPicture(
  beats(
    { c40: crate(120, '40'), t: { k: 'tag', x: 130, y: 110, text: 'seats' }, lock: { k: 'text', x: 180, y: 270, text: 'let: fixed', mono: true, size: 14, c: C.ink3 }, ...cap('let ties a name for good') },
    { c37: crate(380, '37', C.redSoft), ...cap('try to move it to 37…') },
    { err: { k: 'bubble', x: 440, y: 110, text: 'E0384: cannot assign twice' }, ...cap('…the compiler stops you before the program even runs', C.red) },
  ),
  'An unchangeable name refuses a new value',
)

const mutable = framesPicture(
  beats(
    { c40: crate(60, '40'), t: { k: 'tag', x: 70, y: 110, text: 'mut seats' }, ...cap('let mut: this one may change') },
    { c37: crate(260, '37', C.sageSoft), t: { x: 270 }, c40: null, ...cap('40 − 3') },
    { c35: crate(460, '35', C.sageSoft), t: { x: 470 }, c37: null, ...cap('-= 2: two more board', C.ink2) },
  ),
  'A changeable name moving from 40 to 37 to 35',
)

const shadow = framesPicture(
  beats(
    { a: { k: 'crate', x: 40, y: 150, value: '"5"', kind: 'text', w: 140, h: 80, size: 26, fill: C.ochreSoft }, t: { k: 'tag', x: 50, y: 110, text: 'qty' }, ...cap('qty starts as text from a form') },
    { b: { k: 'crate', x: 250, y: 150, value: '5', kind: 'i32', w: 140, h: 80, size: 26, fill: C.blueSoft }, t: { x: 260 }, ...cap('a new let qty shadows the old one, as a number') },
    { c: { k: 'crate', x: 460, y: 150, value: '10', kind: 'i32', w: 140, h: 80, size: 26, fill: C.sageSoft }, t: { x: 470 }, ...cap('and again: the name is reused, nothing is changed in place', C.ink2) },
  ),
  'A name reused three times with new values',
)

const practice: PracticeItem[] = [
  {
    kind: 'lines',
    prompt: 'This won’t compile. Which line needs to change?',
    code: S.fixed,
    lang: 'rust',
    answer: 2,
    explain: 'seats was made with let, so it can’t be changed. Write let mut seats = 40.',
  },
  {
    kind: 'choose',
    prompt: 'What does this print?',
    code: `let x = 5;\nlet x = x + 1;\nlet x = x * 2;\nprintln!("{}", x);`,
    lang: 'rust',
    options: ['5', '12', 'An error: x is not mut'],
    answer: 1,
    explain: 'Each let makes a new x from the old one: 5, 6, 12. Shadowing needs no mut.',
  },
  {
    kind: 'choose',
    prompt: 'Why does Rust make names unchangeable unless you write mut?',
    options: ['It’s faster to type', 'So you can see at a glance which values change, and the compiler catches accidental changes'],
    answer: 1,
    explain: 'Most values never change. mut marks the ones that do.',
  },
]

export default function VariablesAndMut() {
  return (
    <PictureLesson
      track="rust"
      lesson="variables-and-mut"
      scenes={[
        {
          title: 'Fixed by default',
          say: 'let makes a name that can’t change. Changing it is a compile error.',
          code: S.fixed,
          beats: [
            { line: 2, note: 'seats is 40.' },
            { line: 3, note: 'Try to change it.' },
            { line: 3, note: 'Refused before running.' },
          ],
          picture: fixed,
          inside: inside('fixed'),
          insideLabel: 'The compiler says',
        },
        {
          title: 'Say mut to change it',
          say: 'let mut allows a name to take new values.',
          code: S.mutable,
          beats: [
            { line: 2, note: 'mut seats.' },
            { line: 3, note: '37.' },
            { line: 4, note: '35.' },
          ],
          picture: mutable,
          inside: inside('mutable'),
          insideLabel: 'Output',
        },
        {
          title: 'Reuse a name',
          say: 'A new let with the same name shadows the old one, even with a new type.',
          code: S.shadow,
          beats: [
            { line: 2, note: 'Text.' },
            { line: 3, note: 'Parsed into a number.' },
            { line: 4, note: 'Doubled.' },
          ],
          picture: shadow,
          inside: inside('shadow'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'seats was made with plain let. Will seats = seats - 3 compile?', options: ['No', 'Yes'], answer: 0 },
        2: { at: 1, q: 'The last qty is…', options: ['10', '"55"', '5'], answer: 0 },
      }}
      examples={[
        { where: 'A score that changes', code: 'let mut score = 0;\nscore += 10;' },
        { where: 'Settings that don’t', code: 'let max_users = 100;' },
        { where: 'Parsing input', code: 'let age: u32 = age.trim().parse()?;' },
      ]}
      lab={{ prompt: 'A bus conductor’s counter. Make it count people getting on and off.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['let: can’t change. let mut: can.', 'The compiler catches accidental changes.', 'A new let can reuse (shadow) a name.']}
      practice={practice}
    />
  )
}
