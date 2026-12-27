import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './traits.out.json'
import S from './traits.snippets.json'

const inside = shows(out)

const shape = framesPicture(
  beats(
    { t: { k: 'crate', x: 200, y: 30, value: 'trait Shape', kind: 'a promise: fn area(&self) -> f64', w: 240, h: 70, size: 18, fill: C.paper3 }, ...cap('a trait is a promise of what a type can do') },
    { c: { k: 'crate', x: 60, y: 180, value: 'Circle', kind: 'impl Shape: πr²', w: 200, h: 70, size: 18, fill: C.blueSoft }, r: { k: 'crate', x: 380, y: 180, value: 'Rect', kind: 'impl Shape: w × h', w: 200, h: 70, size: 18, fill: C.ochreSoft }, ...cap('each type keeps the promise its own way') },
    { a: { k: 'bubble', x: 160, y: 320, text: '3.14' }, b: { k: 'bubble', x: 480, y: 320, text: '12.00' }, ...cap('a list of any Shape: call area() on each', C.ink2) },
  ),
  'Two shapes keeping the same promise in their own way',
)

const derive = framesPicture(
  beats(
    { p: { k: 'crate', x: 200, y: 60, value: 'Point', kind: '#[derive(Debug, Clone, PartialEq)]', w: 240, h: 70, size: 20, fill: C.paper }, ...cap('derive writes common traits for you') },
    { a: { k: 'crate', x: 60, y: 210, value: '12.97, 77.59', kind: 'a', w: 200, h: 60, size: 16, fill: C.blueSoft }, b: { k: 'crate', x: 380, y: 210, value: '12.97, 77.59', kind: 'b = a.clone()', w: 200, h: 60, size: 16, fill: C.blueSoft }, ...cap('Clone copies it') },
    { eq: { k: 'text', x: 320, y: 250, text: '==', mono: true, size: 22, c: C.sage }, o: { k: 'bubble', x: 320, y: 330, text: 'true' }, ...cap('PartialEq compares it; Debug prints it', C.sage) },
  ),
  'A point copied and compared using derived traits',
)

const money = framesPicture(
  beats(
    { m: { k: 'crate', x: 60, y: 140, value: 'Money(24950)', kind: 'paise', w: 200, h: 70, size: 18, fill: C.paper }, ...cap('a price stored in paise') },
    { d: { k: 'crate', x: 320, y: 140, value: 'impl Display', kind: 'how to show it', w: 160, h: 70, size: 16, fill: C.ochreSoft }, ...cap('implement Display to choose how it prints') },
    { o: { k: 'bubble', x: 400, y: 300, text: 'Rs 249.50' }, ...cap('now {} prints it nicely', C.ink2) },
  ),
  'A money type that prints itself in rupees',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What does impl Shape for Square require?',
    options: ['Writing every function the trait lists, like area', 'Nothing'],
    answer: 0,
    explain: 'A trait is a promise; the impl keeps it by providing each function.',
  },
  {
    kind: 'choose',
    prompt: 'Which derive lets you compare two structs with ==?',
    options: ['Debug', 'Clone', 'PartialEq'],
    answer: 2,
    explain: 'PartialEq generates the comparison.',
  },
  {
    kind: 'choose',
    prompt: 'Vec<Box<dyn Shape>> holds…',
    options: ['Only circles', 'Any mix of types that implement Shape'],
    answer: 1,
    explain: 'dyn Shape means “some type that implements Shape”.',
  },
]

export default function Traits() {
  return (
    <PictureLesson
      track="rust"
      lesson="traits"
      scenes={[
        {
          title: 'A shared promise',
          say: 'A trait lists what a type can do; each type implements it its own way.',
          code: S.trait,
          beats: [
            { line: 1, note: 'The promise.' },
            { line: 8, note: 'Two types keep it.' },
            { line: 18, note: 'Called on each.' },
          ],
          picture: shape,
          inside: inside('trait'),
          insideLabel: 'Output',
        },
        {
          title: 'Traits for free',
          say: '#[derive] writes common traits: Debug, Clone, PartialEq.',
          code: S.derive,
          beats: [
            { line: 1, note: 'Derived.' },
            { line: 9, note: 'Cloned.' },
            { line: 10, note: 'Compared.' },
          ],
          picture: derive,
          inside: inside('derive'),
          insideLabel: 'Output',
        },
        {
          title: 'Choose how it prints',
          say: 'Implement Display to control what {} shows.',
          code: S.display,
          beats: [
            { line: 12, note: '24950 paise.' },
            { line: 5, note: 'Display.' },
            { line: 13, note: 'Rs 249.50.' },
          ],
          picture: money,
          inside: inside('display'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 0: { at: 1, q: 'Rect 3 × 4: its area?', options: ['12.00', '7.00'], answer: 0 } }}
      examples={[
        { where: 'Saving anything', code: 'fn save<T: Serialize>(item: &T) { … }' },
        { where: 'Sorting your structs', code: '#[derive(PartialOrd, Ord)]' },
        { where: 'Plugins', code: 'Vec<Box<dyn Plugin>>' },
      ]}
      lab={{ prompt: 'Shapes that know their own area. Add a Triangle.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['trait T { fn f(&self); } is a promise.', 'impl T for Type keeps it.', '#[derive(Debug, Clone, PartialEq)] for free.']}
      practice={practice}
    />
  )
}
