import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap } from './common'

const PROVE = `let (left, right) = (a / 2, b / 2);
prove! { left + right < 256 };
left + right`

const goals = framesPicture(
  beats(
    { e: { k: 'crate', x: 220, y: 40, value: 'a + b', kind: 'two u8 numbers', w: 200, h: 70, size: 22, fill: C.paper }, ...cap('in Rust, overflow is checked when it runs, or wraps') },
    { g: { k: 'crate', x: 170, y: 170, value: 'goal: a + b < 256', kind: 'a proof obligation', w: 300, h: 70, size: 18, fill: C.ochreSoft }, l: { k: 'arrow', x1: 320, y1: 115, x2: 320, y2: 165 }, ...cap('in Rattle the + itself asks for a proof that it fits') },
    { i: { k: 'crate', x: 170, y: 290, value: 'goal: i < length v', kind: 'from v[i]', w: 300, h: 60, size: 18, fill: C.ochreSoft }, ...cap('indexing too. Nothing is checked at run time', C.ink2) },
  ),
  'Ordinary operators turning into goals to prove',
)

const half = framesPicture(
  beats(
    { a: { k: 'crate', x: 60, y: 60, value: '≤ 255', kind: 'a: u8', w: 140, h: 64, size: 18 }, b: { k: 'crate', x: 440, y: 60, value: '≤ 255', kind: 'b: u8', w: 140, h: 64, size: 18 }, ...cap('a and b can each be up to 255') },
    { l: { k: 'crate', x: 60, y: 180, value: '≤ 127', kind: 'left = a / 2', w: 140, h: 64, size: 18, fill: C.blueSoft }, r: { k: 'crate', x: 440, y: 180, value: '≤ 127', kind: 'right = b / 2', w: 140, h: 64, size: 18, fill: C.blueSoft }, ...cap('halve each') },
    { p: { k: 'crate', x: 220, y: 290, value: 'prove! { left + right < 256 }', kind: '127 + 127 = 254', w: 300, h: 60, size: 15, fill: C.sageSoft }, ...cap('state the fact once with prove!, and later goals can use it', C.sage) },
  ),
  'Halving two bytes so their sum always fits',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'In Rattle, what does x + y on two u8 values create?',
    options: ['A run-time overflow check', 'A goal: prove it can’t overflow'],
    answer: 1,
    explain: 'Operators create proof obligations instead of checks.',
  },
  {
    kind: 'choose',
    prompt: 'a and b are u8. Can (a / 2) + (b / 2) overflow a u8?',
    options: ['No, it’s at most 254', 'Yes'],
    answer: 0,
    explain: 'Each half is at most 127.',
  },
  {
    kind: 'choose',
    prompt: 'What is prove! for?',
    options: ['Stating a fact once so several goals can use it', 'Printing a proof'],
    answer: 0,
    explain: 'It’s a shared step inside the function body.',
  },
]

export default function OperatorsNeedProofs() {
  return (
    <PictureLesson
      track="rattle"
      lesson="operators-need-proofs"
      scenes={[
        {
          title: 'Every + asks a question',
          say: 'Overflow and out-of-range indexes aren’t checked when the code runs. They must be proved when it builds.',
          beats: [{ note: 'a + b.' }, { note: 'A goal.' }, { note: 'Indexing too.' }],
          picture: goals,
        },
        {
          title: 'Say it once',
          say: 'prove! states a fact in the body for the goals that need it.',
          code: PROVE,
          beats: [
            { line: 1, note: 'Two bytes.' },
            { line: 1, note: 'Halved.' },
            { line: 2, note: 'The fact.' },
          ],
          picture: half,
        },
      ]}
      guesses={{ 1: { at: 1, q: 'Each half is at most 127. Can left + right go over 255?', options: ['No', 'Yes'], answer: 0 } }}
      examples={[
        { where: 'Indexing', code: 'requires { index < length self.now }' },
        { where: 'A shared step', code: 'prove! { left + right < 256 };' },
        { where: 'An average of two bytes', code: 'a / 2 + b / 2' },
      ]}
      remember={['Operators create proof goals.', 'No run-time overflow or bounds checks.', 'prove! { fact } shares a step.']}
      practice={practice}
    />
  )
}
