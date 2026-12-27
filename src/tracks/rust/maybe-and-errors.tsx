import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './maybe-and-errors.out.json'
import S from './maybe-and-errors.snippets.json'

const inside = shows(out)
const seat = (i: number, v: string, fill: string = C.paper) => ({ [`s${i}`]: { k: 'crate' as const, x: 60 + i * 120, y: 90, value: v, kind: String(i), w: 100, h: 60, size: 18, fill } })
const boxOf = (x: number, v: string, kind: string, fill: string) => ({ k: 'crate' as const, x, y: 240, value: v, kind, w: 200, h: 70, size: 18, fill })

const option = framesPicture(
  beats(
    { ...seat(0, 'A1'), ...seat(1, 'A2'), ...seat(2, 'B4'), ...cap('booked seats') },
    { ...seat(2, 'B4', C.sageSoft), a: boxOf(80, 'Some(2)', 'found: a box with a value', C.sageSoft), ...cap('looking for B4: Some(2)') },
    { b: boxOf(360, 'None', 'not found: an empty box', C.paper3), ...cap('looking for C7: None. There is no null in Rust', C.ink2) },
  ),
  'A search that hands back either a filled box or an empty one',
)

const result = framesPicture(
  beats(
    { a: { k: 'crate', x: 60, y: 80, value: '"21"', kind: 'typed', w: 120, h: 60, size: 20 }, b: { k: 'crate', x: 60, y: 220, value: '"twenty"', kind: 'typed', w: 120, h: 60, size: 18 }, ...cap('two ages typed into a form') },
    { ok: boxOf(260, 'Ok(21)', 'it worked, with the value', C.sageSoft), okL: { k: 'arrow', x1: 185, y1: 110, x2: 255, y2: 250 }, ...cap('parse returns Ok with the number…') },
    { err: { ...boxOf(260, 'Err(invalid digit)', 'it failed, with why', C.redSoft), y: 100 }, ...cap('…or Err with the reason. You have to look inside to use it', C.ink2) },
  ),
  'Parsing gives back Ok with a number or Err with a reason',
)

const q = framesPicture(
  beats(
    { a: { k: 'crate', x: 40, y: 140, value: '"nine"', kind: 'age_text', w: 130, h: 70, size: 18 }, ...cap('parse might fail') },
    { qm: { k: 'crate', x: 240, y: 140, value: '?', kind: 'on Err: return it now', w: 120, h: 70, size: 32, fill: C.ochreSoft }, ...cap('? passes an error straight back to the caller') },
    { e: { k: 'crate', x: 430, y: 140, value: 'Err("not a number")', kind: 'returned early', w: 190, h: 70, size: 14, fill: C.redSoft }, ...cap('so the happy path reads top to bottom', C.ink2) },
  ),
  'The question mark returning an error early',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What does "42".parse::<u32>() give?',
    options: ['42', 'Ok(42)', 'Some(42)'],
    answer: 1,
    explain: 'Parsing can fail, so it returns a Result: Ok(42) when it works.',
  },
  {
    kind: 'choose',
    prompt: 'A function returns Option<User>. The user isn’t found. What comes back?',
    options: ['null', 'None', 'An error'],
    answer: 1,
    explain: 'Rust has no null; None says “nothing here” and you must check for it.',
  },
  {
    kind: 'choose',
    prompt: 'Where can you use the ? operator?',
    options: ['Anywhere', 'In a function that itself returns Result (or Option)'],
    answer: 1,
    explain: '? returns the error to the caller, so the function must return the same kind of thing.',
  },
]

export default function MaybeAndErrors() {
  return (
    <PictureLesson
      track="rust"
      lesson="maybe-and-errors"
      scenes={[
        {
          title: 'Maybe there’s a value',
          say: 'Option is Some(value) or None. There’s no null to forget about.',
          code: S.option,
          beats: [
            { line: 6, note: 'Booked seats.' },
            { line: 7, note: 'B4: Some(2).' },
            { line: 11, note: 'C7: None.' },
          ],
          picture: option,
          inside: inside('option'),
          insideLabel: 'Output',
        },
        {
          title: 'It worked, or here’s why not',
          say: 'Result is Ok(value) or Err(reason). match handles both.',
          code: S.result,
          beats: [
            { line: 2, note: 'Two inputs.' },
            { line: 4, note: '"21" is Ok.' },
            { line: 5, note: '"twenty" is an Err.' },
          ],
          picture: result,
          inside: inside('result'),
          insideLabel: 'Output',
        },
        {
          title: 'Pass it up with ?',
          say: '? unwraps an Ok, or returns the Err to the caller straight away.',
          code: S.question,
          beats: [
            { line: 8, note: '"nine".' },
            { line: 2, note: 'parse fails; ? returns now.' },
            { line: 8, note: 'The caller gets the Err.' },
          ],
          picture: q,
          inside: inside('question'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'And searching for C7?', options: ['None', 'Some(3)', 'A crash'], answer: 0 },
        1: { at: 1, q: '"twenty".parse::<u32>() gives…', options: ['Err(…)', 'Ok(20)'], answer: 0 },
      }}
      examples={[
        { where: 'Looking up a user', code: 'fn find(id: u32) -> Option<User>' },
        { where: 'Reading a file', code: 'let text = std::fs::read_to_string("notes.txt")?;' },
        { where: 'A default for missing', code: 'let city = user.city.unwrap_or("unknown");' },
      ]}
      lab={{ prompt: 'A cinema booking. Try a seat that’s taken and an age that isn’t a number.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['Option: Some(x) or None.', 'Result: Ok(x) or Err(why).', '? returns the error early.']}
      practice={practice}
    />
  )
}
