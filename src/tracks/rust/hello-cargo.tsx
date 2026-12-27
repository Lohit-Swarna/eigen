import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { Terminal, type TermLine } from '../../components/python/Terminal'
import { cap, shows } from './common'
import out from './hello-cargo.out.json'
import S from './hello-cargo.snippets.json'

const inside = shows(out)
const typing = (lines: TermLine[], upTo: number[]) => (b: number) => <Terminal title="Starting a Rust project" lines={lines.slice(0, upTo[b])} />
const setup: TermLine[] = [
  { kind: 'note', text: 'install once, from rustup.rs' },
  { kind: 'cmd', text: 'cargo new greeter' },
  { kind: 'out', text: 'Created binary (application) `greeter` package' },
  { kind: 'cmd', text: 'cd greeter' },
  { kind: 'cmd', text: 'cargo run' },
  { kind: 'out', text: 'Compiling greeter v0.1.0' },
  { kind: 'out', text: 'Running `target/debug/greeter`' },
  { kind: 'out', text: 'Hello, world!' },
]

const compile = framesPicture(
  beats(
    { src: { k: 'crate', x: 40, y: 130, value: 'main.rs', kind: 'your code', w: 150, h: 100, size: 20, fill: C.paper }, ...cap('a Rust program starts as text') },
    { rc: { k: 'crate', x: 245, y: 140, value: 'rustc', kind: 'checks everything first', w: 150, h: 80, size: 22, fill: C.ochreSoft }, a1: { k: 'arrow', x1: 195, y1: 180, x2: 240, y2: 180 }, ...cap('the compiler reads all of it before anything runs') },
    { bin: { k: 'crate', x: 450, y: 130, value: 'greeter', kind: 'a program for your machine', w: 150, h: 100, size: 20, fill: C.sageSoft }, a2: { k: 'arrow', x1: 400, y1: 180, x2: 445, y2: 180 }, ...cap('out comes a fast, standalone program') },
    { b: { k: 'bubble', x: 525, y: 100, text: 'Hello, Eigen!' }, ...cap('which then runs: println! prints a line', C.ink2) },
  ),
  'Source code is compiled into a program, which then runs',
)

const fmt = framesPicture(
  beats(
    { t: { k: 'crate', x: 90, y: 90, value: '"{} x {} = {}"', kind: 'a template with {} holes', w: 460, h: 60, size: 18, fill: C.paper }, ...cap('println! fills {} holes in order') },
    { a: { k: 'token', x: 200, y: 230, r: 26, label: '7', fill: C.ochreSoft }, b: { k: 'token', x: 300, y: 230, r: 26, label: '24', fill: C.ochreSoft }, c: { k: 'token', x: 400, y: 230, r: 26, label: '168', fill: C.ochreSoft }, ...cap('the values, in order') },
    { o: { k: 'bubble', x: 320, y: 330, text: '7 x 24 = 168' }, ...cap('{:>8} pads, {:.2} sets decimals, {:?} shows any value for debugging', C.ink2) },
  ),
  'Values dropping into the holes of a println! template',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What does this print?',
    code: `println!("{} + {} = {}", 2, 3, 2 + 3);`,
    lang: 'rust',
    options: ['2 + 3 = 5', '{} + {} = {}', '2 + 3 = 2 + 3'],
    answer: 0,
    explain: 'Each {} is filled with the next value; 2 + 3 is worked out first.',
  },
  {
    kind: 'choose',
    prompt: 'What does println!("{:.1}", 3.14159) print?',
    options: ['3.14159', '3.1', '3'],
    answer: 1,
    explain: ':.1 means one digit after the point.',
  },
  {
    kind: 'choose',
    prompt: 'When does Rust find a typo in the last line of a long program?',
    options: ['When that line runs', 'Before anything runs, at compile time'],
    answer: 1,
    explain: 'rustc checks the whole program first. Nothing runs until it’s all correct.',
  },
]

export default function HelloCargo() {
  return (
    <PictureLesson
      track="rust"
      lesson="hello-cargo"
      scenes={[
        {
          title: 'cargo new, cargo run',
          say: 'cargo makes a project and builds and runs it in one command.',
          beats: [{ note: 'Install Rust once.' }, { note: 'Make a project.' }, { note: 'Step into it.' }, { note: 'Build and run.' }, { note: 'It prints.' }],
          picture: typing(setup, [1, 3, 4, 7, 8]),
        },
        {
          title: 'Compile, then run',
          say: 'The compiler checks the whole program first, then makes a fast standalone one.',
          code: S.hello,
          beats: [
            { line: 1, note: 'Your code.' },
            { line: 1, note: 'Checked by rustc.' },
            { line: 1, note: 'A program comes out.' },
            { line: 2, note: 'It runs.' },
          ],
          picture: compile,
          inside: inside('hello'),
          insideLabel: 'Output',
        },
        {
          title: 'Fill in the blanks',
          say: 'println! fills each {} with the next value.',
          code: S.format,
          beats: [
            { line: 2, note: 'Three holes.' },
            { line: 2, note: 'Three values.' },
            { line: 2, note: 'Filled.' },
          ],
          picture: fmt,
          inside: inside('format'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 2: { at: 1, q: 'What prints?', options: ['7 x 24 = 168', '{} x {} = {}'], answer: 0 } }}
      examples={[
        { where: 'Command-line tools like ripgrep', code: 'cargo install ripgrep' },
        { where: 'A web server', code: 'cargo add axum' },
        { where: 'Logging a value', code: 'println!("{:?}", order);' },
      ]}
      lab={{ prompt: 'Your first Rust program. Change it and run it in the playground.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['cargo new name; cargo run.', 'The compiler checks everything before running.', 'println!("{} {:?} {:.2}", …) fills holes.']}
      practice={practice}
    />
  )
}
