import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './payments.out.json'
import S from './payments.snippets.json'

const inside = shows(out)
const pay = framesPicture(
  beats(
    { w: { k: 'crate', x: 60, y: 140, value: 'Rs 500', kind: 'balance', w: 170, h: 80, size: 24, fill: C.blueSoft }, ...cap('pay returns two things: the balance and an error') },
    { w: { value: 'Rs 300' }, a: { k: 'crate', x: 320, y: 60, value: '300, nil', kind: 'pay 200', w: 200, h: 60, size: 18, fill: C.sageSoft }, ...cap('nil error means it worked') },
    { b: { k: 'crate', x: 320, y: 200, value: '300, "not enough money"', kind: 'pay 900', w: 260, h: 60, size: 15, fill: C.redSoft }, ...cap('a non-nil error says why, and the balance is untouched', C.red) },
  ),
  'Two payments, one returning an error',
)

const check = framesPicture(
  beats(
    { a: { k: 'crate', x: 60, y: 80, value: '"21"', kind: 'typed', w: 130, h: 60, size: 20 }, b: { k: 'crate', x: 60, y: 220, value: '"twenty"', kind: 'typed', w: 130, h: 60, size: 18 }, ...cap('two ages typed into a form') },
    { ok: { k: 'crate', x: 300, y: 80, value: '21, nil', kind: 'Atoi', w: 200, h: 60, size: 18, fill: C.sageSoft }, ...cap('if err != nil { … } right after each call') },
    { er: { k: 'crate', x: 300, y: 220, value: '0, invalid syntax', kind: 'Atoi', w: 200, h: 60, size: 16, fill: C.redSoft }, ...cap('handle it, then continue', C.ink2) },
  ),
  'Parsing ages and checking the error each time',
)

const wrap = framesPicture(
  beats(
    { i: { k: 'crate', x: 40, y: 140, value: 'invalid syntax', kind: 'from Atoi', w: 170, h: 70, size: 16, fill: C.redSoft }, ...cap('a bare error from deep down') },
    { o: { k: 'crate', x: 280, y: 130, value: 'reading age "nine": …', kind: 'fmt.Errorf("…: %w", err)', w: 320, h: 90, size: 16, fill: C.ochreSoft }, ...cap('%w wraps it with context, like a label on a parcel', C.ink2) },
  ),
  'An error wrapped with context',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'A Go function that can fail usually returns…',
    options: ['(value, error)', 'It throws an exception'],
    answer: 0,
    explain: 'Go returns errors as ordinary values.',
  },
  {
    kind: 'choose',
    prompt: 'What does err == nil mean?',
    options: ['It worked', 'It failed'],
    answer: 0,
    explain: 'nil means "no error".',
  },
  {
    kind: 'choose',
    prompt: 'Why use fmt.Errorf("reading age: %w", err)?',
    options: ['To add context while keeping the original error', 'To hide the error'],
    answer: 0,
    explain: '%w wraps it, so callers can still check the cause.',
  },
]

export default function Payments() {
  return (
    <PictureLesson
      track="go"
      lesson="payments"
      scenes={[
        {
          title: 'Errors are values',
          say: 'Return (result, error). nil means it worked.',
          code: S.error,
          beats: [
            { line: 16, note: 'Rs 500.' },
            { line: 12, note: 'Pay 200.' },
            { line: 10, note: 'Pay 900: refused.' },
          ],
          picture: pay,
          inside: inside('error'),
          insideLabel: 'Output',
        },
        {
          title: 'Check right away',
          say: 'if err != nil comes straight after the call.',
          code: S.check,
          beats: [
            { line: 9, note: 'Two inputs.' },
            { line: 15, note: '21.' },
            { line: 12, note: 'An error.' },
          ],
          picture: check,
          inside: inside('check'),
          insideLabel: 'Output',
        },
        {
          title: 'Add context',
          say: 'fmt.Errorf with %w wraps an error with what you were doing.',
          code: S.wrap,
          beats: [
            { line: 9, note: 'Atoi fails.' },
            { line: 11, note: 'Wrapped.' },
          ],
          picture: wrap,
          inside: inside('wrap'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 0: { at: 1, q: 'Balance 300, paying 900. What comes back?', options: ['300 and an error', '-600 and nil'], answer: 0 } }}
      examples={[
        { where: 'Opening a file', code: 'f, err := os.Open(path)\nif err != nil { return err }' },
        { where: 'A web handler', code: 'http.Error(w, err.Error(), 400)' },
        { where: 'Checking a cause', code: 'errors.Is(err, os.ErrNotExist)' },
      ]}
      lab={{ prompt: 'A wallet that refuses bad payments. Try other amounts.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['Return (value, error).', 'Check if err != nil straight away.', 'Wrap with fmt.Errorf("…: %w", err).']}
      practice={practice}
    />
  )
}
