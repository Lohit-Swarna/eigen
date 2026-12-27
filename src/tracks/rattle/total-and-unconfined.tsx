import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, MAX } from './common'

const MAIN = `#[unconfined]
fn main() {
    println!("{}", max(3, 9));
}`

const rooms = framesPicture(
  beats(
    { t: { k: 'crate', x: 40, y: 90, value: '#[total]', kind: 'never panics · always finishes · no IO', w: 260, h: 110, size: 22, fill: C.sageSoft }, ...cap('a total function is pure work: it can’t crash, hang or touch the outside') },
    { u: { k: 'crate', x: 340, y: 90, value: '#[unconfined]', kind: 'may print, read files, exit', w: 260, h: 110, size: 22, fill: C.ochreSoft }, ...cap('unconfined code may do any IO, like println!') },
    { d: { k: 'arrow', x1: 470, y1: 205, x2: 170, y2: 205, dash: '6 5' }, n: { k: 'text', x: 320, y: 250, text: 'main calls max', size: 14, c: C.ink2 }, ...cap('keep the logic total and the IO at the edge', C.ink2) },
  ),
  'A total room for pure logic and an unconfined room for IO',
)

const abort = framesPicture(
  beats(
    { p: { k: 'crate', x: 220, y: 90, value: 'process', kind: 'running', w: 200, h: 80, size: 20, fill: C.blueSoft }, ...cap('in Rust a panic unwinds and runs clean-up code') },
    { p: { value: 'panic!', fill: C.redSoft }, s: { k: 'bubble', x: 320, y: 260, text: 'SIGILL: stopped on the spot' }, ...cap('in Rattle a panic aborts at once. No destructors run', C.red) },
    { s: null, t: { k: 'crate', x: 220, y: 230, value: '#![total]', kind: 'crate default: nothing may panic', w: 200, h: 70, size: 18, fill: C.sageSoft }, ...cap('that’s why total code, which provably can’t panic, matters', C.sage) },
  ),
  'A panic stopping a process immediately',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Can a #[total] function call println!?',
    options: ['Yes', 'No, total code does no IO'],
    answer: 1,
    explain: 'A system call may block, so total code does no IO.',
  },
  {
    kind: 'choose',
    prompt: 'What happens when a Rattle program panics?',
    options: ['It unwinds and runs destructors', 'It aborts at once with SIGILL'],
    answer: 1,
    explain: 'Panics abort; there is no unwinding.',
  },
  {
    kind: 'choose',
    prompt: 'A crate says #![total]. How does one function opt out?',
    options: ['#[partial]', '#[unsafe]'],
    answer: 0,
    explain: '#[partial] opts a function out of the crate default.',
  },
]

export default function TotalAndUnconfined() {
  return (
    <PictureLesson
      track="rattle"
      lesson="total-and-unconfined"
      scenes={[
        {
          title: 'Pure work, and the edges',
          say: '#[total] can’t panic or hang and does no IO. #[unconfined] may do anything.',
          code: MAIN,
          beats: [
            { line: 3, note: 'max is total.' },
            { line: 1, note: 'main prints, so it’s unconfined.' },
            { line: 3, note: 'Logic inside, IO outside.' },
          ],
          picture: rooms,
        },
        {
          title: 'Panics stop everything',
          say: 'No unwinding: a panic kills the process straight away.',
          code: MAX,
          beats: [
            { line: 1, note: 'Running.' },
            { line: 1, note: 'A panic aborts.' },
            { line: 1, note: 'Total code can’t panic.' },
          ],
          picture: abort,
        },
      ]}
      guesses={{ 0: { at: 0, q: 'main uses println!. Can main be #[total]?', options: ['No, it does IO', 'Yes'], answer: 0 } }}
      examples={[
        { where: 'A crate default', code: '#![total]' },
        { where: 'Opting out', code: '#[partial]' },
        { where: 'No panics allowed', code: '#![never_panics]' },
      ]}
      remember={['#[total]: no panic, finishes, no IO.', '#[unconfined]: may print and exit.', 'Panics abort; nothing unwinds.']}
      practice={practice}
    />
  )
}
