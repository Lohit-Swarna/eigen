import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './functions.out.json'
import S from './functions.snippets.json'

const inside = shows(out)

const gst = framesPicture(
  beats(
    { m: { k: 'crate', x: 220, y: 120, value: 'withGST', kind: 'price int → int', w: 200, h: 100, size: 22, fill: C.ochreSoft }, ...cap('a machine with a typed slot in and out') },
    { i: { k: 'token', x: 120, y: 170, r: 36, label: '500' }, ...cap('500 goes in') },
    { i: null, o: { k: 'token', x: 520, y: 170, r: 36, label: '590' }, ...cap('return sends 590 out') },
  ),
  'A GST machine taking a price and returning the total',
)

const split = framesPicture(
  beats(
    { b: { k: 'crate', x: 240, y: 40, value: 'Rs 1000', kind: 'bill', w: 160, h: 70, size: 22, fill: C.paper3 }, ...cap('a bill for three friends') },
    { e: { k: 'crate', x: 120, y: 210, value: '333', kind: 'each', w: 150, h: 80, size: 26, fill: C.sageSoft }, l: { k: 'crate', x: 370, y: 210, value: '1', kind: 'left over', w: 150, h: 80, size: 26, fill: C.ochreSoft }, ...cap('a Go function can hand back two values at once') },
  ),
  'A bill split into a share and a remainder',
)

const sum = framesPicture(
  beats(
    { m: { k: 'crate', x: 240, y: 120, value: 'total', kind: '...int: any number of prices', w: 180, h: 90, size: 22, fill: C.blueSoft }, ...cap('...int accepts zero or more values') },
    { a: { k: 'token', x: 80, y: 80, r: 36, label: '120' }, b: { k: 'token', x: 80, y: 160, r: 36, label: '45' }, c: { k: 'token', x: 80, y: 240, r: 36, label: '80' }, ...cap('three go in, as a slice') },
    { a: null, b: null, c: null, o: { k: 'token', x: 520, y: 165, r: 36, label: '245' }, ...cap('total() with none gives 0', C.ink2) },
  ),
  'A total machine taking any number of prices',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'How do you take both results of q, r := divide(7, 2)?',
    options: ['q, r := divide(7, 2)', 'q := divide(7, 2)[0]'],
    answer: 0,
    explain: 'Multiple results are assigned with commas.',
  },
  {
    kind: 'choose',
    prompt: 'You only want the first result. What do you write for the second?',
    options: ['_', 'nil', 'skip'],
    answer: 0,
    explain: '_ throws a value away.',
  },
  {
    kind: 'choose',
    prompt: 'func area(w, h int) int: what does "w, h int" mean?',
    options: ['Both w and h are ints', 'Only h is an int'],
    answer: 0,
    explain: 'Parameters next to each other can share one type.',
  },
]

export default function Functions() {
  return (
    <PictureLesson
      track="go"
      lesson="functions"
      scenes={[
        {
          title: 'A typed machine',
          say: 'Parameters and the result have types.',
          code: S.basic,
          beats: [
            { line: 5, note: 'The machine.' },
            { line: 10, note: '500 in.' },
            { line: 6, note: '590 out.' },
          ],
          picture: gst,
          inside: inside('basic'),
          insideLabel: 'Output',
        },
        {
          title: 'Two answers',
          say: 'A function can return more than one value.',
          code: S.multi,
          beats: [
            { line: 10, note: 'Split Rs 1000.' },
            { line: 6, note: 'Share and remainder.' },
          ],
          picture: split,
          inside: inside('multi'),
          insideLabel: 'Output',
        },
        {
          title: 'Any number of inputs',
          say: '...int collects the inputs into a slice.',
          code: S.variadic,
          beats: [
            { line: 5, note: '...int.' },
            { line: 14, note: 'Three prices.' },
            { line: 15, note: 'None.' },
          ],
          picture: sum,
          inside: inside('variadic'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 1: { at: 0, q: 'Rs 1000 split 3 ways with whole rupees: each, left over?', options: ['333 and 1', '333.33 and 0'], answer: 0 } }}
      examples={[
        { where: 'Reading a file', code: 'data, err := os.ReadFile("a.txt")' },
        { where: 'Logging', code: 'log.Println("user", id, "signed in")' },
        { where: 'A handler', code: 'func handle(w http.ResponseWriter, r *http.Request)' },
      ]}
      lab={{ prompt: 'Lowest and highest of a week’s temperatures. Add a day.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['func name(a int) int { return … }.', 'Return several values with (int, int).', 'Throw one away with _.']}
      practice={practice}
    />
  )
}
