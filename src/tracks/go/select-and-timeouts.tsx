import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './select-and-timeouts.out.json'
import S from './select-and-timeouts.snippets.json'

const inside = shows(out)
const race = framesPicture(
  beats(
    { c: { k: 'crate', x: 40, y: 80, value: 'cab', kind: '30 ms away', w: 150, h: 64, size: 20, fill: C.paper }, a: { k: 'crate', x: 40, y: 220, value: 'auto', kind: '10 ms away', w: 150, h: 64, size: 20, fill: C.paper }, s: { k: 'crate', x: 440, y: 150, value: 'select', kind: 'takes whichever is ready', w: 170, h: 70, size: 20, fill: C.ochreSoft }, ...cap('you booked both; you’ll take the first') },
    { a: { x: 250, fill: C.sageSoft }, ...cap('the auto arrives first') },
    { a: { x: 440, y: 260 }, o: { k: 'bubble', x: 320, y: 330, text: 'first: auto' }, ...cap('select runs that case and moves on', C.sage) },
  ),
  'A cab and an auto racing; select takes the first',
)

const tout = framesPicture(
  beats(
    { r: { k: 'crate', x: 40, y: 100, value: 'price API', kind: 'needs 200 ms', w: 170, h: 70, size: 18, fill: C.paper }, t: { k: 'crate', x: 40, y: 230, value: 'time.After', kind: '50 ms', w: 170, h: 70, size: 18, fill: C.paper3 }, ...cap('wait for the answer, or a timer, whichever first') },
    { t: { x: 300, fill: C.ochreSoft }, ...cap('50 ms: the timer fires first') },
    { o: { k: 'bubble', x: 420, y: 330, text: 'gave up waiting, showing cached price' }, ...cap('a slow server never freezes your app', C.ink2) },
  ),
  'A slow server losing to a timeout',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Two channels are both ready. Which case does select run?',
    options: ['Always the first written', 'One of them, picked at random'],
    answer: 1,
    explain: 'select picks randomly among ready cases.',
  },
  {
    kind: 'choose',
    prompt: 'What does case <-time.After(2 * time.Second) give you?',
    options: ['A timeout', 'A 2-second pause before every case'],
    answer: 0,
    explain: 'It’s a channel that delivers once after the time.',
  },
]

export default function SelectAndTimeouts() {
  return (
    <PictureLesson
      track="go"
      lesson="select-and-timeouts"
      scenes={[
        {
          title: 'Whichever comes first',
          say: 'select waits on several channels and runs the first ready one.',
          code: S.select,
          beats: [
            { line: 11, note: 'Two rides booked.' },
            { line: 16, note: 'Auto first.' },
            { line: 17, note: 'Done.' },
          ],
          picture: race,
          inside: inside('select'),
          insideLabel: 'Output',
        },
        {
          title: 'Don’t wait forever',
          say: 'time.After in a select gives up after a set time.',
          code: S.timeout,
          beats: [
            { line: 10, note: 'A slow reply.' },
            { line: 14, note: 'Timer fires.' },
            { line: 15, note: 'Fallback.' },
          ],
          picture: tout,
          inside: inside('timeout'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 1: { at: 0, q: 'Reply takes 200 ms, timeout is 50 ms. What prints?', options: ['The fallback', 'price: Rs 249'], answer: 0 } }}
      examples={[
        { where: 'An HTTP client', code: 'http.Client{Timeout: 5 * time.Second}' },
        { where: 'Cancelling work', code: 'case <-ctx.Done(): return ctx.Err()' },
        { where: 'A ticker', code: 'for range time.Tick(time.Minute) { … }' },
      ]}
      lab={{ prompt: 'A fetch that times out. Change the delays.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['select runs the first ready case.', 'time.After gives a timeout.', 'Fast fallbacks keep apps responsive.']}
      practice={practice}
    />
  )
}
