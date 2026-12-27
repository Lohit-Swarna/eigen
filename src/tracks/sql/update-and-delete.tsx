import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { paint, table, where } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { PRODUCTS, PRODUCTS_ROWS, shown } from './data'

const Q = {
  update: `UPDATE products\nSET price = price + 20\nWHERE category = 'stationery';\nSELECT item, price FROM products;`,
  delete: `DELETE FROM products\nWHERE stock = 0;\nSELECT item, stock FROM products;`,
  oops: `UPDATE products\nSET price = 0;\nSELECT item, price FROM products;`,
  lab: `-- Run the shop. Change prices, clear what's sold out. (It resets each run.)\nUPDATE products SET stock = stock - 1 WHERE item = 'Backpack';\nSELECT item, stock FROM products;`,
}
const P = PRODUCTS_ROWS
const t = table('p', ['item', 'category', 'price', 'stock'], shown(P), { x: 90, y: 40, w: [170, 130, 90, 90], h: 38 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const stat = where(P, (r) => r[1] === 'stationery')
const raised = Object.fromEntries(stat.map((i) => [`${i}:2`, String((P[i][2] as number) + 20)]))

const update = framesPicture(
  beats(
    { ...t.at({ cols: [0, 1, 2] }), ...cap('the shelf') },
    { ...t.view({ cols: [0, 1, 2], fill: paint(stat, C.ochreSoft) }), ...cap('WHERE picks the stationery') },
    { ...t.view({ cols: [0, 1, 2], fill: paint(stat, C.ochreSoft), set: raised }), ...cap('SET changes their price, in the table itself', C.ochre) },
  ),
  'Stationery prices go up by 20 rupees',
)

const gone = where(P, (r) => r[3] === 0)
const del = framesPicture(
  beats(
    { ...t.at({ cols: [0, 3] }), ...cap('the shelf') },
    { ...t.view({ cols: [0, 3], fill: paint(gone, C.redSoft) }), ...cap('WHERE stock = 0') },
    { ...t.view({ cols: [0, 3], rows: P.map((_, i) => i).filter((i) => !gone.includes(i)) }), ...cap('DELETE removes those rows for good', C.red) },
  ),
  'The sold-out product is removed',
)

const all = P.map((_, i) => i)
const oops = framesPicture(
  beats(
    { ...t.at({ cols: [0, 2] }), ...cap('the shelf') },
    { ...t.view({ cols: [0, 2], fill: paint(all, C.redSoft) }), ...cap('no WHERE: every row is picked') },
    { ...t.view({ cols: [0, 2], fill: paint(all, C.redSoft), set: Object.fromEntries(all.map((i) => [`${i}:2`, '0'])) }), ...cap('everything is now free. Always write the WHERE first.', C.red) },
  ),
  'An update without WHERE changes every row',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Restock the lunch box to 15, then show the item and stock of every product.',
    setup: PRODUCTS,
    starter: `UPDATE products\nSET ...\nWHERE ...;\nSELECT item, stock FROM products;`,
    expected: `UPDATE products SET stock = 15 WHERE item = 'Lunch box'; SELECT item, stock FROM products;`,
  },
  {
    kind: 'sql',
    prompt: 'Remove every product in the bags category, then show what’s left (item only).',
    setup: PRODUCTS,
    starter: `DELETE FROM products\n...;\nSELECT item FROM products;`,
    expected: `DELETE FROM products WHERE category = 'bags'; SELECT item FROM products;`,
  },
  {
    kind: 'choose',
    prompt: 'What does DELETE FROM products; do with no WHERE?',
    options: ['Nothing, it needs a WHERE', 'Deletes every row', 'Deletes the table itself'],
    answer: 1,
    explain: 'Every row goes, though the empty table stays. DROP TABLE would remove the table.',
  },
]

export const checks = { setup: PRODUCTS, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function UpdateAndDelete() {
  const run = (q: string) => <SqlLab setup={PRODUCTS} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="update-and-delete"
      scenes={[
        {
          title: 'Change prices',
          say: 'UPDATE … SET changes values in the rows WHERE picks.',
          code: Q.update,
          beats: [
            { line: 1, note: 'The shelf.' },
            { line: 3, note: 'Pick the stationery.' },
            { line: 2, note: 'Add ₹20 to each.' },
          ],
          picture: update,
          inside: run(Q.update),
          insideLabel: 'Run it',
        },
        {
          title: 'Clear the sold-out',
          say: 'DELETE FROM removes the rows WHERE picks.',
          code: Q.delete,
          beats: [
            { line: 1, note: 'The shelf.' },
            { line: 2, note: 'Stock is 0.' },
            { line: 3, note: 'Gone.' },
          ],
          picture: del,
          inside: run(Q.delete),
          insideLabel: 'Run it',
        },
        {
          title: 'The missing WHERE',
          say: 'Without WHERE, UPDATE and DELETE touch every row.',
          code: Q.oops,
          beats: [
            { line: 1, note: 'The shelf.' },
            { line: 2, note: 'No WHERE…' },
            { line: 3, note: '…so every price is 0.' },
          ],
          picture: oops,
          inside: run(Q.oops),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'The ₹60 notebook is stationery. Its new price?', options: ['₹80', '₹60', '₹20'], answer: 0 },
        1: { at: 1, q: 'Which product is deleted?', options: ['Lunch box', 'Backpack', 'Nothing'], answer: 0 },
        2: { at: 0, q: 'UPDATE products SET price = 0 with no WHERE changes…', options: ['Every row', 'Nothing', 'The first row'], answer: 0 },
      }}
      examples={[
        { where: 'Marking an email read', code: 'UPDATE emails SET read = 1 WHERE id = 981;' },
        { where: 'Changing your address', code: "UPDATE users SET city = 'Pune' WHERE id = 7;" },
        { where: 'Removing a cart item', code: 'DELETE FROM cart WHERE id = 42;' },
      ]}
      lab={{ prompt: 'Run the shop: change prices, clear what’s sold out. The data resets on every run.', node: <SqlLab setup={PRODUCTS} initial={Q.lab} /> }}
      remember={['UPDATE t SET col = … WHERE … changes rows.', 'DELETE FROM t WHERE … removes rows.', 'Write the WHERE first. Without it, every row changes.']}
      practice={practice}
    />
  )
}
