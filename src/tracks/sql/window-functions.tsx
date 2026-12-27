import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { orderBy, table } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { RUNS, RUNS_ROWS, SALES } from './data'

const DB = RUNS + SALES
const Q = {
  rank: `SELECT runner, minutes,\n       RANK() OVER (ORDER BY minutes) AS place\nFROM results;`,
  part: `SELECT runner, city, minutes,\n       RANK() OVER (PARTITION BY city\n                    ORDER BY minutes) AS city_place\nFROM results;`,
  running: `SELECT day, item, qty * price AS bill,\n       SUM(qty * price) OVER (ORDER BY rowid) AS so_far\nFROM sales;`,
  lab: `-- A city marathon. Who is fastest in each city, and by how much?\nSELECT runner, city, minutes,\n       RANK() OVER (PARTITION BY city ORDER BY minutes) AS place\nFROM results\nORDER BY city, place;`,
}
const R = RUNS_ROWS
const all = R.map((_, i) => i)
const fast = orderBy(R, all, (r) => r[2] as number)
const place = Object.fromEntries(fast.map((i, k) => [`${i}:3`, String(k + 1)]))
const ext = R.map((r) => [...r.map(String), ''])
const t = table('r', ['runner', 'city', 'minutes', 'place'], ext, { x: 110, y: 40, w: [130, 120, 100, 90], h: 40 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const cityFill = (r: (typeof R)[number]) => (r[1] === 'Chennai' ? C.sageSoft : C.blueSoft)
const fills = Object.fromEntries(R.map((r, i) => [i, cityFill(r)]))

const rank = framesPicture(
  beats(
    { ...t.at({ cols: [0, 2] }), ...cap('marathon finishing times') },
    { ...t.view({ cols: [0, 2], rows: fast }), ...cap('OVER (ORDER BY minutes): line them up, fastest first') },
    { ...t.view({ cols: [0, 2, 3], rows: fast, set: place }), ...cap('each row gets its place, and every row stays', C.ink2) },
  ),
  'Runners lined up by time, each given a place, without losing any rows',
)

const byCity = orderBy(R, all, (r) => `${r[1]}-${String(r[2]).padStart(4, '0')}`)
const cityPlace = Object.fromEntries(byCity.map((i) => [`${i}:3`, String(byCity.filter((j) => R[j][1] === R[i][1]).indexOf(i) + 1)]))
const part = framesPicture(
  beats(
    { ...t.at({ cols: [0, 1, 2] }), ...cap('the same runners') },
    { ...t.view({ cols: [0, 1, 2], fill: fills }), ...cap('PARTITION BY city: a separate race per city') },
    { ...t.view({ cols: [0, 1, 2], rows: byCity, fill: fills }), ...cap('ordered inside each city') },
    { ...t.view({ cols: [0, 1, 2, 3], rows: byCity, fill: fills, set: cityPlace }), ...cap('places restart at 1 in each city', C.ink2) },
  ),
  'Runners ranked within their own city',
)

const bills = [120, 45, 140, 240, 50, 120, 75, 280]
let acc = 0
const so = bills.map((b) => (acc += b))
const bt = table('b', ['bill', 'so far'], bills.map((b, i) => [String(b), String(so[i])]), { x: 200, y: 30, w: [110, 110], h: 38 })
const running = framesPicture(
  beats(
    { ...bt.at({ cols: [0] }), ...cap('the day’s bills, in order') },
    ...bills.map((_, k) => ({ ...bt.view({ rows: bills.map((_, i) => i), set: Object.fromEntries(bills.map((_, i) => [`${i}:1`, i <= k ? String(so[i]) : ''])), fill: { [k]: C.ochreSoft } }), ...cap(k < bills.length - 1 ? 'each row adds its bill to the total so far' : 'a running total, like a bank passbook', k < bills.length - 1 ? C.ink3 : C.ochre) })),
  ).filter((_, i) => i === 0 || i === 1 || i === 2 || i === 3 || i === 8),
  'A running total grows row by row',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Show each runner and their place, slowest first (RANK by minutes, highest first).',
    setup: DB,
    starter: `SELECT runner, RANK() OVER (...)\nFROM results;`,
    expected: `SELECT runner, RANK() OVER (ORDER BY minutes DESC) FROM results;`,
  },
  {
    kind: 'sql',
    prompt: 'Show each runner, their city, and how many runners are in their city (COUNT(*) OVER (PARTITION BY city)).',
    setup: DB,
    starter: `SELECT runner, city, ...\nFROM results;`,
    expected: `SELECT runner, city, COUNT(*) OVER (PARTITION BY city) FROM results;`,
  },
  {
    kind: 'choose',
    prompt: 'GROUP BY city gives 2 rows. What does RANK() OVER (PARTITION BY city …) give for 6 runners?',
    options: ['2 rows', '6 rows', '1 row'],
    answer: 1,
    explain: 'Window functions add a column to every row instead of collapsing rows into groups.',
  },
]

export const checks = { setup: DB, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function WindowFunctions() {
  const run = (q: string) => <SqlLab setup={DB} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="window-functions"
      scenes={[
        {
          title: 'Places on a podium',
          say: 'A window function looks across rows but keeps every row. RANK gives places.',
          code: Q.rank,
          beats: [
            { line: 3, note: 'Six finishing times.' },
            { line: 2, note: 'Ordered by minutes.' },
            { line: 2, note: 'Each runner gets a place.' },
          ],
          picture: rank,
          inside: run(Q.rank),
          insideLabel: 'Run it',
        },
        {
          title: 'A race per city',
          say: 'PARTITION BY restarts the window for each group.',
          code: Q.part,
          beats: [
            { line: 4, note: 'Six runners.' },
            { line: 2, note: 'Split by city.' },
            { line: 3, note: 'Order within each city.' },
            { line: 1, note: 'Places restart.' },
          ],
          picture: part,
          inside: run(Q.part),
          insideLabel: 'Run it',
        },
        {
          title: 'A running total',
          say: 'SUM … OVER (ORDER BY …) adds up everything so far, row by row.',
          code: Q.running,
          beats: [
            { line: 3, note: 'The bills in order.' },
            { line: 2, note: 'First bill: 120.' },
            { line: 2, note: 'Plus 45.' },
            { line: 2, note: 'Plus 140.' },
            { line: 2, note: 'All the way down.' },
          ],
          picture: running,
          inside: run(Q.running),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'Who comes first?', options: ['Meera, 185 minutes', 'Dev, 240 minutes', 'Asha, 212 minutes'], answer: 0 },
        1: { at: 2, q: 'In Pune, who comes first?', options: ['Ravi, 198', 'Kabir, 205', 'Meera, 185'], answer: 0 },
        2: { at: 3, q: 'The so-far after the 4th bill (₹240)?', options: ['545', '240', '305'], answer: 0 },
      }}
      examples={[
        { where: 'Exam ranks per class', code: 'RANK() OVER (PARTITION BY class ORDER BY marks DESC)' },
        { where: 'A bank passbook balance', code: 'SUM(amount) OVER (ORDER BY date)' },
        { where: 'Change since last month', code: 'sales - LAG(sales) OVER (ORDER BY month)' },
      ]}
      lab={{ prompt: 'A city marathon. Who is fastest in each city, and by how much?', node: <SqlLab setup={DB} initial={Q.lab} /> }}
      remember={['fn() OVER (…) adds a column and keeps every row.', 'ORDER BY inside OVER sets the order; PARTITION BY splits it.', 'RANK for places; SUM OVER for running totals.']}
      practice={practice}
    />
  )
}
