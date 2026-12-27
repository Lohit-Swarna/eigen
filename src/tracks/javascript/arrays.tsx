import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'
import { arraysPlay } from './arrays.play'

const S = {
  index: `const playlist = ["Kesariya", "Ilahi", "Tum Hi Ho"]\nconsole.log(playlist[0])\nconsole.log(playlist[playlist.length - 1])\nconsole.log(playlist.length)`,
  change: `const queue = ["Asha", "Ravi"]\nqueue.push("Meera")\nconst first = queue.shift()\nconsole.log(first, queue)`,
  find: `const seats = ["A1", "A2", "B4", "C7"]\nconsole.log(seats.includes("B4"))\nconsole.log(seats.indexOf("C7"))\nconsole.log(seats.slice(1, 3))`,
  lab: `// A music app's queue. Add songs, play the next one.\nconst queue = ["Kesariya", "Ilahi"]\nqueue.push("Kun Faya Kun")\nconst now = queue.shift()\nconsole.log("Now playing:", now)\nconsole.log("Up next:", queue)`,
}
const car = (x: number, v: string, i: number, fill: string = C.paper) => ({ k: 'crate' as const, x, y: 150, value: v, kind: String(i), w: 150, h: 70, size: 15, fill })

const train = framesPicture(
  beats(
    { a: car(40, 'Kesariya', 0), b: car(245, 'Ilahi', 1), c: car(450, 'Tum Hi Ho', 2), ...cap('an array: carriages numbered from 0') },
    { a: { fill: C.blueSoft }, t: { k: 'tag', x: 60, y: 110, text: 'playlist[0]' }, ...cap('the first is number 0') },
    { a: { fill: C.paper }, c: { fill: C.ochreSoft }, t: { x: 470, text: 'playlist[length − 1]' }, ...cap('the last is length − 1') },
    { l: { k: 'bubble', x: 320, y: 300, text: 'length: 3' }, ...cap('', C.ink2) },
  ),
  'A playlist drawn as a train of numbered carriages',
)

const person = (x: number, n: string, fill: string = C.paper) => ({ k: 'token' as const, x, y: 190, r: 34, label: n, size: 13, fill })
const queue = framesPicture(
  beats(
    { a: person(160, 'Asha'), r: person(250, 'Ravi'), ...cap('a queue at a counter') },
    { m: person(340, 'Meera', C.sageSoft), ...cap('push adds to the back') },
    { a: { x: 60, y: 300, fill: C.ochreSoft }, ...cap('shift takes from the front…') },
    { r: { x: 160 }, m: { x: 250, fill: C.paper }, ...cap('…and everyone moves up', C.ink2) },
  ),
  'A queue: Meera joins at the back and Asha leaves from the front',
)

const seats = ['A1', 'A2', 'B4', 'C7']
const find = framesPicture(
  beats(
    { ...Object.fromEntries(seats.map((s, i) => [`s${i}`, car(30 + i * 150, s, i)])), ...cap('booked seats') },
    { s2: { fill: C.sageSoft }, ...cap('includes("B4"): is it there? true') },
    { s2: { fill: C.paper }, s3: { fill: C.blueSoft }, ...cap('indexOf("C7"): where? 3') },
    { s3: { fill: C.paper }, s1: { fill: C.ochreSoft, y: 270 }, s2: { fill: C.ochreSoft, y: 270 }, ...cap('slice(1, 3): a copy of 1 and 2, stopping before 3', C.ochre) },
  ),
  'Looking things up in an array of seats',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>last(list)</code> that returns the last item of any array.
      </>
    ),
    starter: `function last(list) {\n  \n}\n`,
    tests: [
      { expr: 'last([1, 2, 3])', expect: '3' },
      { expr: 'last(["a"])', expect: '"a"' },
    ],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Start with <code>cart = ["pen"]</code>. Add <code>"ink"</code> and <code>"paper"</code> to the end.
      </>
    ),
    starter: `const cart = ["pen"]\n`,
    tests: [{ expr: 'cart', expect: '["pen", "ink", "paper"]' }],
  },
  {
    kind: 'choose',
    prompt: 'What is ["a", "b", "c", "d"].slice(1, 3)?',
    options: ['["b", "c"]', '["b", "c", "d"]', '["a", "b", "c"]'],
    answer: 0,
    explain: 'slice starts at 1 and stops before 3.',
  },
]

export const checks = { snippets: S, practice, solutions: [`function last(l) { return l[l.length - 1] }`, `const cart = ["pen"]\ncart.push("ink", "paper")`] }

export default function Arrays() {
  return (
    <PictureLesson
      track="javascript"
      lesson="arrays"
      scenes={[
        {
          title: 'A train of values',
          say: 'An array keeps values in order, numbered from 0.',
          code: S.index,
          beats: [
            { line: 1, note: 'Three songs.' },
            { line: 2, note: 'Number 0 is the first.' },
            { line: 3, note: 'length − 1 is the last.' },
            { line: 4, note: 'length counts them.' },
          ],
          picture: train,
          inside: runIt(S.index),
          insideLabel: 'Run it',
        },
        {
          title: 'A queue',
          say: 'push adds to the end; shift takes from the front.',
          code: S.change,
          beats: [
            { line: 1, note: 'Two people waiting.' },
            { line: 2, note: 'Meera joins.' },
            { line: 3, note: 'The first one is served.' },
            { line: 4, note: 'Everyone moves up.' },
          ],
          picture: queue,
          inside: runIt(S.change),
          insideLabel: 'Run it',
        },
        {
          title: 'Look things up',
          say: 'includes, indexOf and slice answer “is it there, where, and which ones?”',
          code: S.find,
          beats: [
            { line: 1, note: 'Booked seats.' },
            { line: 2, note: 'Is B4 booked?' },
            { line: 3, note: 'Where is C7?' },
            { line: 4, note: 'A copy of a stretch.' },
          ],
          picture: find,
          inside: runIt(S.find),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'playlist[playlist.length - 1] is…', options: ['Tum Hi Ho', 'Kesariya', 'undefined'], answer: 0 },
        1: { at: 1, q: 'queue.shift() takes…', options: ['Asha, from the front', 'Meera, from the back'], answer: 0 },
        2: { at: 2, q: 'seats.slice(1, 3) gives…', options: ['["A2", "B4"]', '["A2", "B4", "C7"]'], answer: 0 },
      }}
      play={{
        title: "Run a playlist",
        prompt: "Your JavaScript runs as you type. The array is drawn as a row of numbered boxes.",
        count: 3,
        node: arraysPlay,
      }}
      examples={[
        { where: 'A shopping cart', code: 'cart.push(item)' },
        { where: 'Recent searches', code: 'recent.slice(0, 5)' },
        { where: 'Is this username taken?', code: 'names.includes(input)' },
      ]}
      lab={{ prompt: 'A music app’s queue. Add songs, then play the next one.', node: <JsLab initial={S.lab} /> }}
      remember={['list[0] is first; list[list.length - 1] is last.', 'push adds to the end; shift takes from the front.', 'includes, indexOf, slice look things up.']}
      practice={practice}
    />
  )
}
