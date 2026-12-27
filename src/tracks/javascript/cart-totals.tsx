import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { Belt, C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'

const CART = `const cart = [\n  { name: "Notebook", price: 60, qty: 3, inStock: true },\n  { name: "Backpack", price: 1299, qty: 1, inStock: false },\n  { name: "Gel pen", price: 15, qty: 10, inStock: true },\n  { name: "Bottle", price: 349, qty: 1, inStock: true },\n]\n`
const S = {
  filter: CART + `const ready = cart.filter((item) => item.inStock)\nconsole.log(ready.map((i) => i.name))`,
  map: CART + `const lines = cart.map((item) => item.price * item.qty)\nconsole.log(lines)`,
  reduce: CART + `const total = cart\n  .filter((item) => item.inStock)\n  .map((item) => item.price * item.qty)\n  .reduce((sum, line) => sum + line, 0)\nconsole.log(total)`,
  lab: CART + `// The cart page. Add a coupon: 10% off if the total is over ₹500.\nconst total = cart\n  .filter((i) => i.inStock)\n  .reduce((sum, i) => sum + i.price * i.qty, 0)\nconsole.log("Total:", total)`,
}
const items = [
  ['Notebook', 60, 3, true],
  ['Backpack', 1299, 1, false],
  ['Gel pen', 15, 10, true],
  ['Bottle', 349, 1, true],
] as const
const box = (i: number, x: number, y = 150) => ({ [`c${i}`]: { k: 'crate' as const, x, y, value: items[i][0], kind: `₹${items[i][1]} × ${items[i][2]}`, w: 120, h: 60, size: 14, fill: items[i][3] ? C.paper : C.redSoft } })
const start = { ...box(0, 20), ...box(1, 165), ...box(2, 310), ...box(3, 455) }

const sieve = framesPicture(
  beats(
    { ...start, ...cap('four items in the cart; the backpack is out of stock') },
    { c1: { y: 40 }, ...cap('filter keeps the items whose test returns true') },
    { c1: null, c0: { y: 260, fill: C.sageSoft }, c2: { y: 260, fill: C.sageSoft }, c3: { y: 260, fill: C.sageSoft }, ...cap('three come through; the cart itself is untouched', C.sage) },
  ),
  'Out-of-stock items are sieved out of a cart',
  <line x1={10} y1={240} x2={630} y2={240} stroke={C.ink} strokeDasharray="10 8" />,
)

const stamp = framesPicture(
  beats(
    { ...start, ...cap('every item') },
    { c0: { value: '₹180', kind: 'Notebook', fill: C.ochreSoft }, c1: { value: '₹1299', kind: 'Backpack', fill: C.ochreSoft }, c2: { value: '₹150', kind: 'Gel pen', fill: C.ochreSoft }, c3: { value: '₹349', kind: 'Bottle', fill: C.ochreSoft }, ...cap('map turns each item into price × qty: same count, new values', C.ochre) },
  ),
  'Each cart item becomes its line total',
  <Belt x={10} y={215} w={620} />,
)

const till = (v: string) => ({ till: { k: 'crate' as const, x: 260, y: 270, value: v, kind: 'sum', w: 120, h: 70, size: 22, fill: C.ochreSoft } })
const total = framesPicture(
  beats(
    { ...start, ...cap('filter, then map, then reduce') },
    { c1: null, ...cap('filter: drop the backpack') },
    { c0: { value: '₹180' }, c2: { value: '₹150' }, c3: { value: '₹349' }, ...till('0'), ...cap('map: line totals; reduce starts at 0') },
    { c0: { x: 280, y: 280 }, ...till('180') },
    { c0: null, c2: { x: 280, y: 280 }, ...till('330') },
    { c2: null, c3: { x: 280, y: 280 }, ...till('679') },
    { c3: null, ...cap('reduce folds the list into one number: ₹679', C.ink2) },
  ),
  'A cart filtered, priced and summed into one total',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>cartTotal(cart)</code> that returns the total of <code>price × qty</code> for items that are in stock.
      </>
    ),
    starter: `function cartTotal(cart) {\n  // filter, map, reduce\n  return 0\n}\n`,
    tests: [
      { expr: 'cartTotal([{price: 60, qty: 3, inStock: true}, {price: 899, qty: 1, inStock: false}])', expect: '180' },
      { expr: 'cartTotal([])', expect: '0' },
    ],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>names(cart)</code> that returns the names of the in-stock items, in capitals.
      </>
    ),
    starter: `function names(cart) {\n  return []\n}\n`,
    tests: [{ expr: 'names([{name: "Pen", inStock: true}, {name: "Bag", inStock: false}, {name: "Ink", inStock: true}])', expect: '["PEN", "INK"]' }],
  },
  {
    kind: 'choose',
    prompt: 'cart has 4 items. How many does cart.map(…) return?',
    options: ['Fewer, if some are skipped', 'Exactly 4', 'One number'],
    answer: 1,
    explain: 'map always gives one result per item. filter drops items; reduce folds them into one value.',
  },
]

export const checks = {
  snippets: S,
  practice,
  solutions: [`const cartTotal = (c) => c.filter((i) => i.inStock).map((i) => i.price * i.qty).reduce((a, b) => a + b, 0)`, `const names = (c) => c.filter((i) => i.inStock).map((i) => i.name.toUpperCase())`],
}

export default function CartTotals() {
  return (
    <PictureLesson
      track="javascript"
      lesson="cart-totals"
      scenes={[
        {
          title: 'Keep some: filter',
          say: 'filter builds a new array of the items that pass a test.',
          code: S.filter,
          beats: [
            { line: 1, note: 'Four items in the cart.' },
            { line: 7, note: 'Is it in stock?' },
            { line: 8, note: 'Three pass.' },
          ],
          picture: sieve,
          inside: runIt(S.filter),
          insideLabel: 'Run it',
        },
        {
          title: 'Change each: map',
          say: 'map builds a new array with one result per item.',
          code: S.map,
          beats: [
            { line: 1, note: 'Four items.' },
            { line: 7, note: 'Each becomes price × qty.' },
          ],
          picture: stamp,
          inside: runIt(S.map),
          insideLabel: 'Run it',
        },
        {
          title: 'Fold into one: reduce',
          say: 'reduce carries a running value through the list and returns it at the end.',
          code: S.reduce,
          beats: [
            { line: 7, note: 'A pipeline of three steps.' },
            { line: 8, note: 'filter: in stock only.' },
            { line: 9, note: 'map: line totals.' },
            { line: 10, note: '0 + 180.' },
            { line: 10, note: '+ 150.' },
            { line: 10, note: '+ 349.' },
            { line: 11, note: '₹679.' },
          ],
          picture: total,
          inside: runIt(S.reduce),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 0, q: 'Which item does filter drop?', options: ['Backpack', 'Gel pen', 'None'], answer: 0 },
        1: { at: 0, q: 'The gel pens: ₹15 × 10 becomes…', options: ['150', '25', '1510'], answer: 0 },
        2: { at: 5, q: 'What’s the final total?', options: ['₹679', '₹1978', '₹529'], answer: 0 },
      }}
      examples={[
        { where: 'Search results', code: 'products.filter((p) => p.name.includes(q))' },
        { where: 'A list of names on screen', code: 'users.map((u) => u.name)' },
        { where: 'Average rating', code: 'ratings.reduce((a, b) => a + b, 0) / ratings.length' },
      ]}
      lab={{ prompt: 'The cart page. Add a coupon: 10% off when the total is over ₹500.', node: <JsLab initial={S.lab} /> }}
      remember={['filter keeps; map changes; reduce folds into one.', 'None of them change the original array.', 'Chain them: list.filter(…).map(…).reduce(…).']}
      practice={practice}
    />
  )
}
