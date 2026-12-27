import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { paint, table, where } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { SALES, SALES_ROWS, shown } from './data'

const Q = {
  count: `SELECT COUNT(*) AS bills\nFROM sales;`,
  sum: `SELECT SUM(qty * price) AS takings\nFROM sales;`,
  stats: `SELECT MIN(price), MAX(price), AVG(price)\nFROM sales\nWHERE counter = 'south';`,
  lab: `-- Three days at a college canteen. Ask it anything.\nSELECT COUNT(*), SUM(qty)\nFROM sales\nWHERE day = 'Tue';`,
}
const R = SALES_ROWS
const t = table('s', ['day', 'item', 'counter', 'qty', 'price'], shown(R), { x: 70, y: 30, w: [70, 110, 100, 70, 80], h: 38 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const box = (value: string, kind: string, fill: string = C.ochreSoft) => ({ k: 'crate' as const, x: 520, y: 140, value, kind, w: 110, h: 80, size: 26, fill })
const all = R.map((_, i) => i)

const count = framesPicture(
  beats(
    { ...t.at({ cols: [0, 1, 3] }), ...cap('a canteen’s bills') },
    { ...t.view({ cols: [0, 1, 3], fill: paint(all, C.blueSoft) }), ...cap('count every row') },
    { ...t.view({ cols: [0, 1, 3], dx: -40, fill: paint(all, C.blueSoft) }), n: box('8', 'COUNT(*)', C.blueSoft), ...cap('the whole table becomes one number', C.blue) },
  ),
  'Every bill is counted into one number',
)

const line = R.map((r) => (r[3] as number) * (r[4] as number))
const total = line.reduce((a, b) => a + b, 0)
const sum = framesPicture(
  beats(
    { ...t.at({ cols: [1, 3, 4] }), ...cap('qty and price on each bill') },
    { ...t.view({ cols: [1, 3, 4], heads: { 4: 'qty×price' }, set: Object.fromEntries(line.map((v, i) => [`${i}:4`, String(v)])) }), ...cap('work out each line') },
    { ...t.view({ cols: [1, 3, 4], dx: -40, heads: { 4: 'qty×price' }, set: Object.fromEntries(line.map((v, i) => [`${i}:4`, String(v)])), fill: paint(all, C.ochreSoft) }), n: box(String(total), 'SUM'), ...cap('add them all up: the day’s takings', C.ochre) },
  ),
  'Each bill’s amount is added into the total takings',
)

const south = where(R, (r) => r[2] === 'south')
const prices = south.map((i) => R[i][4] as number)
const stats = framesPicture(
  beats(
    { ...t.at({ cols: [1, 2, 4] }), ...cap('all bills') },
    { ...t.view({ cols: [1, 2, 4], rows: south, fill: paint(south, C.sageSoft) }), ...cap('WHERE first: only the south counter') },
    { ...t.view({ cols: [1, 2, 4], rows: south, dx: -40, fill: paint(south, C.sageSoft) }), mn: { k: 'crate', x: 520, y: 40, value: String(Math.min(...prices)), kind: 'MIN', w: 100, h: 60, size: 20, fill: C.sageSoft }, mx: { k: 'crate', x: 520, y: 140, value: String(Math.max(...prices)), kind: 'MAX', w: 100, h: 60, size: 20, fill: C.sageSoft }, av: { k: 'crate', x: 520, y: 240, value: (prices.reduce((a, b) => a + b, 0) / prices.length).toFixed(1), kind: 'AVG', w: 100, h: 60, size: 20, fill: C.sageSoft }, ...cap('then the smallest, biggest and average', C.sage) },
  ),
  'The cheapest, dearest and average price at the south counter',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'How many bills were from the drinks counter?',
    setup: SALES,
    starter: `SELECT COUNT(*)\nFROM sales\n`,
    expected: `SELECT COUNT(*) FROM sales WHERE counter = 'drinks';`,
  },
  {
    kind: 'sql',
    prompt: 'How many plates of anything were sold in total (the sum of qty)?',
    setup: SALES,
    starter: `SELECT\nFROM sales;`,
    expected: `SELECT SUM(qty) FROM sales;`,
  },
  {
    kind: 'sql',
    prompt: 'What was the highest price on Monday?',
    setup: SALES,
    starter: `SELECT\nFROM sales\n`,
    expected: `SELECT MAX(price) FROM sales WHERE day = 'Mon';`,
  },
  {
    kind: 'choose',
    prompt: 'What does COUNT(email) count, compared with COUNT(*)?',
    options: ['The same thing', 'Only rows where email isn’t NULL'],
    answer: 1,
    explain: 'COUNT(*) counts rows. COUNT(column) skips rows where that column is NULL.',
  },
]

export const checks = { setup: SALES, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function CountingAndTotals() {
  const run = (q: string) => <SqlLab setup={SALES} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="counting-and-totals"
      scenes={[
        {
          title: 'How many?',
          say: 'COUNT(*) turns the whole table into one number: how many rows.',
          code: Q.count,
          beats: [
            { line: 2, note: 'Eight bills.' },
            { line: 1, note: 'Count them.' },
            { line: 1, note: 'One answer: 8.' },
          ],
          picture: count,
          inside: run(Q.count),
          insideLabel: 'Run it',
        },
        {
          title: 'How much?',
          say: 'SUM adds a column up. It can add a calculation too.',
          code: Q.sum,
          beats: [
            { line: 2, note: 'Each bill: qty and price.' },
            { line: 1, note: 'qty × price, row by row.' },
            { line: 1, note: 'Added up.' },
          ],
          picture: sum,
          inside: run(Q.sum),
          insideLabel: 'Run it',
        },
        {
          title: 'Smallest, biggest, typical',
          say: 'MIN, MAX and AVG summarise a column. WHERE runs first.',
          code: Q.stats,
          beats: [
            { line: 2, note: 'All bills.' },
            { line: 3, note: 'Keep the south counter.' },
            { line: 1, note: 'Then summarise its prices.' },
          ],
          picture: stats,
          inside: run(Q.stats),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'COUNT(*) on eight bills returns…', options: ['One row: 8', 'Eight rows'], answer: 0 },
        1: { at: 1, q: `The line totals add up to…`, options: [String(total), String(total - 120), '8'], answer: 0 },
        2: { at: 1, q: 'South prices are 60, 60 and 40. The average?', options: ['53.3', '60', '160'], answer: 0 },
      }}
      examples={[
        { where: 'Your month’s spending', code: 'SELECT SUM(amount) FROM upi WHERE month = 12;' },
        { where: 'Followers on a profile', code: 'SELECT COUNT(*) FROM follows WHERE followee = 42;' },
        { where: 'A class average', code: 'SELECT AVG(marks) FROM results;' },
      ]}
      lab={{ prompt: 'Three days at a college canteen. Ask it anything.', node: <SqlLab setup={SALES} initial={Q.lab} /> }}
      remember={['COUNT(*) counts rows.', 'SUM, AVG, MIN and MAX summarise a column.', 'WHERE picks the rows first, then the summary runs.']}
      practice={practice}
    />
  )
}
