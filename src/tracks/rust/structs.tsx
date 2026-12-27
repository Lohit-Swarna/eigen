import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './structs.out.json'
import S from './structs.snippets.json'

const inside = shows(out)

const form = framesPicture(
  beats(
    { t: { k: 'crate', x: 200, y: 40, value: 'struct Account', kind: 'owner: String · balance: u32', w: 240, h: 70, size: 18, fill: C.paper3 }, ...cap('a struct names a shape for data') },
    { a: { k: 'crate', x: 200, y: 190, value: 'Asha · 500', kind: 'one Account', w: 240, h: 80, size: 20, fill: C.blueSoft }, ...cap('fill every field to make one') },
    { o: { k: 'bubble', x: 320, y: 320, text: 'Account { owner: "Asha", balance: 500 }' }, ...cap('#[derive(Debug)] lets {:?} print it', C.ink2) },
  ),
  'An account shape, and one account made from it',
)

const methods = framesPicture(
  beats(
    { a: { k: 'crate', x: 200, y: 150, value: 'Ravi · 0', kind: 'Account::new("Ravi")', w: 240, h: 80, size: 20, fill: C.paper }, ...cap('new is a function on the type') },
    { d: { k: 'crate', x: 40, y: 40, value: '+700', kind: 'deposit: &mut self', w: 130, h: 60, size: 18, fill: C.sageSoft }, a: { value: 'Ravi · 700', fill: C.sageSoft }, ...cap('&mut self: this method changes the account') },
    { c: { k: 'crate', x: 470, y: 40, value: '900?', kind: 'can_pay: &self', w: 130, h: 60, size: 18, fill: C.blueSoft }, o: { k: 'bubble', x: 535, y: 260, text: 'false' }, ...cap('&self: this one only reads it', C.ink2) },
  ),
  'Methods that change an account and methods that only read it',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'A method that only reads the struct should take…',
    options: ['self', '&self', '&mut self'],
    answer: 1,
    explain: '&self borrows it to read. &mut self is for changes; self takes it over.',
  },
  {
    kind: 'choose',
    prompt: 'How do you call fn new(owner: &str) -> Account inside impl Account?',
    options: ['Account::new("Asha")', 'new Account("Asha")', 'Account.new("Asha")'],
    answer: 0,
    explain: 'Functions on a type (with no self) are called with ::.',
  },
  {
    kind: 'choose',
    prompt: 'What does #[derive(Debug)] give you?',
    options: ['A way to print the struct with {:?}', 'Faster code', 'Automatic saving'],
    answer: 0,
    explain: 'derive writes common code for you, here the debug printing.',
  },
]

export default function Structs() {
  return (
    <PictureLesson
      track="rust"
      lesson="structs"
      scenes={[
        {
          title: 'A shape for data',
          say: 'A struct groups named fields into one type.',
          code: S.define,
          beats: [
            { line: 2, note: 'The shape.' },
            { line: 8, note: 'One account.' },
            { line: 10, note: 'Printed for debugging.' },
          ],
          picture: form,
          inside: inside('define'),
          insideLabel: 'Output',
        },
        {
          title: 'Things it can do',
          say: 'impl adds methods. &self reads, &mut self changes.',
          code: S.methods,
          beats: [
            { line: 8, note: 'A new account.' },
            { line: 11, note: 'Deposit: changes it.' },
            { line: 14, note: 'Can pay 900? Reads it.' },
          ],
          picture: methods,
          inside: inside('methods'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 1: { at: 1, q: 'Ravi has 700. Can he pay 900?', options: ['false', 'true'], answer: 0 } }}
      examples={[
        { where: 'A game character', code: 'struct Player { name: String, hp: u32 }' },
        { where: 'An API response', code: '#[derive(Deserialize)]\nstruct Weather { temp: f64 }' },
        { where: 'A point on a map', code: 'struct Point { lat: f64, lon: f64 }' },
      ]}
      lab={{ prompt: 'A library book you can borrow and return. Add a give_back method.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['struct Name { field: Type, … }', 'impl Name { fn method(&self) … }', 'Type::new(…) by convention makes one.']}
      practice={practice}
    />
  )
}
