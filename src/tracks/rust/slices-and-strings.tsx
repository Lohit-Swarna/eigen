import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './slices-and-strings.out.json'
import S from './slices-and-strings.snippets.json'

const inside = shows(out)
const chars = (s: string, y: number, fill: string = C.paper) => Object.fromEntries([...s].map((ch, i) => [`c${i}`, { k: 'crate' as const, x: 40 + i * 43, y, value: ch, w: 40, h: 48, size: 18, fill }]))

const two = framesPicture(
  beats(
    { f: { k: 'crate', x: 40, y: 90, value: '"Chennai"', kind: '&str: fixed text, borrowed', w: 240, h: 70, size: 20, fill: C.blueSoft }, ...cap('&str: text written in the program') },
    { o: { k: 'crate', x: 360, y: 90, value: 'Chen', kind: 'String: owned, can grow', w: 240, h: 70, size: 20, fill: C.ochreSoft }, ...cap('String: text you own and can change') },
    { o: { value: 'Chennai' }, ...cap('push_str grows it') },
    { eq: { k: 'bubble', x: 320, y: 260, text: 'same text: true' }, ...cap('they compare by their letters', C.ink2) },
  ),
  'Borrowed fixed text and owned growable text',
)

const phone = '+919876543210'
const slice = framesPicture(
  beats(
    { ...chars(phone, 140), ...cap('a phone number, as a String') },
    { ...Object.fromEntries([0, 1, 2].map((i) => [`c${i}`, { fill: C.blueSoft }])), t1: { k: 'text', x: 103, y: 230, text: '&phone[0..3]', mono: true, size: 14, c: C.blue }, ...cap('a slice is a view of part of it, with no copying') },
    { ...Object.fromEntries([...phone].map((_, i) => [`c${i}`, i >= 3 ? { fill: C.ochreSoft } : {}])), t2: { k: 'text', x: 380, y: 230, text: '&phone[3..]', mono: true, size: 14, c: C.ochre }, ...cap('[3..] runs to the end') },
  ),
  'Two slices viewing parts of a phone number',
)

const first = framesPicture(
  beats(
    { ...chars('Asha Rao', 140), ...cap('a full name') },
    { ...Object.fromEntries([0, 1, 2, 3].map((i) => [`c${i}`, { fill: C.sageSoft }])), ...cap('first_word returns a slice up to the first space') },
    { o: { k: 'bubble', x: 125, y: 110, text: 'Asha' }, ...cap('&str parameters accept both kinds of text', C.ink2) },
  ),
  'The first word of a name, returned as a slice',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'let s = String::from("Kolkata"); what is &s[0..4]?',
    options: ['"Kolk"', '"Kolka"', '"olka"'],
    answer: 0,
    explain: 'From index 0 up to, not including, 4.',
  },
  {
    kind: 'choose',
    prompt: 'Which can grow with push_str?',
    options: ['A &str', 'A String'],
    answer: 1,
    explain: 'A String owns its text and can change it. A &str is a borrowed view.',
  },
  {
    kind: 'choose',
    prompt: 'Why write fn f(s: &str) rather than fn f(s: &String)?',
    options: ['It accepts both String values and text literals', 'It’s required'],
    answer: 0,
    explain: '&String turns into &str automatically, so &str takes more kinds of text.',
  },
]

export default function SlicesAndStrings() {
  return (
    <PictureLesson
      track="rust"
      lesson="slices-and-strings"
      scenes={[
        {
          title: 'Two kinds of text',
          say: '&str is borrowed text; String is text you own and can grow.',
          code: S.two,
          beats: [
            { line: 2, note: 'A fixed &str.' },
            { line: 3, note: 'An owned String.' },
            { line: 4, note: 'Grown.' },
            { line: 5, note: 'Same letters.' },
          ],
          picture: two,
          inside: inside('two'),
          insideLabel: 'Output',
        },
        {
          title: 'A view of part',
          say: '&s[a..b] is a slice: a view of some of the text, not a copy.',
          code: S.slice,
          beats: [
            { line: 2, note: 'A phone number.' },
            { line: 3, note: 'The first three.' },
            { line: 4, note: 'The rest.' },
          ],
          picture: slice,
          inside: inside('slice'),
          insideLabel: 'Output',
        },
        {
          title: 'Return a slice',
          say: 'Functions can hand back a slice of their input.',
          code: S.first,
          beats: [
            { line: 6, note: 'A name.' },
            { line: 2, note: 'Up to the first space.' },
            { line: 8, note: 'Works on literals too.' },
          ],
          picture: first,
          inside: inside('first'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 1: { at: 1, q: '&phone[3..] gives…', options: ['9876543210', '+91'], answer: 0 } }}
      examples={[
        { where: 'File extensions', code: 'let ext = &name[name.len() - 3..];' },
        { where: 'Building a message', code: 'let mut msg = String::new();\nmsg.push_str("Hi");' },
        { where: 'Taking any text', code: 'fn greet(name: &str) { … }' },
      ]}
      lab={{ prompt: 'Clean a sign-up name. Try other inputs in the playground.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['&str borrows text; String owns it.', '&s[a..b] is a slice: a view, not a copy.', 'Take &str in functions to accept both.']}
      practice={practice}
    />
  )
}
