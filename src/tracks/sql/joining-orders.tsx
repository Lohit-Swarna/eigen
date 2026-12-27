import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture, type Frame } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { table } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { shown } from './data'
import { CUSTOMERS_ROWS, DELIVERY, ORDERS_ROWS } from './delivery'

const Q = {
  join: `SELECT o.id, c.name, o.amount\nFROM orders AS o\nJOIN customers AS c\n  ON o.customer_id = c.id;`,
  left: `SELECT c.name, o.id\nFROM customers AS c\nLEFT JOIN orders AS o\n  ON o.customer_id = c.id\nWHERE o.id IS NULL;`,
  sum: `SELECT c.name, SUM(o.amount) AS spent\nFROM orders AS o\nJOIN customers AS c ON o.customer_id = c.id\nGROUP BY c.name\nORDER BY spent DESC;`,
  lab: `-- A food delivery app: customers, restaurants, orders.\nSELECT o.id, c.name, r.name AS restaurant, o.amount\nFROM orders o\nJOIN customers c ON o.customer_id = c.id\nJOIN restaurants r ON o.restaurant_id = r.id;`,
}
const O = ORDERS_ROWS
const CU = CUSTOMERS_ROWS
const H = 36
const ot = table('o', ['id', 'cust', 'rest', 'amount', 'day'], shown(O), { x: 30, y: 40, w: [60, 60, 0, 80, 0], h: H })
const ct = table('c', ['id', 'name', 'area'], shown(CU), { x: 430, y: 40, w: [50, 90, 0], h: H })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 392, text, size: 14, c } })
const ocols = [0, 1, 3]
const ccols = [0, 1]
const ci = (id: number) => CU.findIndex((c) => c[0] === id)
const tints = [C.sageSoft, C.blueSoft, C.ochreSoft, C.redSoft, C.paper3]
const custFill = Object.fromEntries(CU.map((_, i) => [i, tints[i]]))
const ordFill = Object.fromEntries(O.map((o, i) => [i, tints[ci(o[1] as number)]]))
// a copy of each customer's name, starting on the customer row and travelling to its order
const copies = (atOrder: boolean): Frame =>
  Object.fromEntries(
    O.map((o, i) => {
      const k = ci(o[1] as number)
      return [`n${i}`, { k: 'cell' as const, x: atOrder ? 250 : 480, y: (atOrder ? ot.rowY(i) : ct.rowY(k)), w: 90, h: H, value: String(CU[k][1]), fill: tints[k], size: 13 }]
    }),
  )

const join = framesPicture(
  beats(
    { ...ot.at({ cols: ocols }), ...ct.at({ cols: ccols }), ...cap('orders hold a customer number, not a name') },
    { ...ot.view({ cols: ocols, fill: ordFill }), ...ct.view({ cols: ccols, fill: custFill }), ...cap('ON o.customer_id = c.id: match the numbers') },
    { ...copies(false), ...cap('each order looks up its customer…') },
    { ...copies(true), head: { k: 'cell', x: 250, y: 40, w: 90, h: H, value: 'name', fill: C.paper3, head: true }, ...cap('…and the name joins the order’s row', C.ink2) },
  ),
  'Each order finds its customer by number and picks up their name',
)

const sara = ci(5)
const left = framesPicture(
  beats(
    { ...ct.at({ cols: ccols, dx: -300 }), ...ot.at({ cols: ocols, dx: 330 }), ...cap('start from customers this time') },
    { ...ct.view({ cols: ccols, dx: -300, fill: custFill }), ...ot.view({ cols: ocols, dx: 330, fill: ordFill }), ...cap('LEFT JOIN keeps every customer, matched or not') },
    { ...ct.view({ cols: ccols, dx: -300, fill: { ...custFill, [sara]: C.redSoft } }), ...ot.view({ cols: ocols, dx: 330, fill: ordFill }), nul: { k: 'cell', x: 280, y: ct.rowY(sara), w: 70, h: H, value: 'NULL', fill: C.redSoft }, ...cap('Sara has no orders: her order columns are NULL') },
    { ...ct.view({ cols: ccols, dx: -300, rows: [sara], fill: { [sara]: C.redSoft } }), ...ot.view({ cols: ocols, dx: 330, rows: [] }), nul: { y: ct.rowY(0) }, ...cap('WHERE o.id IS NULL: customers who never ordered', C.red) },
  ),
  'Every customer is kept, and the one with no orders stands out',
)

const spent = CU.map((c) => O.filter((o) => o[1] === c[0]).reduce((a, o) => a + (o[3] as number), 0))
const order = CU.map((_, i) => i).filter((i) => spent[i] > 0).sort((a, b) => spent[b] - spent[a])
const sumPic = framesPicture(
  beats(
    { ...ot.at({ cols: ocols, fill: ordFill }), ...copies(true), ...cap('orders with names joined on') },
    Object.fromEntries(CU.map((c, k) => [`t${k}`, spent[k] > 0 ? { k: 'crate' as const, x: 400, y: 50 + order.indexOf(k) * 80, value: '₹' + spent[k], kind: String(c[1]), w: 140, h: 56, size: 20, fill: tints[k] } : null])),
    { ...cap('grouped by name and added up: Asha spent the most', C.ink2) },
  ),
  'Spending per customer after joining names on',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'List each order id with the name of its restaurant.',
    setup: DELIVERY,
    starter: `SELECT o.id, r.name\nFROM orders AS o\n`,
    expected: `SELECT o.id, r.name FROM orders AS o JOIN restaurants AS r ON o.restaurant_id = r.id;`,
    hint: <>JOIN restaurants AS r ON o.restaurant_id = r.id</>,
  },
  {
    kind: 'sql',
    prompt: 'Find the names of customers who have never placed an order.',
    setup: DELIVERY,
    starter: `SELECT c.name\nFROM customers c\n`,
    expected: `SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;`,
  },
  {
    kind: 'sql',
    prompt: 'Show each customer’s name and total spent, biggest spender first.',
    setup: DELIVERY,
    starter: `SELECT c.name, SUM(o.amount)\nFROM orders o\n`,
    expected: `SELECT c.name, SUM(o.amount) FROM orders o JOIN customers c ON o.customer_id = c.id GROUP BY c.name ORDER BY SUM(o.amount) DESC;`,
    ordered: true,
  },
]

export const checks = { setup: DELIVERY, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function JoiningOrders() {
  const run = (q: string) => <SqlLab setup={DELIVERY} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="joining-orders"
      scenes={[
        {
          title: 'Look up the name',
          say: 'JOIN matches rows from two tables wherever the ON test holds.',
          code: Q.join,
          beats: [
            { line: 2, note: 'Orders keep a customer number.' },
            { line: 4, note: 'Match each number to a customer.' },
            { line: 3, note: 'Each order finds its customer…' },
            { line: 1, note: '…and the name joins its row.' },
          ],
          picture: join,
          inside: run(Q.join),
          insideLabel: 'Run it',
        },
        {
          title: 'Keep everyone',
          say: 'LEFT JOIN keeps every row on the left, with NULLs where nothing matched.',
          code: Q.left,
          beats: [
            { line: 2, note: 'Start from customers.' },
            { line: 3, note: 'Match orders where they exist.' },
            { line: 4, note: 'Sara has none: NULL.' },
            { line: 5, note: 'Keep only the unmatched.' },
          ],
          picture: left,
          inside: run(Q.left),
          insideLabel: 'Run it',
        },
        {
          title: 'Who spends most?',
          say: 'Join first, then group and sum like any table.',
          code: Q.sum,
          beats: [
            { line: 3, note: 'Names joined on.' },
            { line: 4, note: 'One pile per name, summed.' },
            { line: 5, note: 'Biggest first.' },
          ],
          picture: sumPic,
          inside: run(Q.sum),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'Order 104 has customer number 3. Whose name does it pick up?', options: ['Meera', 'Asha', 'Ravi'], answer: 0 },
        1: { at: 1, q: 'Sara never ordered. With LEFT JOIN, is she in the result?', options: ['Yes, with NULLs', 'No'], answer: 0 },
        2: { at: 0, q: 'Who spent the most in total?', options: ['Asha', 'Ravi', 'Dev'], answer: 0 },
      }}
      examples={[
        { where: 'An order page with the shop’s name', code: 'JOIN shops s ON o.shop_id = s.id' },
        { where: 'Students who skipped every class', code: 'LEFT JOIN attendance … WHERE a.id IS NULL' },
        { where: 'Revenue per seller', code: 'JOIN … GROUP BY seller' },
      ]}
      lab={{ prompt: 'A food delivery app: customers, restaurants, orders. Join all three.', node: <SqlLab setup={DELIVERY} initial={Q.lab} /> }}
      remember={['JOIN b ON a.x = b.y matches rows across tables.', 'LEFT JOIN keeps every left row; missing matches are NULL.', 'After a join, filter, group and sort as usual.']}
      practice={practice}
    />
  )
}
