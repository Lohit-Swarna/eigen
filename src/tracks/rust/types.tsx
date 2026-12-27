import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './types.out.json'
import S from './types.snippets.json'

const inside = shows(out)
const jar = (x: number, w: number, v: string, kind: string, fill: string) => ({ k: 'crate' as const, x, y: 140, value: v, kind, w, h: 90, size: 22, fill })

const sizes = framesPicture(
  beats(
    { a: jar(40, 110, '255', 'u8: 0 to 255', C.ochreSoft), ...cap('every number has a size, like a jar') },
    { b: jar(190, 150, '…', 'i32: about ±2 billion', C.blueSoft), c: jar(380, 220, '9000000000', 'i64: much bigger', C.sageSoft), ...cap('bigger jars hold bigger numbers') },
    { a: { fill: C.redSoft }, o: { k: 'bubble', x: 95, y: 110, text: 'checked_add(1) → None' }, ...cap('255 + 1 doesn’t fit in a u8: Rust makes you say what should happen', C.red) },
  ),
  'Number types drawn as jars of different sizes',
)

const divide = framesPicture(
  beats(
    { a: jar(60, 180, '7 / 2 = 3', 'whole numbers', C.blueSoft), ...cap('whole numbers divide to a whole number') },
    { b: jar(60, 180, '7 % 2 = 1', 'the remainder', C.blueSoft), a: { y: 40 }, ...cap('% gives what’s left over') },
    { c: jar(380, 200, '7.0 / 2.0 = 3.5', 'f64: decimals', C.sageSoft), ...cap('write 7.0 to get decimals', C.sage) },
  ),
  'Whole-number and decimal division side by side',
)

const mix = framesPicture(
  beats(
    { q: jar(60, 120, '3', 'i32', C.blueSoft), p: jar(300, 140, '49.5', 'f64', C.ochreSoft), x: { k: 'text', x: 240, y: 190, text: '×', size: 30 }, ...cap('three plates at ₹49.5') },
    { err: { k: 'bubble', x: 320, y: 110, text: 'E0277: cannot multiply i32 by f64' }, ...cap('Rust never mixes number types by itself') },
    { q: { value: '3.0', kind: 'qty as f64', fill: C.sageSoft }, err: null, ok: { k: 'bubble', x: 320, y: 300, text: '148.5' }, ...cap('convert one with as, and it works', C.sage) },
  ),
  'An i32 and an f64 refuse to multiply until one is converted',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What does println!("{}", 9 / 4) print?',
    options: ['2.25', '2', '3'],
    answer: 1,
    explain: 'Both are whole numbers, so the fraction is dropped.',
  },
  {
    kind: 'lines',
    prompt: 'Which line stops this compiling?',
    code: S.mix,
    lang: 'rust',
    answer: 4,
    explain: 'qty is i32 and price is f64. Write qty as f64 * price.',
  },
  {
    kind: 'choose',
    prompt: 'Which type would you choose for a person’s age?',
    options: ['f64', 'u8', 'String'],
    answer: 1,
    explain: 'A whole number from 0 to 255 fits every human age, and can’t be negative.',
  },
]

export default function Types() {
  return (
    <PictureLesson
      track="rust"
      lesson="types"
      scenes={[
        {
          title: 'Numbers come in sizes',
          say: 'u8, i32 and i64 are jars of different sizes. Overflow is something you handle on purpose.',
          code: S.ints,
          beats: [
            { line: 2, note: 'A u8 holds up to 255.' },
            { line: 6, note: 'Bigger types for bigger numbers.' },
            { line: 3, note: '255 + 1 doesn’t fit: None.' },
          ],
          picture: sizes,
          inside: inside('ints'),
          insideLabel: 'Output',
        },
        {
          title: 'Whole or decimal',
          say: 'Integer division drops the fraction. Use f64 for decimals.',
          code: S.divide,
          beats: [
            { line: 2, note: '7 / 2 is 3.' },
            { line: 3, note: '7 % 2 is 1.' },
            { line: 4, note: '7.0 / 2.0 is 3.5.' },
          ],
          picture: divide,
          inside: inside('divide'),
          insideLabel: 'Output',
        },
        {
          title: 'No mixing',
          say: 'Rust won’t mix i32 and f64 silently. Convert with as.',
          code: S.mix,
          beats: [
            { line: 4, note: 'An i32 times an f64?' },
            { line: 4, note: 'Refused.' },
            { line: 4, note: 'Converted, it works.' },
          ],
          picture: mix,
          inside: inside('mix'),
          insideLabel: 'The compiler says',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'A u8 holding 255. What does checked_add(1) give?', options: ['None', '256', '0'], answer: 0 },
        1: { at: 0, q: 'What is 7 / 2 in Rust, with whole numbers?', options: ['3', '3.5'], answer: 0 },
      }}
      examples={[
        { where: 'Pixel colours', code: 'let red: u8 = 255;' },
        { where: 'A bank balance in paise', code: 'let balance: i64 = 1_250_000;' },
        { where: 'GPS coordinates', code: 'let lat: f64 = 12.9716;' },
      ]}
      lab={{ prompt: 'A canteen bill. Change the plates and the price, then run it in the playground.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['Integers: u8, i32, i64 (sizes). Decimals: f64.', 'Whole / whole drops the fraction.', 'Convert between types with as.']}
      practice={practice}
    />
  )
}
