import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './ownership.out.json'
import S from './ownership.snippets.json'
import { ownershipPlay } from './ownership.play'

const inside = shows(out)
const book = (x: number, fill: string = C.ochreSoft, v = 'Wings of Fire') => ({ k: 'crate' as const, x, y: 160, value: v, kind: 'one copy, on the heap', w: 180, h: 80, size: 16, fill })
const person = (x: number, n: string, fill: string = C.paper) => ({ k: 'token' as const, x, y: 90, r: 30, label: n, size: 14, fill })

const move = framesPicture(
  beats(
    { bk: book(80), a: person(170, 'a', C.sageSoft), ...cap('a owns the only copy of the book') },
    { b: person(470, 'b', C.sageSoft), bk: { x: 380 }, a: { fill: C.paper3 }, ...cap('let b = a: the book moves to b; a holds nothing now') },
    { e: { k: 'bubble', x: 170, y: 250, text: 'E0382: borrow of moved value: a' }, a: { fill: C.redSoft }, ...cap('using a afterwards is caught at compile time', C.red) },
  ),
  'A book handed from one owner to another; the first can no longer use it',
)

const borrow = framesPicture(
  beats(
    { bk: book(80), o: person(170, 'book', C.sageSoft), ...cap('book owns the copy') },
    { f: person(470, '&book', C.blueSoft), l: { k: 'arrow', x1: 440, y1: 100, x2: 265, y2: 175, c: C.blue, dash: '6 5' }, ...cap('&book lends it: count_letters can read it') },
    { l: null, f: null, ok: { k: 'bubble', x: 170, y: 290, text: 'still mine: 13 letters' }, ...cap('the loan ends and the owner still has it', C.sage) },
  ),
  'Lending a book to be read and getting it back',
)

const mut = framesPicture(
  beats(
    { bk: book(80), o: person(170, 'card', C.sageSoft), ...cap('a library card') },
    { f: person(470, '&mut', C.ochreSoft), l: { k: 'arrow', x1: 440, y1: 100, x2: 265, y2: 175, c: C.ochre }, ...cap('&mut lends it for writing: only one writer at a time') },
    { bk: { value: '… [returned]', fill: C.sageSoft }, l: null, f: null, ...cap('the change is made; the owner gets it back changed', C.sage) },
  ),
  'Lending something to be changed, one writer at a time',
)

const practice: PracticeItem[] = [
  {
    kind: 'lines',
    prompt: 'Which line does the compiler refuse?',
    code: S.move,
    lang: 'rust',
    answer: 4,
    explain: 'The String moved to b on line 3, so a can’t be used on line 4.',
  },
  {
    kind: 'choose',
    prompt: 'You want a function to read a String without taking it. What should it take?',
    options: ['title: String', 'title: &String (or &str)', 'title: &mut String'],
    answer: 1,
    explain: 'A & borrow lets it read; the caller keeps ownership.',
  },
  {
    kind: 'choose',
    prompt: 'Why can’t two &mut borrows of the same value exist at once?',
    options: ['To stop two writers changing it at the same time', 'Rust forgot to support it'],
    answer: 0,
    explain: 'One writer, or many readers: that rule makes whole kinds of bugs impossible.',
  },
]

export default function Ownership() {
  return (
    <PictureLesson
      track="rust"
      lesson="ownership"
      scenes={[
        {
          title: 'One owner',
          say: 'Each value has exactly one owner. let b = a moves it; a can’t use it after.',
          code: S.move,
          beats: [
            { line: 2, note: 'a owns the book.' },
            { line: 3, note: 'It moves to b.' },
            { line: 4, note: 'a is empty-handed: refused.' },
          ],
          picture: move,
          inside: inside('move'),
          insideLabel: 'The compiler says',
        },
        {
          title: 'Lend to read',
          say: '&value lends it out to read. The owner keeps it.',
          code: S.borrow,
          beats: [
            { line: 6, note: 'The owner.' },
            { line: 7, note: 'Lend it with &.' },
            { line: 8, note: 'Still the owner’s.' },
          ],
          picture: borrow,
          inside: inside('borrow'),
          insideLabel: 'Output',
        },
        {
          title: 'Lend to change',
          say: '&mut lends it out to change. Only one at a time.',
          code: S.mutborrow,
          beats: [
            { line: 6, note: 'A card.' },
            { line: 7, note: 'Lent with &mut.' },
            { line: 8, note: 'Changed and back.' },
          ],
          picture: mut,
          inside: inside('mutborrow'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'After let b = a, can you still print a?', options: ['No, it moved', 'Yes'], answer: 0 },
        1: { at: 1, q: 'After count_letters(&book), who has the book?', options: ['Still book', 'count_letters'], answer: 0 },
      }}
      play={{
        title: 'Run the library desk',
        prompt: 'Add steps to the program. The picture shows who has the book, and the verdict is what the Rust compiler says about it.',
        count: 4,
        node: ownershipPlay,
      }}
      examples={[
        { where: 'Reading without taking', code: 'fn show(order: &Order) { … }' },
        { where: 'Changing in place', code: 'fn add_item(cart: &mut Cart, item: Item) { … }' },
        { where: 'An explicit copy', code: 'let backup = settings.clone();' },
      ]}
      lab={{ prompt: 'A library with one copy of each book. Lend, borrow and copy it.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['One owner. let b = a moves it.', '&x lends to read; many readers are fine.', '&mut x lends to change; one at a time.']}
      practice={practice}
    />
  )
}
