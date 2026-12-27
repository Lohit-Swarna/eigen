import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { paint, table, where } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { PRODUCTS, PRODUCTS_ROWS, shown } from './data'

const Q = {
  gst: `SELECT item, price,\n       ROUND(price * 1.18) AS with_gst\nFROM products;`,
  value: `SELECT item, price * stock AS shelf_value\nFROM products\nORDER BY shelf_value DESC;`,
  case: `SELECT item,\n       CASE WHEN stock = 0 THEN 'sold out'\n            WHEN stock < 20 THEN 'few left'\n            ELSE 'in stock' END AS label\nFROM products;`,
  lab: `-- A stationery shop. Add a column of your own: a 10% sale price?\nSELECT item, price, stock\nFROM products;`,
}
const R = PRODUCTS_ROWS
const ext = R.map((r) => [...r, Math.round((r[2] as number) * 1.18), (r[2] as number) * (r[3] as number), r[3] === 0 ? 'sold out' : (r[3] as number) < 20 ? 'few left' : 'in stock'])
const t = table('p', ['item', 'category', 'price', 'stock', 'with_gst', 'value', 'label'], shown(ext), { x: 80, y: 40, w: [160, 0, 90, 90, 110, 110, 120], h: 38 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })

const gst = framesPicture(
  beats(
    { ...t.at({ cols: [0, 2] }), ...cap('the price list') },
    { ...t.view({ cols: [0, 2, 4], fill: {} }), ...cap('a new column, worked out row by row: price × 1.18') },
    { ...t.view({ cols: [0, 2, 4], fill: paint([2], C.ochreSoft) }), ...cap('₹1299 becomes ₹1533 with GST', C.ochre) },
  ),
  'A GST column is worked out for every product',
)

const order = [...R.keys()].sort((a, b) => (ext[b][5] as number) - (ext[a][5] as number))
const value = framesPicture(
  beats(
    { ...t.at({ cols: [0, 2, 3] }), ...cap('price and stock') },
    { ...t.view({ cols: [0, 2, 3, 5] }), ...cap('price × stock: what each shelf is worth') },
    { ...t.view({ cols: [0, 5], rows: order, fill: paint([order[0]], C.sageSoft) }), ...cap('sorted by the new column', C.sage) },
  ),
  'The value of stock on each shelf, biggest first',
)

const out = where(R, (r) => r[3] === 0)
const few = where(R, (r) => (r[3] as number) > 0 && (r[3] as number) < 20)
const labels = framesPicture(
  beats(
    { ...t.at({ cols: [0, 3] }), ...cap('stock on hand') },
    { ...t.view({ cols: [0, 3, 6], rows: [...R.keys()], fill: paint(out, C.redSoft) }), ...cap('stock = 0 → sold out') },
    { ...t.view({ cols: [0, 3, 6], fill: { ...paint(out, C.redSoft), ...paint(few, C.ochreSoft) } }), ...cap('under 20 → few left') },
    { ...t.view({ cols: [0, 3, 6], fill: { ...paint(out, C.redSoft), ...paint(few, C.ochreSoft), ...paint(where(R, (r) => (r[3] as number) >= 20), C.sageSoft) } }), ...cap('everything else → in stock') },
  ),
  'Each product gets a stock label from a CASE rule',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Show each item with a sale price that is 10% off, named sale_price.',
    setup: PRODUCTS,
    starter: `SELECT item, ...\nFROM products;`,
    expected: `SELECT item, price * 0.9 AS sale_price FROM products;`,
  },
  {
    kind: 'sql',
    prompt: 'Show each item and "cheap" if it costs under ₹200, otherwise "premium".',
    setup: PRODUCTS,
    starter: `SELECT item,\n       CASE ... END\nFROM products;`,
    expected: `SELECT item, CASE WHEN price < 200 THEN 'cheap' ELSE 'premium' END FROM products;`,
  },
  {
    kind: 'choose',
    prompt: 'Does AS with_gst change the products table?',
    options: ['Yes, it adds a column', 'No, it only names a column in the answer'],
    answer: 1,
    explain: 'SELECT never changes the table. Calculated columns exist only in the result.',
  },
]

export const checks = { setup: PRODUCTS, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function CalculatedColumns() {
  const run = (q: string) => <SqlLab setup={PRODUCTS} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="calculated-columns"
      scenes={[
        {
          title: 'Price with tax',
          say: 'A column can be a calculation. AS names it.',
          code: Q.gst,
          beats: [
            { line: 3, note: 'Seven products.' },
            { line: 2, note: 'Work out price × 1.18 on every row.' },
            { line: 2, note: 'ROUND drops the paise.' },
          ],
          picture: gst,
          inside: run(Q.gst),
          insideLabel: 'Run it',
        },
        {
          title: 'Combine two columns',
          say: 'Use several columns in one calculation, then sort by it.',
          code: Q.value,
          beats: [
            { line: 2, note: 'Price and stock.' },
            { line: 1, note: 'Multiply them.' },
            { line: 3, note: 'Sort by the new column.' },
          ],
          picture: value,
          inside: run(Q.value),
          insideLabel: 'Run it',
        },
        {
          title: 'Labels from rules',
          say: 'CASE picks a value by testing rules in order, like if and elif.',
          code: Q.case,
          beats: [
            { line: 5, note: 'Stock for each item.' },
            { line: 2, note: 'None left: sold out.' },
            { line: 3, note: 'Under 20: few left.' },
            { line: 4, note: 'The rest: in stock.' },
          ],
          picture: labels,
          inside: run(Q.case),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'The ₹1299 backpack with 18% GST, rounded?', options: ['₹1533', '₹1317', '₹1299'], answer: 0 },
        1: { at: 1, q: 'Which shelf is worth the most?', options: ['Laptop sleeve (899 × 12)', 'Gel pen (15 × 200)', 'Backpack (1299 × 8)'], answer: 0 },
        2: { at: 0, q: 'The lunch box has stock 0. Its label?', options: ['sold out', 'few left', 'in stock'], answer: 0 },
      }}
      examples={[
        { where: 'A bill’s line totals', code: 'qty * price AS line_total' },
        { where: 'Age from birth year', code: '2026 - born AS age' },
        { where: 'Delivery badge', code: "CASE WHEN total > 499 THEN 'free delivery' END" },
      ]}
      lab={{ prompt: 'A stationery shop. Add a column of your own, such as a 10% sale price.', node: <SqlLab setup={PRODUCTS} initial={Q.lab} /> }}
      remember={['Columns can be sums: price * 1.18 AS with_gst.', 'ROUND(x) or ROUND(x, 2) tidies numbers.', 'CASE WHEN … THEN … ELSE … END picks by rules.']}
      practice={practice}
    />
  )
}
