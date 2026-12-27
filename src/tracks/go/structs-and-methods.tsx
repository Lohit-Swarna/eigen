import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './structs-and-methods.out.json'
import S from './structs-and-methods.snippets.json'

const inside = shows(out)
const form = framesPicture(
  beats(
    { t: { k: 'crate', x: 200, y: 40, value: 'type Account struct', kind: 'Owner string · Balance int', w: 240, h: 70, size: 17, fill: C.paper3 }, ...cap('a struct names a shape for data') },
    { a: { k: 'crate', x: 200, y: 190, value: 'Asha · 500', kind: 'one Account', w: 240, h: 80, size: 20, fill: C.blueSoft }, ...cap('fill the fields to make one') },
    { a: { value: 'Asha · 700', fill: C.sageSoft }, ...cap('a.Balance += 200: reach in with a dot') },
  ),
  'An account shape, and one account made from it',
)

const room = framesPicture(
  beats(
    { r: { k: 'rect', x: 200, y: 80, w: 180, h: 240, fill: C.blueSoft }, w: { k: 'text', x: 290, y: 70, text: 'W 3', size: 15 }, h: { k: 'text', x: 395, y: 205, text: 'H 4', size: 15, anchor: 'start' }, ...cap('a Rect value') },
    { o: { k: 'bubble', x: 520, y: 200, text: 'room.Area() → 12' }, ...cap('func (r Rect) Area(): a function attached to the type', C.ink2) },
  ),
  'A room and its area method',
)

const copy = framesPicture(
  beats(
    { a: { k: 'crate', x: 60, y: 140, value: 'Ravi · 100', kind: 'acc', w: 200, h: 80, size: 20, fill: C.blueSoft }, ...cap('acc.Deposit(50) with a value receiver') },
    { c: { k: 'crate', x: 380, y: 140, value: 'Ravi · 100', kind: 'a copy inside Deposit', w: 200, h: 80, size: 20, fill: C.paper3 }, l: { k: 'arrow', x1: 265, y1: 180, x2: 375, y2: 180, dash: '6 5' }, ...cap('the method gets a photocopy') },
    { c: { value: 'Ravi · 150', fill: C.ochreSoft }, ...cap('the copy changes…') },
    { c: null, l: null, o: { k: 'bubble', x: 160, y: 300, text: '100' }, ...cap('…and is thrown away. acc is still 100. Next lesson: pointers fix this', C.red) },
  ),
  'A deposit that changes only a copy',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'func (r Rect) Area() float64 is…',
    options: ['A method on Rect', 'A function that returns a Rect'],
    answer: 0,
    explain: '(r Rect) before the name attaches it to Rect.',
  },
  {
    kind: 'choose',
    prompt: 'A method with a value receiver changes a field. Does the caller see it?',
    options: ['Yes', 'No, it changed a copy'],
    answer: 1,
    explain: 'Value receivers get a copy. Use a pointer receiver to change the original.',
  },
  {
    kind: 'choose',
    prompt: 'Why are Owner and Balance capitalised?',
    options: ['Style only', 'Capital names are visible to other packages'],
    answer: 1,
    explain: 'In Go, a capital first letter means exported.',
  },
]

export default function StructsAndMethods() {
  return (
    <PictureLesson
      track="go"
      lesson="structs-and-methods"
      scenes={[
        {
          title: 'A shape for data',
          say: 'A struct groups named fields.',
          code: S.struct,
          beats: [
            { line: 5, note: 'The shape.' },
            { line: 11, note: 'One account.' },
            { line: 12, note: 'Change a field.' },
          ],
          picture: form,
          inside: inside('struct'),
          insideLabel: 'Output',
        },
        {
          title: 'Methods',
          say: 'func (r Rect) Area() attaches a function to a type.',
          code: S.method,
          beats: [
            { line: 14, note: 'A room.' },
            { line: 15, note: 'Its area.' },
          ],
          picture: room,
          inside: inside('method'),
          insideLabel: 'Output',
        },
        {
          title: 'A photocopy',
          say: 'A value receiver works on a copy.',
          code: S.copy,
          beats: [
            { line: 16, note: 'Deposit 50.' },
            { line: 10, note: 'A copy arrives.' },
            { line: 11, note: 'The copy changes.' },
            { line: 17, note: 'Still 100.' },
          ],
          picture: copy,
          inside: inside('copy'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 2: { at: 2, q: 'The copy is now 150. What will acc.Balance print?', options: ['100', '150'], answer: 0 } }}
      examples={[
        { where: 'An API response', code: 'type User struct { ID int; Name string }' },
        { where: 'JSON', code: 'json.Unmarshal(body, &user)' },
        { where: 'A method', code: 'func (u User) Greeting() string' },
      ]}
      lab={{ prompt: 'A book with a Left method. Add a Percent method.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['type T struct { … } groups fields.', 'func (t T) M() is a method.', 'Value receivers get a copy.']}
      practice={practice}
    />
  )
}
