import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture, type Frame } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { orderBy, paint, table, where } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { SALES, SALES_ROWS, shown } from './data'

const Q = {
  group: `SELECT counter, SUM(qty * price) AS takings\nFROM sales\nGROUP BY counter;`,
  count: `SELECT day, COUNT(*) AS bills\nFROM sales\nGROUP BY day\nORDER BY bills DESC;`,
  having: `SELECT item, SUM(qty) AS sold\nFROM sales\nGROUP BY item\nHAVING SUM(qty) >= 5;`,
  lab: `-- Which counter earns the most each day?\nSELECT day, counter, SUM(qty * price) AS takings\nFROM sales\nGROUP BY day, counter\nORDER BY day, takings DESC;`,
}
const R = SALES_ROWS
const t = table('g', ['day', 'item', 'counter', 'qty', 'price'], shown(R), { x: 40, y: 30, w: [60, 100, 90, 60, 70], h: 36 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 388, text, size: 14, c } })
const fills: Record<string, string> = { south: C.sageSoft, drinks: C.blueSoft, north: C.ochreSoft, Mon: C.sageSoft, Tue: C.blueSoft, Wed: C.ochreSoft }
const tint = (col: number) => Object.fromEntries(R.map((r, i) => [i, fills[String(r[col])] ?? C.paper]))
const summary = (rows: [string, string][], fill: string[]): Frame =>
  Object.fromEntries(rows.map(([k, v], i) => [`sum${i}`, { k: 'crate' as const, x: 470, y: 50 + i * 100, value: v, kind: k, w: 130, h: 70, size: 22, fill: fill[i] }]))

const byCounter = orderBy(R, R.map((_, i) => i), (r) => String(r[2]))
const takings = (c: string) => R.filter((r) => r[2] === c).reduce((a, r) => a + (r[3] as number) * (r[4] as number), 0)
const counters = ['drinks', 'north', 'south']
const groupPic = framesPicture(
  beats(
    { ...t.at({ cols: [1, 2, 3, 4] }), ...cap('eight bills, mixed up') },
    { ...t.view({ cols: [1, 2, 3, 4], fill: tint(2) }), ...cap('colour each bill by its counter') },
    { ...t.view({ cols: [1, 2, 3, 4], rows: byCounter, fill: tint(2) }), ...cap('GROUP BY gathers each counter’s bills together') },
    { ...t.view({ cols: [1, 2, 3, 4], rows: byCounter, fill: tint(2) }), ...summary(counters.map((c) => [c, '₹' + takings(c)]), counters.map((c) => fills[c])), ...cap('then one total per group', C.ink2) },
  ),
  'Bills gather into one pile per counter, and each pile is totalled',
)

const days = ['Mon', 'Tue', 'Wed']
const byDay = orderBy(R, R.map((_, i) => i), (r) => String(r[0]))
const countPic = framesPicture(
  beats(
    { ...t.at({ cols: [0, 1] }), ...cap('bills by day') },
    { ...t.view({ cols: [0, 1], rows: byDay, fill: tint(0) }), ...cap('group by day') },
    { ...t.view({ cols: [0, 1], rows: byDay, fill: tint(0) }), ...summary(days.map((d) => [d, String(R.filter((r) => r[0] === d).length) + ' bills']), days.map((d) => fills[d])), ...cap('COUNT(*) inside each group') },
  ),
  'Bills counted per day',
)

const items = ['biryani', 'coffee', 'dosa', 'idli', 'tea']
const sold = (it: string) => R.filter((r) => r[1] === it).reduce((a, r) => a + (r[3] as number), 0)
const byItem = orderBy(R, R.map((_, i) => i), (r) => String(r[1]))
const hits = items.filter((it) => sold(it) >= 5)
const havingPic = framesPicture(
  beats(
    { ...t.at({ cols: [1, 3], rows: byItem }), ...cap('grouped by item') },
    { ...t.view({ cols: [1, 3], rows: byItem }), ...Object.fromEntries(items.map((it, i) => [`h${i}`, { k: 'crate' as const, x: 300, y: 30 + i * 70, value: String(sold(it)), kind: it, w: 110, h: 50, size: 18, fill: C.paper }])), ...cap('a total per group') },
    {
      ...t.view({ cols: [1, 3], rows: byItem, fill: paint(where(R, (r) => hits.includes(String(r[1]))), C.sageSoft) }),
      ...Object.fromEntries(items.map((it, i) => [`h${i}`, sold(it) >= 5 ? { fill: C.sageSoft, x: 460 } : null])),
      ...cap('HAVING keeps the groups that sold 5 or more', C.sage),
    },
  ),
  'Item totals, keeping only the best sellers',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'For each day, show the day and how many plates were sold (sum of qty).',
    setup: SALES,
    starter: `SELECT day, ...\nFROM sales\n`,
    expected: `SELECT day, SUM(qty) FROM sales GROUP BY day;`,
  },
  {
    kind: 'sql',
    prompt: 'For each counter, show the counter and its number of bills.',
    setup: SALES,
    starter: `SELECT counter, ...\nFROM sales\n`,
    expected: `SELECT counter, COUNT(*) FROM sales GROUP BY counter;`,
  },
  {
    kind: 'sql',
    prompt: 'Show the counters that took more than ₹300 in total, with their takings.',
    setup: SALES,
    starter: `SELECT counter, SUM(qty * price)\nFROM sales\n`,
    expected: `SELECT counter, SUM(qty * price) FROM sales GROUP BY counter HAVING SUM(qty * price) > 300;`,
    hint: <>Filter groups with HAVING, after GROUP BY.</>,
  },
  {
    kind: 'choose',
    prompt: 'WHERE or HAVING: which one can test SUM(qty)?',
    options: ['WHERE', 'HAVING'],
    answer: 1,
    explain: 'WHERE filters single rows before grouping. HAVING filters whole groups after their totals exist.',
  },
]

export const checks = { setup: SALES, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function Grouping() {
  const run = (q: string) => <SqlLab setup={SALES} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="grouping"
      scenes={[
        {
          title: 'Piles per counter',
          say: 'GROUP BY gathers rows that share a value, then a summary runs on each pile.',
          code: Q.group,
          beats: [
            { line: 2, note: 'Eight bills.' },
            { line: 3, note: 'Which counter is each from?' },
            { line: 3, note: 'Gather them into piles.' },
            { line: 1, note: 'Total each pile.' },
          ],
          picture: groupPic,
          inside: run(Q.group),
          insideLabel: 'Run it',
        },
        {
          title: 'Busiest day',
          say: 'COUNT(*) per group counts the rows in each pile.',
          code: Q.count,
          beats: [
            { line: 2, note: 'Bills and their days.' },
            { line: 3, note: 'One pile per day.' },
            { line: 1, note: 'Count each pile.' },
          ],
          picture: countPic,
          inside: run(Q.count),
          insideLabel: 'Run it',
        },
        {
          title: 'Only the big piles',
          say: 'HAVING filters groups by their totals, the way WHERE filters rows.',
          code: Q.having,
          beats: [
            { line: 3, note: 'Pile by item.' },
            { line: 1, note: 'Plates sold per item.' },
            { line: 4, note: 'Keep the piles with 5 or more.' },
          ],
          picture: havingPic,
          inside: run(Q.having),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 2, q: 'Which counter takes the most?', options: ['north', 'south', 'drinks'], answer: 1 },
        1: { at: 1, q: 'Which day had the most bills?', options: ['Mon and Tue, 3 each', 'Wed', 'All the same'], answer: 0 },
        2: { at: 1, q: 'Which items sold 5 or more plates?', options: ['dosa and tea', 'only tea', 'biryani and idli'], answer: 0 },
      }}
      examples={[
        { where: 'Spending per category', code: 'GROUP BY category' },
        { where: 'Orders per city', code: 'SELECT city, COUNT(*) FROM orders GROUP BY city;' },
        { where: 'Customers who ordered 3+ times', code: 'GROUP BY customer_id HAVING COUNT(*) >= 3' },
      ]}
      lab={{ prompt: 'Which counter earns the most each day? Group by two columns.', node: <SqlLab setup={SALES} initial={Q.lab} /> }}
      remember={['GROUP BY col makes one pile per value.', 'Summaries (COUNT, SUM…) then run per pile.', 'HAVING filters piles; WHERE filters rows.']}
      practice={practice}
    />
  )
}
