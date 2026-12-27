import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { paint, table, where } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { PRODUCTS, PRODUCTS_ROWS, shown } from './data'
import { CUSTOMERS_ROWS, DELIVERY, ORDERS_ROWS } from './delivery'

const DB = PRODUCTS + DELIVERY
const Q = {
  avg: `SELECT item, price\nFROM products\nWHERE price > (SELECT AVG(price)\n               FROM products);`,
  in: `SELECT name\nFROM customers\nWHERE id IN (SELECT customer_id\n             FROM orders\n             WHERE amount > 500);`,
  max: `SELECT item, price\nFROM products\nWHERE price = (SELECT MAX(price) FROM products);`,
  lab: `-- A shop and a delivery app. Ask a question inside a question.\nSELECT item, price\nFROM products\nWHERE price < (SELECT AVG(price) FROM products);`,
}
const P = PRODUCTS_ROWS
const avg = P.reduce((a, r) => a + (r[2] as number), 0) / P.length
const pt = table('p', ['item', 'category', 'price', 'stock'], shown(P), { x: 60, y: 40, w: [170, 0, 100, 0], h: 38 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const above = where(P, (r) => (r[2] as number) > avg)
const avgPic = framesPicture(
  beats(
    { ...pt.at({ cols: [0, 2] }), ...cap('seven products') },
    { ...pt.view({ cols: [0, 2] }), a: { k: 'crate', x: 420, y: 140, value: avg.toFixed(1), kind: 'inner query: AVG', w: 150, h: 70, size: 22, fill: C.blueSoft }, ...cap('the inner query runs first and gives one number') },
    { ...pt.view({ cols: [0, 2], fill: paint(above, C.ochreSoft) }), ...cap('then the outer query keeps prices above it') },
    { ...pt.view({ cols: [0, 2], rows: above, fill: paint(above, C.ochreSoft) }), ...cap('the pricier half of the shop', C.ochre) },
  ),
  'An average is worked out first, then products above it are kept',
)

const O = ORDERS_ROWS
const ot = table('o', ['id', 'cust', 'rest', 'amount', 'day'], shown(O), { x: 30, y: 40, w: [60, 60, 0, 80, 0], h: 36 })
const ct = table('c', ['id', 'name', 'area'], shown(CUSTOMERS_ROWS), { x: 420, y: 40, w: [50, 100, 0], h: 36 })
const big = where(O, (r) => (r[3] as number) > 500)
const ids = [...new Set(big.map((i) => O[i][1] as number))]
const who = ids.map((id) => CUSTOMERS_ROWS.findIndex((c) => c[0] === id))
const inPic = framesPicture(
  beats(
    { ...ot.at({ cols: [0, 1, 3] }), ...ct.at({ cols: [0, 1] }), ...cap('orders and customers') },
    { ...ot.view({ cols: [0, 1, 3], fill: paint(big, C.ochreSoft) }), ...cap('inner query: customers on orders over ₹500') },
    { ...ot.view({ cols: [0, 1, 3], fill: paint(big, C.ochreSoft) }), list: { k: 'crate', x: 250, y: 150, value: `(${ids.join(', ')})`, kind: 'a list of ids', w: 120, h: 60, size: 18, fill: C.ochreSoft }, ...cap('it hands back a list') },
    { ...ot.view({ cols: [0, 1, 3], fill: paint(big, C.ochreSoft) }), ...ct.view({ cols: [0, 1], fill: paint(who, C.sageSoft) }), ...cap('outer query: customers whose id is IN that list', C.sage) },
  ),
  'The customers who placed a big order, found with a list from an inner query',
)

const top = where(P, (r) => r[2] === Math.max(...P.map((x) => x[2] as number)))
const maxPic = framesPicture(
  beats(
    { ...pt.at({ cols: [0, 2] }), ...cap('seven products') },
    { ...pt.view({ cols: [0, 2] }), a: { k: 'crate', x: 420, y: 140, value: '1299', kind: 'inner query: MAX', w: 150, h: 70, size: 22, fill: C.blueSoft }, ...cap('the highest price') },
    { ...pt.view({ cols: [0, 2], rows: top, fill: paint(top, C.ochreSoft) }), ...cap('the row that has it', C.ochre) },
  ),
  'The most expensive product, found by comparing with the maximum',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'List the items whose stock is below the average stock.',
    setup: DB,
    starter: `SELECT item\nFROM products\nWHERE stock < (...);`,
    expected: `SELECT item FROM products WHERE stock < (SELECT AVG(stock) FROM products);`,
  },
  {
    kind: 'sql',
    prompt: 'Find the names of customers who ordered from restaurant 3.',
    setup: DB,
    starter: `SELECT name\nFROM customers\nWHERE id IN (...);`,
    expected: `SELECT name FROM customers WHERE id IN (SELECT customer_id FROM orders WHERE restaurant_id = 3);`,
  },
  {
    kind: 'sql',
    prompt: 'Show the item with the lowest price, and its price.',
    setup: DB,
    starter: `SELECT item, price\nFROM products\n`,
    expected: `SELECT item, price FROM products WHERE price = (SELECT MIN(price) FROM products);`,
  },
]

export const checks = { setup: DB, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function Subqueries() {
  const run = (q: string) => <SqlLab setup={DB} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="subqueries"
      scenes={[
        {
          title: 'Above average',
          say: 'A query in brackets runs first, and its answer is used by the outer query.',
          code: Q.avg,
          beats: [
            { line: 2, note: 'Seven products.' },
            { line: 3, note: 'Inner query: the average price.' },
            { line: 3, note: 'Outer query: compare each price with it.' },
            { line: 1, note: 'What’s left.' },
          ],
          picture: avgPic,
          inside: run(Q.avg),
          insideLabel: 'Run it',
        },
        {
          title: 'In a list from another table',
          say: 'A subquery can hand back a list for IN.',
          code: Q.in,
          beats: [
            { line: 2, note: 'Orders and customers.' },
            { line: 5, note: 'Orders over ₹500.' },
            { line: 4, note: 'Their customer numbers.' },
            { line: 3, note: 'Customers on that list.' },
          ],
          picture: inPic,
          inside: run(Q.in),
          insideLabel: 'Run it',
        },
        {
          title: 'The record holder',
          say: 'Compare with MAX or MIN from a subquery to find the row that holds it.',
          code: Q.max,
          beats: [
            { line: 2, note: 'Seven products.' },
            { line: 3, note: 'The highest price is 1299.' },
            { line: 1, note: 'The backpack.' },
          ],
          picture: maxPic,
          inside: run(Q.max),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: `The average is ${avg.toFixed(1)}. How many products cost more?`, options: [String(above.length), '1', '7'], answer: 0 },
        1: { at: 2, q: `Customers ${ids.join(' and ')} placed big orders. Who are they?`, options: ['Meera and Asha', 'Ravi and Dev', 'Sara'], answer: 0 },
        2: { at: 0, q: 'Which product has the highest price?', options: ['Backpack', 'Laptop sleeve', 'Lunch box'], answer: 0 },
      }}
      examples={[
        { where: 'Salaries above the company average', code: 'WHERE salary > (SELECT AVG(salary) FROM staff)' },
        { where: 'Users who bought in December', code: 'WHERE id IN (SELECT user_id FROM orders WHERE …)' },
        { where: 'The latest message', code: 'WHERE sent = (SELECT MAX(sent) FROM messages)' },
      ]}
      lab={{ prompt: 'A shop and a delivery app. Ask a question inside a question.', node: <SqlLab setup={DB} initial={Q.lab} /> }}
      remember={['(SELECT …) inside a query runs first.', 'One value: compare with = > <. A list: use IN.', 'MAX or MIN in a subquery finds the record holder.']}
      practice={practice}
    />
  )
}
