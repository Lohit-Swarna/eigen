import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { SqlLab } from '../../components/sql/SqlLab'
import { sqlTable, type V } from './data'

const MENU: V[][] = [
  [1, 'Filter coffee', 'drinks', 40],
  [2, 'Masala chai', 'drinks', 30],
  [3, 'Veg puff', 'snacks', 35],
  [4, 'Paneer roll', 'snacks', 90],
  [5, 'Brownie', 'dessert', 80],
]
const ORDERS: V[][] = [
  [1, '2026-12-01', 1, 3], [2, '2026-12-01', 3, 2], [3, '2026-12-02', 2, 5], [4, '2026-12-03', 4, 2],
  [5, '2026-12-05', 1, 4], [6, '2026-12-06', 5, 3], [7, '2026-12-08', 2, 6], [8, '2026-12-09', 4, 1],
  [9, '2026-12-12', 1, 5], [10, '2026-12-13', 3, 4], [11, '2026-12-15', 5, 2], [12, '2026-12-19', 2, 7],
  [13, '2026-12-20', 4, 3], [14, '2026-12-22', 1, 6], [15, '2026-12-24', 5, 5], [16, '2026-12-26', 3, 3],
]
const CAFE = sqlTable('menu', ['id INTEGER PRIMARY KEY', 'item TEXT', 'kind TEXT', 'price INTEGER'], MENU) + sqlTable('orders', ['id INTEGER PRIMARY KEY', 'day TEXT', 'menu_id INTEGER REFERENCES menu(id)', 'qty INTEGER'], ORDERS)
const Q = {
  join: `SELECT o.day, m.item, o.qty * m.price AS amount\nFROM orders o\nJOIN menu m ON o.menu_id = m.id;`,
  best: `SELECT m.kind, SUM(o.qty * m.price) AS takings\nFROM orders o\nJOIN menu m ON o.menu_id = m.id\nGROUP BY m.kind\nORDER BY takings DESC;`,
  weeks: `WITH sales AS (\n  SELECT o.day, o.qty * m.price AS amount\n  FROM orders o JOIN menu m ON o.menu_id = m.id\n)\nSELECT strftime('%W', day) AS week, SUM(amount) AS takings,\n       SUM(SUM(amount)) OVER (ORDER BY strftime('%W', day)) AS so_far\nFROM sales\nGROUP BY week;`,
  lab: `-- The whole café, December 2026. Write the owner's report.\nSELECT m.item, SUM(o.qty) AS sold, SUM(o.qty * m.price) AS takings\nFROM orders o JOIN menu m ON o.menu_id = m.id\nGROUP BY m.item\nORDER BY takings DESC;`,
}
const price = (id: number) => MENU.find((m) => m[0] === id)![3] as number
const kindOf = (id: number) => String(MENU.find((m) => m[0] === id)![2])
const byKind: Record<string, number> = {}
for (const o of ORDERS) byKind[kindOf(o[2] as number)] = (byKind[kindOf(o[2] as number)] ?? 0) + (o[3] as number) * price(o[2] as number)
const kinds = Object.keys(byKind).sort((a, b) => byKind[b] - byKind[a])
const total = Object.values(byKind).reduce((a, b) => a + b, 0)
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const tint: Record<string, string> = { drinks: C.blueSoft, snacks: C.ochreSoft, dessert: C.redSoft }
const slips = Object.fromEntries(ORDERS.map((o, i) => [`o${i}`, { k: 'token' as const, x: 50 + (i % 8) * 72, y: 70 + Math.floor(i / 8) * 70, r: 24, label: '₹' + (o[3] as number) * price(o[2] as number), size: 10, fill: C.paper }]))

const join = framesPicture(
  beats(
    { ...slips, ...cap('16 orders: just a menu number and a quantity') },
    { ...Object.fromEntries(ORDERS.map((o, i) => [`o${i}`, { fill: tint[kindOf(o[2] as number)] }])), ...cap('join the menu: each order learns its item, kind and price') },
    { ...cap('every order now has an amount: qty × price', C.ink2) },
  ),
  'A month of café orders, each joined to the menu',
)

const jars = framesPicture(
  beats(
    { ...Object.fromEntries(ORDERS.map((o, i) => [`o${i}`, { ...slips[`o${i}`], fill: tint[kindOf(o[2] as number)] }])), ...cap('orders, coloured by kind') },
    {
      ...Object.fromEntries(ORDERS.map((o, i) => { const k = kindOf(o[2] as number); const j = kinds.indexOf(k); const n = ORDERS.slice(0, i).filter((x) => kindOf(x[2] as number) === k).length; return [`o${i}`, { x: 90 + j * 190 + (n % 3) * 50, y: 230 + Math.floor(n / 3) * 45, r: 20 }] })),
      ...cap('GROUP BY kind: three piles'),
    },
    { ...Object.fromEntries(kinds.map((k, j) => [`t${j}`, { k: 'crate' as const, x: 60 + j * 190, y: 90, value: '₹' + byKind[k], kind: k, w: 160, h: 70, size: 22, fill: tint[k] }])), ...cap(`${kinds[0]} earn the most of the ₹${total} month`, C.ink2) },
  ),
  'Takings per kind of item',
)

const weekly = framesPicture(
  beats(
    { ax: { k: 'rect', x: 60, y: 60, w: 520, h: 260 }, ...cap('a running total through December') },
    ...[0, 1, 2, 3].map((w) => ({ [`w${w}`]: { k: 'rect' as const, x: 90 + w * 125, y: 320 - (w + 1) * 60, w: 90, h: (w + 1) * 60, fill: C.ochreSoft }, ...cap(w < 3 ? `week ${w + 1}: the bar grows by that week’s takings` : 'SUM(SUM(…)) OVER: a total of totals', w < 3 ? C.ink3 : C.ochre) })),
  ),
  'Weekly takings stacking into a running total',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Which single item earned the most money in December? Show the item and its takings.',
    setup: CAFE,
    starter: `SELECT m.item, SUM(o.qty * m.price)\nFROM orders o JOIN menu m ON o.menu_id = m.id\n`,
    expected: `SELECT m.item, SUM(o.qty * m.price) FROM orders o JOIN menu m ON o.menu_id = m.id GROUP BY m.item ORDER BY SUM(o.qty * m.price) DESC LIMIT 1;`,
  },
  {
    kind: 'sql',
    prompt: 'Show the takings for orders in the second half of December (from 2026-12-16).',
    setup: CAFE,
    starter: `SELECT SUM(o.qty * m.price)\nFROM orders o JOIN menu m ON o.menu_id = m.id\nWHERE ...;`,
    expected: `SELECT SUM(o.qty * m.price) FROM orders o JOIN menu m ON o.menu_id = m.id WHERE o.day >= '2026-12-16';`,
  },
  {
    kind: 'sql',
    prompt: 'Show each kind of item and how many units of it were sold.',
    setup: CAFE,
    starter: `SELECT m.kind, ...\nFROM orders o JOIN menu m ON o.menu_id = m.id\n`,
    expected: `SELECT m.kind, SUM(o.qty) FROM orders o JOIN menu m ON o.menu_id = m.id GROUP BY m.kind;`,
  },
]

export const checks = { setup: CAFE, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function ProjectCafe() {
  const run = (q: string) => <SqlLab setup={CAFE} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="project-cafe"
      scenes={[
        {
          title: 'Join the receipts to the menu',
          say: 'The orders table only stores menu numbers. A join brings the prices in.',
          code: Q.join,
          beats: [
            { line: 2, note: 'Sixteen orders.' },
            { line: 3, note: 'Each finds its menu row.' },
            { line: 1, note: 'Amount = qty × price.' },
          ],
          picture: join,
          inside: run(Q.join),
          insideLabel: 'Run it',
        },
        {
          title: 'What earns the most?',
          say: 'Join, group, sum, sort: the owner’s first question.',
          code: Q.best,
          beats: [
            { line: 3, note: 'Joined orders.' },
            { line: 4, note: 'Pile by kind.' },
            { line: 5, note: 'Total and sort.' },
          ],
          picture: jars,
          inside: run(Q.best),
          insideLabel: 'Run it',
        },
        {
          title: 'The month so far',
          say: 'A named step, a group per week, and a running total on top.',
          code: Q.weeks,
          beats: [
            { line: 1, note: 'Step 1: amounts.' },
            { line: 5, note: 'Week 1.' },
            { line: 5, note: 'Week 2.' },
            { line: 5, note: 'Week 3.' },
            { line: 6, note: 'And the running total.' },
          ],
          picture: weekly,
          inside: run(Q.weeks),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{ 1: { at: 1, q: 'Which kind of item earns the most?', options: [kinds[0], kinds[1], kinds[2]], answer: 0 } }}
      examples={[
        { where: 'A shop’s month-end report', code: 'JOIN … GROUP BY category ORDER BY takings DESC' },
        { where: 'A sales dashboard', code: 'SUM(amount) OVER (ORDER BY week)' },
        { where: 'Dead stock', code: 'LEFT JOIN … WHERE o.id IS NULL' },
      ]}
      lab={{ prompt: 'The whole café, December 2026. Write the owner’s report: best seller, best week, slowest item.', node: <SqlLab setup={CAFE} initial={Q.lab} /> }}
      remember={['Real questions chain the basics: join, filter, group, sort.', 'Name steps with WITH to keep them readable.', 'You can now answer a business’s questions with data.']}
      practice={practice}
    />
  )
}
