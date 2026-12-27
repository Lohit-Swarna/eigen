import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './control-flow.out.json'
import S from './control-flow.snippets.json'

const inside = shows(out)
const door = (id: string, x: number, label: string, fill: string = C.paper) => ({ [id]: { k: 'crate' as const, x, y: 220, value: label, w: 170, h: 70, size: 15, fill } })

const fee = framesPicture(
  beats(
    { bill: { k: 'crate', x: 245, y: 40, value: 'Rs 340', kind: 'bill', w: 150, h: 70, size: 22, fill: C.paper3 }, ...door('a', 20, '≥ 500: free'), ...door('b', 235, '≥ 300: Rs 20'), ...door('c', 450, 'else: Rs 40'), ...cap('three doors, checked left to right') },
    { a: { fill: C.redSoft }, ...cap('340 ≥ 500? no') },
    { b: { fill: C.sageSoft }, ar: { k: 'arrow', x1: 320, y1: 115, x2: 320, y2: 215 }, ...cap('340 ≥ 300? yes. The rest are skipped', C.sage) },
  ),
  'A bill going through if, else if and else doors',
)

const rice = framesPicture(
  beats(
    { s: { k: 'crate', x: 240, y: 110, value: '25 kg', kind: 'left', w: 160, h: 90, size: 26, fill: C.ochreSoft }, d: { k: 'crate', x: 470, y: 120, value: '0', kind: 'days', w: 110, h: 70, size: 24 }, ...cap('for left > 0 { … } is Go’s while') },
    { s: { value: '15 kg' }, d: { value: '1' }, ...cap('day 1: 10 kg used') },
    { s: { value: '5 kg' }, d: { value: '2' }, ...cap('day 2') },
    { s: { value: '-5 kg', fill: C.paper3 }, d: { value: '3', fill: C.sageSoft }, ...cap('day 3: not above 0 any more, the loop stops', C.sage) },
  ),
  'A sack of rice running out day by day',
)

const week = framesPicture(
  beats(
    { a: { k: 'crate', x: 40, y: 80, value: 'Sat', w: 120, h: 60, size: 20 }, b: { k: 'crate', x: 260, y: 80, value: 'Mon', w: 120, h: 60, size: 20 }, c: { k: 'crate', x: 480, y: 80, value: 'Sun', w: 120, h: 60, size: 20 }, ...cap('switch picks the matching case') },
    { a: { fill: C.sageSoft, kind: 'weekend' }, ...cap('case "Sat", "Sun"') },
    { b: { fill: C.blueSoft, kind: 'work' }, ...cap('default') },
    { c: { fill: C.sageSoft, kind: 'weekend' }, ...cap('no break needed: Go stops after one case', C.ink2) },
  ),
  'Days sorted into weekend and work by a switch',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'How do you write a while loop in Go?',
    options: ['while x > 0 { }', 'for x > 0 { }'],
    answer: 1,
    explain: 'Go has only for; with just a condition it acts as while.',
  },
  {
    kind: 'choose',
    prompt: 'In a Go switch, does one case fall into the next?',
    options: ['Yes, unless you write break', 'No, it stops after the matching case'],
    answer: 1,
    explain: 'Go cases end on their own; fallthrough is opt-in.',
  },
  {
    kind: 'choose',
    prompt: 'for i := 0; i < 3; i++ prints i as…',
    options: ['0 1 2', '1 2 3', '0 1 2 3'],
    answer: 0,
    explain: 'Starts at 0 and stops before 3.',
  },
]

export default function ControlFlow() {
  return (
    <PictureLesson
      track="go"
      lesson="control-flow"
      scenes={[
        {
          title: 'Doors',
          say: 'if / else if / else: the first true door wins.',
          code: S.ifelse,
          beats: [
            { line: 6, note: 'Rs 340.' },
            { line: 7, note: 'Not 500.' },
            { line: 10, note: 'Rs 20.' },
          ],
          picture: fee,
          inside: inside('ifelse'),
          insideLabel: 'Output',
        },
        {
          title: 'One loop word',
          say: 'for with a counter, or for with just a condition.',
          code: S.for,
          beats: [
            { line: 11, note: 'While there’s rice.' },
            { line: 12, note: 'Day 1.' },
            { line: 12, note: 'Day 2.' },
            { line: 15, note: 'Day 3, done.' },
          ],
          picture: rice,
          inside: inside('for'),
          insideLabel: 'Output',
        },
        {
          title: 'Pick a case',
          say: 'switch compares once and runs one case.',
          code: S.switch,
          beats: [
            { line: 6, note: 'Three days.' },
            { line: 9, note: 'Sat.' },
            { line: 11, note: 'Mon.' },
            { line: 9, note: 'Sun.' },
          ],
          picture: week,
          inside: inside('switch'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'Bill is 340. Which fee?', options: ['Rs 20', 'Free', 'Rs 40'], answer: 0 },
        1: { at: 2, q: '5 kg left, 10 kg a day. How many days in all?', options: ['3', '2', '2.5'], answer: 0 },
      }}
      examples={[
        { where: 'Retrying a request', code: 'for attempt := 1; attempt <= 3; attempt++ { … }' },
        { where: 'A server loop', code: 'for { conn := accept(); go handle(conn) }' },
        { where: 'HTTP methods', code: 'switch r.Method { case "GET": … case "POST": … }' },
      ]}
      lab={{ prompt: 'FizzBuzz with a switch. Change it to 30.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['if / else if / else.', 'for does every loop.', 'switch stops after one case.']}
      practice={practice}
    />
  )
}
