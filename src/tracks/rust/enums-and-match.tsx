import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './enums-and-match.out.json'
import S from './enums-and-match.snippets.json'

const inside = shows(out)
const door = (x: number, v: string, kind: string, fill: string = C.paper) => ({ k: 'crate' as const, x, y: 80, value: v, kind, w: 170, h: 70, size: 16, fill })

const enumPic = framesPicture(
  beats(
    { c: door(30, 'Cash', 'nothing extra', C.sageSoft), ...cap('a payment is one of three kinds') },
    { k: door(235, 'Card(4242)', 'carries the last 4 digits', C.blueSoft) },
    { u: door(440, 'Upi("asha@…")', 'carries an id', C.ochreSoft), ...cap('each kind can carry its own data', C.ink2) },
  ),
  'A payment that is one of three kinds, each carrying its own data',
)

const matchPic = framesPicture(
  beats(
    { c: door(30, 'Cash', ''), k: door(235, 'Card(last4)', ''), u: door(440, 'Upi(id)', ''), p: { k: 'token', x: 320, y: 280, r: 40, label: 'Card(4242)', size: 11, fill: C.blueSoft }, ...cap('match sends a value through the door that fits') },
    { p: { y: 115 }, k: { fill: C.blueSoft }, ...cap('Card fits; last4 is 4242 inside the branch') },
    { o: { k: 'bubble', x: 320, y: 290, text: 'card ending 4242' }, ...cap('', C.ink2) },
  ),
  'A payment value going through the matching door',
)

const missing = framesPicture(
  beats(
    { r: door(30, 'Red → stop', ''), g: door(440, 'Green → go', ''), ...cap('a match with only two doors') },
    { a: { k: 'token', x: 320, y: 280, r: 40, label: 'Amber', size: 13, fill: C.ochreSoft }, ...cap('but a light can also be Amber') },
    { e: { k: 'bubble', x: 320, y: 120, text: 'E0004: Light::Amber not covered' }, a: { fill: C.redSoft }, ...cap('the compiler won’t let a case slip through', C.red) },
  ),
  'A missing case is caught by the compiler',
)

const practice: PracticeItem[] = [
  {
    kind: 'lines',
    prompt: 'This won’t compile. Which line is the match missing a case on?',
    code: S.missing,
    lang: 'rust',
    answer: 8,
    explain: 'The match has Red and Green but not Amber. Add Light::Amber => "get ready".',
  },
  {
    kind: 'choose',
    prompt: 'What does _ => mean as the last arm of a match?',
    options: ['Every other case', 'An error', 'Nothing'],
    answer: 0,
    explain: '_ matches anything not handled above it.',
  },
  {
    kind: 'choose',
    prompt: 'Why use an enum for payment kinds instead of a String like "card"?',
    options: ['Typos like "crad" become impossible, and match must handle every kind', 'It uses less memory'],
    answer: 0,
    explain: 'The compiler knows every kind there can be.',
  },
]

export default function EnumsAndMatch() {
  return (
    <PictureLesson
      track="rust"
      lesson="enums-and-match"
      scenes={[
        {
          title: 'One of several kinds',
          say: 'An enum is a value that is one of a fixed set of kinds, each with its own data.',
          code: S.enum,
          beats: [
            { line: 3, note: 'Cash.' },
            { line: 4, note: 'Card, with digits.' },
            { line: 5, note: 'UPI, with an id.' },
          ],
          picture: enumPic,
          inside: inside('enum'),
          insideLabel: 'Output',
        },
        {
          title: 'Through the right door',
          say: 'match picks the branch that fits and unpacks its data.',
          code: S.match,
          beats: [
            { line: 9, note: 'Three doors.' },
            { line: 11, note: 'Card fits.' },
            { line: 17, note: 'Described.' },
          ],
          picture: matchPic,
          inside: inside('match'),
          insideLabel: 'Output',
        },
        {
          title: 'No case forgotten',
          say: 'match must cover every kind, or it doesn’t compile.',
          code: S.missing,
          beats: [
            { line: 8, note: 'Two doors.' },
            { line: 15, note: 'An Amber light.' },
            { line: 8, note: 'Not covered: refused.' },
          ],
          picture: missing,
          inside: inside('missing'),
          insideLabel: 'The compiler says',
        },
      ]}
      guesses={{
        1: { at: 0, q: 'Payment::Card(4242) goes through which door?', options: ['Card', 'Cash', 'Upi'], answer: 0 },
        2: { at: 1, q: 'Amber has no door. What happens?', options: ['It doesn’t compile', 'It prints nothing'], answer: 0 },
      }}
      examples={[
        { where: 'An order’s status', code: 'enum Status { Placed, Cooking, OnTheWay(u32), Delivered }' },
        { where: 'Keyboard input', code: 'match key { Key::Up => …, Key::Down => …, _ => {} }' },
        { where: 'Only one case', code: 'if let Payment::Upi(id) = p { … }' },
      ]}
      lab={{ prompt: 'Traffic lights. Add a Flashing light and handle it.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['enum: one of several kinds, each with data.', 'match unpacks the kind that fits.', 'Every kind must be handled (or _ =>).']}
      practice={practice}
    />
  )
}
