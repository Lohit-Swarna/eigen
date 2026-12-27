import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { SqlLab } from '../../components/sql/SqlLab'
import { PHONEBOOK } from './data'

const INDEXED = PHONEBOOK + 'CREATE INDEX idx_phone ON phonebook(phone);\n'
const Q = {
  scan: `EXPLAIN QUERY PLAN\nSELECT name FROM phonebook\nWHERE phone = '9000079190';`,
  index: `CREATE INDEX idx_phone ON phonebook(phone);\n\nEXPLAIN QUERY PLAN\nSELECT name FROM phonebook\nWHERE phone = '9000079190';`,
  cost: `INSERT INTO phonebook (name, phone)\nVALUES ('new person', '912345678');\nSELECT COUNT(*) FROM phonebook;`,
  lab: `-- 20,000 numbers. Look one up, with and without an index.\nSELECT name FROM phonebook WHERE phone = '9000079190';`,
}
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const pages = Array.from({ length: 12 }, (_, i) => i)
const page = (i: number, fill: string = C.paper) => ({ k: 'rect' as const, x: 40 + (i % 6) * 95, y: 60 + Math.floor(i / 6) * 130, w: 80, h: 110, fill })
const book = Object.fromEntries(pages.map((i) => [`p${i}`, page(i)]))
const target = 9

const scan = framesPicture(
  beats(
    { ...book, ...cap('20,000 numbers in no order') },
    ...[0, 3, 6, 9].map((k) => ({ ...Object.fromEntries(pages.map((i) => [`p${i}`, { fill: i <= k ? (i === target && k === target ? C.sageSoft : C.redSoft) : C.paper }])), ...cap(k < target ? `checking page ${k + 1}, then the next…` : 'found it, after reading almost the whole book', k < target ? C.red : C.ink2) })),
  ),
  'Without an index, every page is read until the number turns up',
)

const index = framesPicture(
  beats(
    { ...book, ...cap('the same book') },
    { tabs: { k: 'crate', x: 40, y: 290, value: '0… 1… 2… 3… 4… 5… 6… 7… 8… 9…', kind: 'an index: numbers kept in order, with page numbers', w: 560, h: 50, size: 15, fill: C.blueSoft }, ...cap('CREATE INDEX: a sorted list pointing at the rows') },
    { tabs: { fill: C.blueSoft }, look: { k: 'arrow', x1: 320, y1: 285, x2: 80 + (target % 6) * 95, y2: 175, c: C.sage }, [`p${target}`]: { fill: C.sageSoft }, ...cap('jump straight to the right page', C.sage) },
  ),
  'With an index, the right page is found in a few steps',
)

const cost = framesPicture(
  beats(
    { ...book, tabs: { k: 'crate', x: 40, y: 290, value: 'index', w: 560, h: 50, size: 15, fill: C.blueSoft }, ...cap('a table with an index') },
    { add: { k: 'crate', x: 250, y: 10, value: 'new person', w: 140, h: 40, size: 14, fill: C.ochreSoft }, ...cap('a new row is added…') },
    { tabs: { fill: C.ochreSoft }, ...cap('…and the index must be updated too: reads get faster, writes a little slower', C.ochre) },
  ),
  'Adding a row also updates the index',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Create an index on phonebook(name), then find the phone of "person 77".',
    setup: PHONEBOOK,
    starter: `CREATE INDEX ...;\nSELECT phone FROM phonebook WHERE name = 'person 77';`,
    expected: `CREATE INDEX idx_name ON phonebook(name); SELECT phone FROM phonebook WHERE name = 'person 77';`,
  },
  {
    kind: 'choose',
    prompt: 'Which column is most worth indexing in a users table that is searched by email at every login?',
    options: ['email', 'bio', 'created_at'],
    answer: 0,
    explain: 'Index the columns you search by often. Every login looks a user up by email.',
  },
  {
    kind: 'choose',
    prompt: 'What does an index cost?',
    options: ['Nothing', 'Some space, and a little time on every insert or update', 'It slows down every read'],
    answer: 1,
    explain: 'The sorted list takes room and must be kept in step with the table.',
  },
]

export const checks = { setup: PHONEBOOK, queries: [{ sql: Q.scan }, { sql: Q.index }, { sql: Q.cost, setup: INDEXED }, { sql: Q.lab }], practice }

export default function Indexes() {
  return (
    <PictureLesson
      track="sql"
      lesson="indexes"
      scenes={[
        {
          title: 'Reading every page',
          say: 'Without an index, the database reads every row to find a match: a SCAN.',
          code: Q.scan,
          beats: [
            { line: 2, note: '20,000 rows in no order.' },
            { line: 3, note: 'Is it on page 1? No.' },
            { line: 3, note: 'Page 4? No.' },
            { line: 3, note: 'Page 7? No.' },
            { line: 1, note: 'The plan says SCAN: every row.' },
          ],
          picture: scan,
          inside: <SqlLab setup={PHONEBOOK} initial={Q.scan} autorun />,
          insideLabel: 'Run it',
        },
        {
          title: 'An index in the back',
          say: 'An index keeps a column sorted with pointers back to the rows: a SEARCH.',
          code: Q.index,
          beats: [
            { line: 1, note: 'The same table.' },
            { line: 1, note: 'Build a sorted index of phones.' },
            { line: 3, note: 'The plan now says SEARCH … USING INDEX.' },
          ],
          picture: index,
          inside: <SqlLab setup={PHONEBOOK} initial={Q.index} autorun />,
          insideLabel: 'Run it',
        },
        {
          title: 'Nothing is free',
          say: 'Every insert and update must also update the index.',
          code: Q.cost,
          beats: [
            { line: 1, note: 'A table with an index.' },
            { line: 2, note: 'A new row.' },
            { line: 1, note: 'The index is updated too.' },
          ],
          picture: cost,
          inside: <SqlLab setup={INDEXED} initial={Q.cost} autorun />,
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'With no index, how many rows might the database read?', options: ['All 20,000', 'About 15', 'Just 1'], answer: 0 },
        1: { at: 1, q: 'With a sorted index, finding one number takes…', options: ['A few steps', 'Reading every row'], answer: 0 },
      }}
      examples={[
        { where: 'Logging in by email', code: 'CREATE INDEX idx_email ON users(email);' },
        { where: 'Your order history', code: 'CREATE INDEX idx_orders_user ON orders(user_id);' },
        { where: 'Checking a slow query', code: 'EXPLAIN QUERY PLAN SELECT …;' },
      ]}
      lab={{ prompt: '20,000 numbers. Look one up, then add an index and ask for the plan.', node: <SqlLab setup={PHONEBOOK} initial={Q.lab} /> }}
      remember={['An index is a sorted list pointing at rows.', 'EXPLAIN QUERY PLAN shows SCAN (slow) or SEARCH (fast).', 'Index what you search by often; writes cost a little more.']}
      practice={practice}
    />
  )
}
