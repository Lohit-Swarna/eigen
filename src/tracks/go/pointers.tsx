import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './pointers.out.json'
import S from './pointers.snippets.json'

const inside = shows(out)
const addr = framesPicture(
  beats(
    { b: { k: 'crate', x: 100, y: 140, value: '100', kind: 'balance · house 0xc0…', w: 200, h: 90, size: 28, fill: C.blueSoft }, ...cap('balance lives at an address') },
    { p: { k: 'crate', x: 400, y: 40, value: '&balance', kind: 'p: the address', w: 180, h: 60, size: 18, fill: C.paper3 }, l: { k: 'arrow', x1: 400, y1: 80, x2: 305, y2: 160 }, ...cap('p := &balance writes down the address') },
    { b: { value: '150', fill: C.sageSoft }, ...cap('*p = *p + 50 goes to that address and changes what’s there', C.sage) },
  ),
  'A pointer as an address slip leading to the balance',
)

const fix = framesPicture(
  beats(
    { a: { k: 'crate', x: 60, y: 140, value: 'Ravi · 100', kind: 'acc', w: 200, h: 80, size: 20, fill: C.blueSoft }, ...cap('func (a *Account) Deposit: a pointer receiver') },
    { s: { k: 'crate', x: 380, y: 140, value: '*Account', kind: 'the address, not a copy', w: 200, h: 80, size: 20, fill: C.paper3 }, l: { k: 'arrow', x1: 375, y1: 180, x2: 265, y2: 180 }, ...cap('the method gets directions to acc') },
    { a: { value: 'Ravi · 150', fill: C.sageSoft }, ...cap('so the deposit lands in the real account', C.sage) },
  ),
  'A deposit through a pointer reaching the real account',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'x := 5; p := &x; *p = 9. What is x?',
    options: ['5', '9'],
    answer: 1,
    explain: 'p points at x, so *p = 9 changes x.',
  },
  {
    kind: 'choose',
    prompt: 'Which receiver lets Deposit change the account?',
    options: ['func (a Account)', 'func (a *Account)'],
    answer: 1,
    explain: 'A pointer receiver works on the original.',
  },
  {
    kind: 'choose',
    prompt: 'What does & do?',
    options: ['Gives the address of a variable', 'Adds two numbers'],
    answer: 0,
    explain: '&x is "where x lives"; *p is "what’s at that address".',
  },
]

export default function Pointers() {
  return (
    <PictureLesson
      track="go"
      lesson="pointers"
      scenes={[
        {
          title: 'An address slip',
          say: '&x is where x lives. *p reaches through to it.',
          code: S.address,
          beats: [
            { line: 6, note: 'Rs 100.' },
            { line: 7, note: 'Its address.' },
            { line: 8, note: 'Change through it.' },
          ],
          picture: addr,
          inside: inside('address'),
          insideLabel: 'Output',
        },
        {
          title: 'The real account',
          say: 'A pointer receiver changes the original.',
          code: S.method,
          beats: [
            { line: 15, note: 'Rs 100.' },
            { line: 10, note: 'A pointer receiver.' },
            { line: 17, note: '150.' },
          ],
          picture: fix,
          inside: inside('method'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 1: { at: 1, q: 'With *Account, what will Balance print?', options: ['150', '100'], answer: 0 } }}
      examples={[
        { where: 'Changing a struct', code: 'func (s *Server) Start() error' },
        { where: 'Decoding JSON', code: 'json.Unmarshal(data, &cfg)' },
        { where: 'Optional values', code: 'var nickname *string' },
      ]}
      lab={{ prompt: 'A gate counter. Tick it ten times.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['&x: the address of x.', '*p: what p points at.', 'Pointer receivers change the original.']}
      practice={practice}
    />
  )
}
