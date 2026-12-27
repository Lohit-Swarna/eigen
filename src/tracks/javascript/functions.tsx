import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'
import { functionsPlay } from './functions.play'

const S = {
  define: `function withGst(price) {\n  return price * 1.18\n}\nconsole.log(withGst(500))\nconsole.log(withGst(1200))`,
  arrow: `const double = (n) => n * 2\nconst greet = (name = "friend") => \`Hi, \${name}\`\nconsole.log(double(21), greet(), greet("Asha"))`,
  pass: `const prices = [120, 45, 310]\nconst withTax = prices.map((p) => Math.round(p * 1.18))\nconsole.log(withTax)`,
  lab: `// Write your own function, then call it.\nfunction deliveryFee(total) {\n  return total >= 500 ? 0 : 40\n}\nconsole.log(deliveryFee(640), deliveryFee(180))`,
}
const machine = { k: 'crate' as const, x: 240, y: 130, value: 'withGst', kind: 'price in, price + 18% out', w: 170, h: 90, size: 22, fill: C.ochreSoft }

const fn = framesPicture(
  beats(
    { m: machine, ...cap('function builds a machine; nothing runs yet') },
    { a: { k: 'crate', x: 40, y: 150, value: '500', kind: 'price', w: 110, h: 54, size: 20 }, ...cap('call it with 500') },
    { a: { x: 270, y: 150 }, ...cap('inside: 500 × 1.18') },
    { a: { x: 490, value: '590', kind: 'returned', fill: C.sageSoft }, ...cap('return sends the answer back') },
    { b: { k: 'crate', x: 490, y: 260, value: '1416', kind: 'withGst(1200)', w: 110, h: 54, size: 20, fill: C.sageSoft }, ...cap('same machine, any price', C.ink2) },
  ),
  'A GST machine turning prices into prices with tax',
)

const arrow = framesPicture(
  beats(
    { d: { k: 'crate', x: 40, y: 80, value: 'n => n * 2', kind: 'double', w: 220, h: 70, size: 18, fill: C.blueSoft }, ...cap('=> is a short way to write a function') },
    { r1: { k: 'bubble', x: 150, y: 220, text: 'double(21) → 42' }, ...cap('') },
    { g: { k: 'crate', x: 340, y: 80, value: '(name = "friend") =>', kind: 'greet, with a default', w: 260, h: 70, size: 15, fill: C.ochreSoft }, ...cap('a default fills in a missing argument') },
    { r2: { k: 'bubble', x: 470, y: 220, text: 'greet() → Hi, friend' }, r3: { k: 'text', x: 470, y: 300, text: 'greet("Asha") → Hi, Asha', mono: true, size: 14 } },
  ),
  'Two short arrow functions, one with a default',
)

const stamp = framesPicture(
  beats(
    { ...Object.fromEntries([120, 45, 310].map((p, i) => [`p${i}`, { k: 'crate' as const, x: 40 + i * 100, y: 160, value: '₹' + p, w: 80, h: 54, size: 16 }])), ...cap('an array of prices') },
    { f: { k: 'crate', x: 380, y: 60, value: 'p => Math.round(p * 1.18)', kind: 'handed to map', w: 240, h: 60, size: 14, fill: C.ochreSoft }, ...cap('hand a function to map…') },
    { p0: { x: 380, value: '₹142', fill: C.sageSoft }, p1: { x: 470, value: '₹53', fill: C.sageSoft }, p2: { x: 560, value: '₹366', fill: C.sageSoft, w: 70 }, ...cap('…and it’s applied to every item', C.sage) },
  ),
  'A function is passed to map and stamps every price',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>toFahrenheit(c)</code> that returns <code>c × 9 / 5 + 32</code>.
      </>
    ),
    starter: `function toFahrenheit(c) {\n  \n}\n`,
    tests: [
      { expr: 'toFahrenheit(100)', expect: '212' },
      { expr: 'toFahrenheit(0)', expect: '32' },
    ],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Write an arrow function <code>bill(amount, tip = 10)</code> that returns the amount plus <code>tip</code> percent.
      </>
    ),
    starter: `const bill = \n`,
    tests: [
      { expr: 'bill(400)', expect: '440' },
      { expr: 'bill(400, 5)', expect: '420' },
    ],
  },
  {
    kind: 'choose',
    prompt: 'What does this log?',
    code: `function shout(t) { console.log(t.toUpperCase()) }\nconst r = shout("hi")\nconsole.log(r)`,
    lang: 'js',
    options: ['HI then HI', 'HI then undefined', 'undefined'],
    answer: 1,
    explain: 'shout logs but never returns, so the result is undefined.',
  },
]

export const checks = { snippets: S, practice, solutions: [`function toFahrenheit(c) { return c * 9 / 5 + 32 }`, `const bill = (a, tip = 10) => a + a * tip / 100`] }

export default function Functions() {
  return (
    <PictureLesson
      track="javascript"
      lesson="functions"
      scenes={[
        {
          title: 'A machine with a name',
          say: 'A function takes inputs and returns an answer. Write it once, call it often.',
          code: S.define,
          beats: [
            { line: 1, note: 'Build the machine.' },
            { line: 4, note: 'Call it with 500.' },
            { line: 2, note: 'Inside: × 1.18.' },
            { line: 2, note: 'return hands back 590.' },
            { line: 5, note: '1200 → 1416.' },
          ],
          picture: fn,
          inside: runIt(S.define),
          insideLabel: 'Run it',
        },
        {
          title: 'Arrow functions',
          say: '(x) => … is a short function. Defaults fill missing arguments.',
          code: S.arrow,
          beats: [
            { line: 1, note: 'double, in one line.' },
            { line: 3, note: '21 → 42.' },
            { line: 2, note: 'greet, with a default name.' },
            { line: 3, note: 'With and without a name.' },
          ],
          picture: arrow,
          inside: runIt(S.arrow),
          insideLabel: 'Run it',
        },
        {
          title: 'Hand a function over',
          say: 'Functions are values: you can pass one to another function, like map.',
          code: S.pass,
          beats: [
            { line: 1, note: 'Three prices.' },
            { line: 2, note: 'Give map a function.' },
            { line: 3, note: 'Applied to each.' },
          ],
          picture: stamp,
          inside: runIt(S.pass),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 3, q: 'What does withGst(1200) return?', options: ['1416', '1200', '216'], answer: 0 },
        1: { at: 2, q: 'greet() with no name gives…', options: ['Hi, friend', 'Hi, undefined'], answer: 0 },
        2: { at: 1, q: 'After map, how many prices are there?', options: ['3', '1'], answer: 0 },
      }}
      play={{
        title: "Build little machines",
        prompt: "Your JavaScript runs as you type. Functions show up as named machines.",
        count: 3,
        node: functionsPlay,
      }}
      examples={[
        { where: 'Formatting money', code: 'const rupees = (n) => `₹${n.toLocaleString("en-IN")}`' },
        { where: 'A button handler', code: 'button.onclick = () => addToCart(item)' },
        { where: 'Sorting by price', code: 'items.sort((a, b) => a.price - b.price)' },
      ]}
      lab={{ prompt: 'Write your own function, then call it.', node: <JsLab initial={S.lab} /> }}
      remember={['function name(x) { return … } builds a machine.', '(x) => … is the short form; = sets a default.', 'Functions can be passed around, like to map.']}
      practice={practice}
    />
  )
}
