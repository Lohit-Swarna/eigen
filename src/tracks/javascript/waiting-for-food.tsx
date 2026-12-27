import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'

const S = {
  order: `console.log("1. order placed")\nsetTimeout(() => console.log("3. food arrives"), 1000)\nconsole.log("2. page still works")`,
  queues: `setTimeout(() => console.log("timer"), 0)\nPromise.resolve().then(() => console.log("promise"))\nconsole.log("now")`,
  await: `const cook = (dish, ms) => new Promise((done) => setTimeout(() => done(dish + " ready"), ms))\n\nasync function dinner() {\n  console.log("ordering")\n  const a = await cook("dosa", 300)\n  console.log(a)\n  const b = await cook("coffee", 100)\n  console.log(b)\n}\nawait dinner()`,
  lab: `// Two dishes cooked one after the other, then at the same time. Which is faster?\nconst cook = (dish, ms) => new Promise((done) => setTimeout(() => done(dish), ms))\nlet t = Date.now()\nawait cook("dosa", 300); await cook("coffee", 300)\nconsole.log("one by one:", Date.now() - t, "ms")\nt = Date.now()\nawait Promise.all([cook("dosa", 300), cook("coffee", 300)])\nconsole.log("together:", Date.now() - t, "ms")`,
}
const lane = (y: number, label: string) => ({ [`L${label}`]: { k: 'rect' as const, x: 30, y, w: 580, h: 80, fill: C.paper }, [`T${label}`]: { k: 'text' as const, x: 40, y: y + 16, text: label, size: 12, mono: true, anchor: 'start' as const, c: C.ink3 } })
const job = (id: string, x: number, y: number, v: string, fill: string) => ({ [id]: { k: 'crate' as const, x, y, value: v, w: 150, h: 44, size: 13, fill } })

const order = framesPicture(
  beats(
    { ...lane(40, 'the one thread'), ...lane(160, 'timers (the kitchen)'), ...lane(280, 'console'), ...cap('JavaScript does one thing at a time') },
    { ...job('a', 60, 65, 'log "order placed"', C.sageSoft), o1: { k: 'text', x: 60, y: 325, text: '1. order placed', mono: true, size: 14, anchor: 'start' } },
    { a: null, ...job('t', 60, 185, '⏲ 1000 ms', C.ochreSoft), ...cap('setTimeout hands the wait to the browser and moves on') },
    { ...job('b', 60, 65, 'log "page still works"', C.sageSoft), o2: { k: 'text', x: 230, y: 325, text: '2. page still works', mono: true, size: 14, anchor: 'start' }, ...cap('the page isn’t frozen while it waits') },
    { b: null, t: { x: 430, y: 65, value: 'food arrives', fill: C.ochreSoft }, o3: { k: 'text', x: 430, y: 325, text: '3. food arrives', mono: true, size: 14, anchor: 'start' }, ...cap('a second later, the callback gets its turn', C.ochre) },
  ),
  'A delivery page: the wait happens aside while the page keeps working',
)

const queues = framesPicture(
  beats(
    { ...lane(40, 'running now'), ...lane(160, 'promise queue (first in line)'), ...lane(280, 'timer queue'), ...cap('two waiting lines') },
    { ...job('t', 60, 305, 'log "timer"', C.ochreSoft), ...cap('the timer callback waits in its queue') },
    { ...job('p', 60, 185, 'log "promise"', C.blueSoft), ...cap('the promise callback waits in its queue') },
    { ...job('n', 60, 65, 'log "now"', C.sageSoft), ...cap('ordinary code runs first: "now"') },
    { n: null, p: { y: 65 }, ...cap('then the promise queue is emptied: "promise"') },
    { p: null, t: { y: 65 }, ...cap('then timers: "timer", even with a 0 ms wait', C.ink2) },
  ),
  'Now, then promises, then timers',
)

const dinner = framesPicture(
  beats(
    { ...lane(40, 'dinner()'), ...lane(160, 'kitchen'), ...cap('an async function') },
    { ...job('d', 60, 185, 'dosa · 300 ms', C.ochreSoft), pause: { k: 'tag', x: 60, y: 70, text: 'await: pause here' }, ...cap('await pauses dinner until the dosa is ready') },
    { d: { x: 230, y: 65, value: 'dosa ready', fill: C.sageSoft }, pause: null, ...cap('it carries on with the result') },
    { ...job('c', 60, 185, 'coffee · 100 ms', C.ochreSoft), pause: { k: 'tag', x: 400, y: 70, text: 'await' } },
    { c: { x: 400, y: 65, value: 'coffee ready', fill: C.sageSoft }, pause: null, ...cap('reads top to bottom, waits without blocking', C.ink2) },
  ),
  'An async dinner that waits for each dish in turn',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'In what order are the letters logged?',
    code: `setTimeout(() => console.log("A"), 0)\nPromise.resolve().then(() => console.log("B"))\nconsole.log("C")`,
    lang: 'js',
    options: ['A B C', 'C B A', 'C A B'],
    answer: 1,
    explain: 'C runs at once. Then the promise callback B, then the timer callback A.',
  },
  {
    kind: 'js',
    prompt: (
      <>
        Using <code>price</code> (it answers after a short wait), write <code>async function orderTotal(items)</code> that returns the total price.
      </>
    ),
    starter: `const price = (item) => new Promise((r) => setTimeout(() => r({ tea: 20, coffee: 35, vada: 15 }[item]), 20))\n\nasync function orderTotal(items) {\n  let total = 0\n  // await each price\n  return total\n}\n`,
    tests: [
      { expr: 'orderTotal(["tea", "coffee"])', expect: '55' },
      { expr: 'orderTotal(["vada", "vada", "tea"])', expect: '50' },
      { expr: 'orderTotal([])', expect: '0' },
    ],
    hint: <><code>for (const item of items) total += await price(item)</code></>,
  },
  {
    kind: 'lines',
    prompt: 'This logs “total: [object Promise]” instead of a number. Which line is wrong?',
    code: `async function getTotal() {\n  return 55\n}\nconst t = getTotal()\nconsole.log("total: " + t)`,
    lang: 'js',
    answer: 4,
    explain: 'An async function always returns a promise. Write const t = await getTotal().',
  },
]

export const checks = {
  snippets: { order: S.order, queues: S.queues, await: S.await },
  practice,
  solutions: [`const price = (item) => new Promise((r) => setTimeout(() => r({ tea: 20, coffee: 35, vada: 15 }[item]), 20))\nasync function orderTotal(items) { let t = 0; for (const i of items) t += await price(i); return t }`],
}

export default function WaitingForFood() {
  return (
    <PictureLesson
      track="javascript"
      lesson="waiting-for-food"
      scenes={[
        {
          title: 'Wait without freezing',
          say: 'setTimeout hands a wait to the browser; the page keeps working meanwhile.',
          code: S.order,
          beats: [
            { line: 1, note: 'One thread, two side lanes.' },
            { line: 1, note: 'Order placed.' },
            { line: 2, note: 'The wait goes to the kitchen.' },
            { line: 3, note: 'The page carries on.' },
            { line: 2, note: 'The food arrives.' },
          ],
          picture: order,
          inside: runIt(S.order),
          insideLabel: 'Run it',
        },
        {
          title: 'Two waiting lines',
          say: 'After the current code, promise callbacks run before timer callbacks.',
          code: S.queues,
          beats: [
            { line: 1, note: 'Lanes.' },
            { line: 1, note: 'A timer callback queues.' },
            { line: 2, note: 'A promise callback queues.' },
            { line: 3, note: 'Ordinary code first.' },
            { line: 2, note: 'Then promises.' },
            { line: 1, note: 'Then timers.' },
          ],
          picture: queues,
          inside: runIt(S.queues),
          insideLabel: 'Run it',
        },
        {
          title: 'async and await',
          say: 'await pauses an async function until a promise is ready, without blocking the page.',
          code: S.await,
          beats: [
            { line: 3, note: 'An async dinner.' },
            { line: 5, note: 'Wait for the dosa.' },
            { line: 6, note: 'Ready.' },
            { line: 7, note: 'Wait for the coffee.' },
            { line: 8, note: 'Ready.' },
          ],
          picture: dinner,
          inside: runIt(S.await),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 2, q: 'Does "2. page still works" log before the food arrives?', options: ['Yes', 'No, it waits a second'], answer: 0 },
        1: { at: 3, q: 'What logs second?', options: ['promise', 'timer'], answer: 0 },
      }}
      examples={[
        { where: 'Loading a feed', code: 'const posts = await fetch(url).then((r) => r.json())' },
        { where: 'A toast that hides itself', code: 'setTimeout(() => toast.remove(), 3000)' },
        { where: 'Two requests at once', code: 'await Promise.all([getUser(), getOrders()])' },
      ]}
      lab={{ prompt: 'Two dishes, one after the other and then at the same time. Which is faster?', node: <JsLab initial={S.lab} /> }}
      remember={['One thread: long waits go aside, not in the way.', 'Order: current code, then promises, then timers.', 'await pauses an async function, not the page.']}
      practice={practice}
    />
  )
}
