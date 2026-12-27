import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './ticket-counter.out.json'
import S from './ticket-counter.snippets.json'
import { ticketCounterPlay } from './ticket-counter.play'

const inside = shows(out)
const go3 = framesPicture(
  beats(
    { m: { k: 'crate', x: 240, y: 30, value: 'main', kind: 'the boss', w: 160, h: 60, size: 20, fill: C.paper3 }, ...cap('go f() starts f running alongside') },
    { a: { k: 'crate', x: 40, y: 170, value: 'Delhi', kind: 'goroutine', w: 160, h: 64, size: 18, fill: C.blueSoft }, b: { k: 'crate', x: 240, y: 170, value: 'Pune', kind: 'goroutine', w: 160, h: 64, size: 18, fill: C.blueSoft }, c: { k: 'crate', x: 440, y: 170, value: 'Goa', kind: 'goroutine', w: 160, h: 64, size: 18, fill: C.blueSoft }, ...cap('three checks at once, each in its own goroutine') },
    { a: { fill: C.sageSoft }, b: { fill: C.sageSoft }, c: { fill: C.sageSoft }, w: { k: 'bubble', x: 320, y: 320, text: 'wg.Wait(): all three done' }, ...cap('a WaitGroup makes main wait for them', C.sage) },
  ),
  'Three city checks running at once',
)

const kitchen = framesPicture(
  beats(
    { w: { k: 'crate', x: 30, y: 140, value: 'waiter', kind: 'goroutine', w: 140, h: 70, size: 18, fill: C.ochreSoft }, k: { k: 'crate', x: 470, y: 140, value: 'kitchen', kind: 'main', w: 140, h: 70, size: 18, fill: C.blueSoft }, belt: { k: 'rect', x: 180, y: 160, w: 280, h: 30, fill: C.paper3 }, ...cap('a channel is a hatch between two goroutines') },
    { o1: { k: 'token', x: 240, y: 175, r: 30, label: 'dosa' }, ...cap('orders <- "dosa"') },
    { o1: { x: 420 }, o2: { k: 'token', x: 240, y: 175, r: 30, label: 'chai' }, ...cap('the kitchen takes it; the next comes through') },
    { o1: null, o2: { x: 420 }, ...cap('close(orders): no more. The range loop ends', C.ink2) },
  ),
  'Orders passed through a hatch from waiter to kitchen',
)

const clerks = framesPicture(
  beats(
    { q: { k: 'crate', x: 220, y: 40, value: '6 tickets', kind: 'queue channel', w: 200, h: 60, size: 18, fill: C.paper3 }, ...cap('one queue') },
    { a: { k: 'crate', x: 80, y: 200, value: 'Clerk A', kind: 'goroutine', w: 170, h: 70, size: 18, fill: C.blueSoft }, b: { k: 'crate', x: 390, y: 200, value: 'Clerk B', kind: 'goroutine', w: 170, h: 70, size: 18, fill: C.blueSoft }, la: { k: 'arrow', x1: 280, y1: 105, x2: 170, y2: 195 }, lb: { k: 'arrow', x1: 360, y1: 105, x2: 470, y2: 195 }, ...cap('two clerks pull from the same queue') },
    { o: { k: 'bubble', x: 320, y: 320, text: 'tickets served: 6' }, ...cap('the split varies run to run; the total never does', C.ink2) },
  ),
  'Two clerks serving one queue',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What does go doWork() do?',
    options: ['Runs doWork and waits for it', 'Starts doWork alongside and carries on'],
    answer: 1,
    explain: 'go starts a goroutine and returns immediately.',
  },
  {
    kind: 'choose',
    prompt: 'main ends before goroutines finish. What happens to them?',
    options: ['They keep going', 'They’re stopped with the program'],
    answer: 1,
    explain: 'That’s why you wait with a WaitGroup or a channel.',
  },
  {
    kind: 'choose',
    prompt: 'for o := range orders stops when…',
    options: ['The channel is closed and empty', 'After one item'],
    answer: 0,
    explain: 'close tells receivers no more values are coming.',
  },
]

export default function TicketCounter() {
  return (
    <PictureLesson
      track="go"
      lesson="ticket-counter"
      scenes={[
        {
          title: 'Many at once',
          say: 'go f() runs f in a goroutine. A WaitGroup waits for them.',
          code: S.go,
          beats: [
            { line: 9, note: 'A WaitGroup.' },
            { line: 13, note: 'Three goroutines.' },
            { line: 18, note: 'Wait for all.' },
          ],
          picture: go3,
          inside: inside('go'),
          insideLabel: 'Output',
        },
        {
          title: 'A hatch',
          say: 'A channel passes values safely between goroutines.',
          code: S.channel,
          beats: [
            { line: 6, note: 'The hatch.' },
            { line: 8, note: 'Dosa.' },
            { line: 9, note: 'Chai.' },
            { line: 10, note: 'Closed.' },
          ],
          picture: kitchen,
          inside: inside('channel'),
          insideLabel: 'Output',
        },
        {
          title: 'Two clerks, one queue',
          say: 'Workers range over one channel to share the work.',
          code: S.workers,
          beats: [
            { line: 9, note: 'Six tickets.' },
            { line: 22, note: 'Two clerks pull.' },
            { line: 30, note: 'All served.' },
          ],
          picture: clerks,
          inside: inside('workers'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 2: { at: 1, q: 'Clerk A might serve 4 or 2. What does the total always come to?', options: ['6', 'It varies'], answer: 0 } }}
      play={{
        title: 'Run the booking office',
        prompt: 'Set up the clerks and press Run. The picture plays it out, and the output is what Go printed for exactly this program.',
        count: 3,
        node: ticketCounterPlay,
      }}
      examples={[
        { where: 'A web server', code: 'go handle(conn) // one goroutine per visitor' },
        { where: 'Fetching in parallel', code: 'for _, u := range urls { go fetch(u, results) }' },
        { where: 'A job queue', code: 'jobs := make(chan Job, 100)' },
      ]}
      lab={{ prompt: 'A pipeline: numbers in, squares out. Change the range.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['go f() starts a goroutine.', 'Channels pass values: ch <- v, v := <-ch.', 'WaitGroup or close to know when work is done.']}
      practice={practice}
    />
  )
}
