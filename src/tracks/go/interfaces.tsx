import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './interfaces.out.json'
import S from './interfaces.snippets.json'

const inside = shows(out)
const shape = framesPicture(
  beats(
    { t: { k: 'crate', x: 200, y: 30, value: 'Shape interface', kind: 'anything with Area() float64', w: 240, h: 70, size: 18, fill: C.paper3 }, ...cap('an interface is a job description') },
    { c: { k: 'crate', x: 60, y: 180, value: 'Circle', kind: 'has Area()', w: 200, h: 70, size: 18, fill: C.blueSoft }, r: { k: 'crate', x: 380, y: 180, value: 'Rect', kind: 'has Area()', w: 200, h: 70, size: 18, fill: C.ochreSoft }, ...cap('any type with that method fits. No "implements" needed') },
    { a: { k: 'bubble', x: 160, y: 320, text: '3.14' }, b: { k: 'bubble', x: 480, y: 320, text: '12.00' }, ...cap('a []Shape holds both', C.ink2) },
  ),
  'Two shapes fitting the same job description',
)

const money = framesPicture(
  beats(
    { m: { k: 'crate', x: 60, y: 140, value: 'Money(24950)', kind: 'paise', w: 200, h: 70, size: 18 }, ...cap('a price stored in paise') },
    { d: { k: 'crate', x: 320, y: 140, value: 'String()', kind: 'fmt.Stringer', w: 160, h: 70, size: 16, fill: C.ochreSoft }, ...cap('give it a String() method…') },
    { o: { k: 'bubble', x: 400, y: 300, text: 'Rs 249.50' }, ...cap('…and fmt.Println uses it', C.ink2) },
  ),
  'A money type that prints itself in rupees',
)

const miss = framesPicture(
  beats(
    { t: { k: 'crate', x: 60, y: 140, value: 'Triangle', kind: 'no Area()', w: 200, h: 80, size: 20, fill: C.paper }, s: { k: 'crate', x: 380, y: 140, value: 'Shape', kind: 'needs Area()', w: 200, h: 80, size: 20, fill: C.paper3 }, ...cap('a Triangle without the method') },
    { t: { fill: C.redSoft }, e: { k: 'bubble', x: 320, y: 300, text: 'Triangle does not implement Shape (missing method Area)' }, ...cap('the compiler checks the fit before it runs', C.red) },
  ),
  'A triangle that does not fit the Shape job',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'How does a type say it implements an interface in Go?',
    options: ['implements Shape', 'It just has the methods'],
    answer: 1,
    explain: 'Go interfaces are satisfied automatically.',
  },
  {
    kind: 'choose',
    prompt: 'A type has String() string. What uses it?',
    options: ['fmt.Println', 'Nothing'],
    answer: 0,
    explain: 'fmt calls String() on any fmt.Stringer.',
  },
]

export default function Interfaces() {
  return (
    <PictureLesson
      track="go"
      lesson="interfaces"
      scenes={[
        {
          title: 'A job description',
          say: 'An interface lists methods. Any type with them fits.',
          code: S.shape,
          beats: [
            { line: 5, note: 'The job.' },
            { line: 12, note: 'Two types with Area.' },
            { line: 18, note: 'Both used as Shape.' },
          ],
          picture: shape,
          inside: inside('shape'),
          insideLabel: 'Output',
        },
        {
          title: 'Print yourself',
          say: 'Add String() and fmt prints it your way.',
          code: S.stringer,
          beats: [
            { line: 12, note: '24950 paise.' },
            { line: 7, note: 'String().' },
            { line: 13, note: 'Printed.' },
          ],
          picture: money,
          inside: inside('stringer'),
          insideLabel: 'Output',
        },
        {
          title: 'Doesn’t fit',
          say: 'A missing method is caught at compile time.',
          code: S.missing,
          beats: [
            { line: 9, note: 'No Area.' },
            { line: 12, note: 'Refused.' },
          ],
          picture: miss,
          inside: inside('missing'),
          insideLabel: 'The compiler says',
        },
      ]}
      guesses={{ 2: { at: 0, q: 'Triangle has no Area(). Can it be a Shape?', options: ['No, it won’t compile', 'Yes, Area returns 0'], answer: 0 } }}
      examples={[
        { where: 'Reading anything', code: 'func count(r io.Reader) int' },
        { where: 'Errors', code: 'type error interface { Error() string }' },
        { where: 'Testing with fakes', code: 'type Store interface { Get(id int) (User, error) }' },
      ]}
      lab={{ prompt: 'Notifiers by SMS and email. Add a WhatsApp one.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['interface { M() } lists methods.', 'Types fit automatically.', 'error and fmt.Stringer are interfaces.']}
      practice={practice}
    />
  )
}
