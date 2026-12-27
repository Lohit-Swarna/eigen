import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './variables-and-types.out.json'
import S from './variables-and-types.snippets.json'

const inside = shows(out)

const declare = framesPicture(
  beats(
    { s: { k: 'crate', x: 80, y: 120, value: '40', kind: 'seats int', w: 140, h: 90, size: 30, fill: C.paper }, ...cap('var seats int = 40: a labelled box that holds an int') },
    { b: { k: 'crate', x: 300, y: 120, value: '12', kind: 'booked :=', w: 140, h: 90, size: 30, fill: C.blueSoft }, ...cap(':= makes a box and guesses its type') },
    { b: { value: '15', fill: C.ochreSoft }, ...cap('= puts a new value in the same box') },
    { o: { k: 'bubble', x: 320, y: 300, text: '25 seats left' }, ...cap('', C.ink2) },
  ),
  'Seat boxes for a bus',
)

const zero = framesPicture(
  beats(
    {
      a: { k: 'crate', x: 30, y: 140, value: '0', kind: 'int', w: 130, h: 80, size: 26, fill: C.paper3 },
      b: { k: 'crate', x: 180, y: 140, value: '""', kind: 'string', w: 130, h: 80, size: 26, fill: C.paper3 },
      c: { k: 'crate', x: 330, y: 140, value: 'false', kind: 'bool', w: 130, h: 80, size: 22, fill: C.paper3 },
      d: { k: 'crate', x: 480, y: 140, value: '0', kind: 'float64', w: 130, h: 80, size: 26, fill: C.paper3 },
      ...cap('declared but never set: each box starts at its zero value'),
    },
  ),
  'Four empty boxes with their zero values',
)

const mix = framesPicture(
  beats(
    { k: { k: 'crate', x: 60, y: 130, value: '12', kind: 'km int', w: 140, h: 80, size: 28, fill: C.blueSoft }, r: { k: 'crate', x: 420, y: 130, value: '9.5', kind: 'rate float64', w: 140, h: 80, size: 28, fill: C.ochreSoft }, ...cap('an int and a float64') },
    { x: { k: 'text', x: 310, y: 180, text: '×', size: 30, c: C.red }, e: { k: 'bubble', x: 310, y: 290, text: 'mismatched types int and float64' }, ...cap('Go never converts quietly. You say what you mean', C.red) },
    { e: null, x: null, k: { value: '12.0', kind: 'float64(km)', fill: C.ochreSoft }, o: { k: 'bubble', x: 310, y: 290, text: '114' }, ...cap('convert one side, then multiply', C.sage) },
  ),
  'An int and a float refusing to mix until converted',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What is in var total int before you set it?',
    options: ['Nothing (nil)', '0', 'Random memory'],
    answer: 1,
    explain: 'Every Go type has a zero value; for int it is 0.',
  },
  {
    kind: 'choose',
    prompt: '7 / 2 in Go is…',
    options: ['3', '3.5'],
    answer: 0,
    explain: 'Two ints give an int; the .5 is dropped.',
  },
  {
    kind: 'choose',
    prompt: 'Where can you use := ?',
    options: ['Inside functions', 'Anywhere, including outside functions'],
    answer: 0,
    explain: 'At the top level you need var.',
  },
]

export default function VariablesAndTypes() {
  return (
    <PictureLesson
      track="go"
      lesson="variables-and-types"
      scenes={[
        {
          title: 'Labelled boxes',
          say: 'var or := makes a box with a fixed type.',
          code: S.declare,
          beats: [
            { line: 6, note: 'var.' },
            { line: 7, note: ':=.' },
            { line: 8, note: 'Change it.' },
            { line: 9, note: 'Subtract.' },
          ],
          picture: declare,
          inside: inside('declare'),
          insideLabel: 'Output',
        },
        {
          title: 'Never empty',
          say: 'A box you don’t fill starts at its zero value.',
          code: S.zero,
          beats: [{ line: 10, note: 'Four zero values.' }],
          picture: zero,
          inside: inside('zero'),
          insideLabel: 'Output',
        },
        {
          title: 'No quiet mixing',
          say: 'int × float64 won’t compile. Convert with float64(x).',
          code: S.mix,
          beats: [
            { line: 7, note: 'Two types.' },
            { line: 8, note: 'Refused.' },
            { line: 8, note: 'Converted.' },
          ],
          picture: mix,
          inside: inside('mix'),
          insideLabel: 'The compiler says',
        },
      ]}
      guesses={{ 2: { at: 0, q: '12 × 9.5 with km an int. What does Go say?', options: ['114', 'A type error'], answer: 1 } }}
      examples={[
        { where: 'A cab fare', code: 'fare := base + float64(km)*perKm' },
        { where: 'Constants', code: 'const GST = 0.18' },
        { where: 'Big counts', code: 'var views int64' },
      ]}
      lab={{ prompt: 'A cab fare calculator. Change the distance.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['var x int = 1, or x := 1.', 'Unset boxes hold zero values.', 'Convert types yourself: float64(n).']}
      practice={practice}
    />
  )
}
