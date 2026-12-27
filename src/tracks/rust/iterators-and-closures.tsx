import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './iterators-and-closures.out.json'
import S from './iterators-and-closures.snippets.json'

const inside = shows(out)
const P = [120, 45, 1299, 80, 310]
const tag = (i: number, v: string, x: number, y = 150, fill: string = C.paper) => ({ [`p${i}`]: { k: 'crate' as const, x, y, value: v, w: 100, h: 56, size: 16, fill } })
const start = Object.assign({}, ...P.map((p, i) => tag(i, '₹' + p, 20 + i * 122)))

const chain = framesPicture(
  beats(
    { ...start, ...cap('five prices') },
    { ...tag(2, '₹1299', 264, 40, C.redSoft), ...cap('.filter(|p| p < 500): the backpack is dropped') },
    { p2: null, ...tag(0, '240', 20, 150, C.ochreSoft), ...tag(1, '90', 142, 150, C.ochreSoft), ...tag(3, '160', 386, 150, C.ochreSoft), ...tag(4, '620', 508, 150, C.ochreSoft), ...cap('.map(|p| p * 2): each doubled') },
    { sum: { k: 'crate', x: 260, y: 270, value: '1110', kind: '.sum()', w: 120, h: 70, size: 24, fill: C.sageSoft }, ...cap('.sum() folds them into one', C.sage) },
  ),
  'Prices filtered, doubled and summed in one chain',
)

const closure = framesPicture(
  beats(
    { g: { k: 'crate', x: 60, y: 60, value: '0.18', kind: 'gst', w: 120, h: 70, size: 22, fill: C.ochreSoft }, ...cap('a value in the surrounding code') },
    { c: { k: 'crate', x: 280, y: 140, value: '|p| p * (1.0 + gst)', kind: 'a closure that remembers gst', w: 260, h: 70, size: 15, fill: C.blueSoft }, l: { k: 'arrow', x1: 185, y1: 95, x2: 280, y2: 160, dash: '6 5' }, ...cap('a closure is a small function that can use nearby values') },
    { o: { k: 'bubble', x: 410, y: 300, text: '118.0  295.0' }, ...cap('', C.ink2) },
  ),
  'A closure that captures the GST rate',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What does [1, 2, 3, 4].iter().filter(|&&x| x % 2 == 0).count() give?',
    options: ['2', '4', '6'],
    answer: 0,
    explain: 'Two of the numbers are even.',
  },
  {
    kind: 'choose',
    prompt: 'Why does a chain of .map() need .collect() at the end to make a Vec?',
    options: ['Iterators are lazy: nothing happens until something asks for the values', 'It’s just style'],
    answer: 0,
    explain: 'map describes the work; collect (or sum, count…) actually runs it.',
  },
  {
    kind: 'choose',
    prompt: 'What makes |p| p * (1.0 + gst) a closure rather than a plain function?',
    options: ['It uses gst from the code around it', 'It has one parameter'],
    answer: 0,
    explain: 'Closures can capture variables from where they’re written.',
  },
]

export default function IteratorsAndClosures() {
  return (
    <PictureLesson
      track="rust"
      lesson="iterators-and-closures"
      scenes={[
        {
          title: 'A pipeline',
          say: 'Iterators chain steps: filter, map, then sum or collect.',
          code: S.chain,
          beats: [
            { line: 2, note: 'Five prices.' },
            { line: 3, note: 'filter.' },
            { line: 3, note: 'map.' },
            { line: 4, note: 'sum.' },
          ],
          picture: chain,
          inside: inside('chain'),
          insideLabel: 'Output',
        },
        {
          title: 'Small functions that remember',
          say: 'A closure |x| … can use values from around it.',
          code: S.closure,
          beats: [
            { line: 2, note: 'The GST rate.' },
            { line: 3, note: 'A closure using it.' },
            { line: 4, note: 'Called twice.' },
          ],
          picture: closure,
          inside: inside('closure'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 0: { at: 2, q: '240 + 90 + 160 + 620 =', options: ['1110', '1299', '555'], answer: 0 } }}
      examples={[
        { where: 'Active users', code: 'users.iter().filter(|u| u.active).count()' },
        { where: 'Names for a dropdown', code: 'let names: Vec<_> = items.iter().map(|i| &i.name).collect();' },
        { where: 'Sorting by a field', code: 'orders.sort_by_key(|o| o.amount);' },
      ]}
      lab={{ prompt: 'Marks to grades in one chain. Change the cut-offs.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['.iter().filter(…).map(…).sum() chains steps.', 'Iterators are lazy until collect/sum/count.', '|x| … is a closure; it can use nearby values.']}
      practice={practice}
    />
  )
}
