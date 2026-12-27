import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { paint, table, where } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { CONTACTS, CONTACTS_ROWS, PRODUCTS, PRODUCTS_ROWS, shown } from './data'
import { TableLight, type TableChallenge } from '../../components/play/TableLight'

const DB = CONTACTS + PRODUCTS
const Q = {
  like: `SELECT name, phone\nFROM contacts\nWHERE name LIKE 'A%';`,
  in: `SELECT name, city\nFROM contacts\nWHERE city IN ('Chennai', 'Pune');`,
  between: `SELECT item, price\nFROM products\nWHERE price BETWEEN 100 AND 500;`,
  lab: `-- Your phone's contacts and a shop's shelf. Search them.\nSELECT name, phone\nFROM contacts\nWHERE phone LIKE '98410%';`,
}
const C1 = CONTACTS_ROWS
const P = PRODUCTS_ROWS
const ct = table('c', ['name', 'phone', 'city'], shown(C1), { x: 70, y: 40, w: [170, 170, 140], h: 36 })
const pt = table('p', ['item', 'category', 'price', 'stock'], shown(P), { x: 80, y: 40, w: [160, 130, 90, 90], h: 36 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })

const aNames = where(C1, (r) => String(r[0]).startsWith('A'))
const search = framesPicture(
  beats(
    { ...ct.at({ cols: [0, 1] }), ...cap('your contacts') },
    { ...ct.view({ cols: [0, 1], fill: paint(aNames, C.ochreSoft) }), ...cap("LIKE 'A%': starts with A, then anything") },
    { ...ct.view({ cols: [0, 1], rows: aNames, fill: paint(aNames, C.ochreSoft) }), ...cap('typing "A" in the search box', C.ochre) },
  ),
  'Contacts filtered to names starting with A',
)

const two = where(C1, (r) => r[2] === 'Chennai' || r[2] === 'Pune')
const inPic = framesPicture(
  beats(
    { ...ct.at({ cols: [0, 2] }), ...cap('your contacts') },
    { ...ct.view({ cols: [0, 2], fill: paint(two, C.blueSoft) }), ...cap("city IN ('Chennai', 'Pune'): any city on the list") },
    { ...ct.view({ cols: [0, 2], rows: two, fill: paint(two, C.blueSoft) }), ...cap('one test instead of two ORs', C.blue) },
  ),
  'Contacts from either of two cities',
)

const mid = where(P, (r) => (r[2] as number) >= 100 && (r[2] as number) <= 500)
const range = framesPicture(
  beats(
    { ...pt.at({ cols: [0, 2] }), ...cap('a shop shelf') },
    { ...pt.view({ cols: [0, 2], fill: paint(mid, C.sageSoft) }), ...cap('₹100 to ₹500, both ends included') },
    { ...pt.view({ cols: [0, 2], rows: mid, fill: paint(mid, C.sageSoft) }), ...cap('a price slider on a shopping site', C.sage) },
  ),
  'Products priced between 100 and 500 rupees',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Find every contact whose name contains "Raj" anywhere.',
    setup: DB,
    starter: `SELECT name\nFROM contacts\nWHERE ...;`,
    expected: `SELECT name FROM contacts WHERE name LIKE '%Raj%';`,
    hint: <>% on both sides: <code>'%Raj%'</code>.</>,
  },
  {
    kind: 'sql',
    prompt: 'List the items in the bags or kitchen categories.',
    setup: DB,
    starter: `SELECT item\nFROM products\n`,
    expected: `SELECT item FROM products WHERE category IN ('bags', 'kitchen');`,
  },
  {
    kind: 'sql',
    prompt: 'List the item and price of everything from ₹50 to ₹200.',
    setup: DB,
    starter: `SELECT item, price\nFROM products\n`,
    expected: `SELECT item, price FROM products WHERE price BETWEEN 50 AND 200;`,
  },
  {
    kind: 'choose',
    prompt: "Does 'Kavya' match LIKE '%a'?",
    options: ['Yes: it ends in a', 'No: it starts with K'],
    answer: 0,
    explain: "'%a' means anything, then a final a. Kavya ends in a.",
  },
]

const playChallenges: TableChallenge[] = [
  {
    goal: 'Find every number in the 98410 series: phones that start with 98410.',
    starter: 'SELECT name, phone\nFROM contacts\nWHERE ',
    expect: "phone LIKE '98410%'",
    hint: "% stands for “anything after this”: phone LIKE '98410%'",
    win: 'Amma and the plumber. % matched the rest of each number.',
  },
  {
    goal: 'You remember a friend’s name started with “Ar”, but not the rest.',
    starter: 'SELECT name, phone\nFROM contacts\nWHERE ',
    expect: "name LIKE 'Ar%'",
    hint: "name LIKE 'Ar%'",
    win: 'Two people start with Ar. Now you can pick the right one.',
  },
  {
    goal: 'Light up everyone in Chennai or Pune, using one short test.',
    starter: 'SELECT name, city\nFROM contacts\nWHERE ',
    expect: "city IN ('Chennai', 'Pune')",
    hint: "IN takes a list: city IN ('Chennai', 'Pune')",
    win: 'IN is a tidy way to write several ORs.',
  },
]

export const checks = { setup: DB, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function PatternsAndRanges() {
  const run = (q: string) => <SqlLab setup={DB} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="patterns-and-ranges"
      scenes={[
        {
          title: 'A search box',
          say: 'LIKE matches a pattern. % stands for any run of characters.',
          code: Q.like,
          beats: [
            { line: 2, note: 'Seven contacts.' },
            { line: 3, note: 'Names that start with A.' },
            { line: 1, note: 'What your phone shows as you type.' },
          ],
          picture: search,
          inside: run(Q.like),
          insideLabel: 'Run it',
        },
        {
          title: 'Any of these',
          say: 'IN checks a value against a list.',
          code: Q.in,
          beats: [
            { line: 2, note: 'Seven contacts.' },
            { line: 3, note: 'Chennai or Pune.' },
            { line: 1, note: 'Shorter than city = … OR city = ….' },
          ],
          picture: inPic,
          inside: run(Q.in),
          insideLabel: 'Run it',
        },
        {
          title: 'A price slider',
          say: 'BETWEEN a AND b keeps values in a range, ends included.',
          code: Q.between,
          beats: [
            { line: 2, note: 'Seven products.' },
            { line: 3, note: 'From ₹100 to ₹500.' },
            { line: 1, note: 'Three fit.' },
          ],
          picture: range,
          inside: run(Q.between),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 0, q: "Which names match LIKE 'A%'?", options: ['Amma, Arun Kumar, Asha Rao, Arjun (gym)', 'Only Asha Rao', 'Every name with an a in it'], answer: 0 },
        1: { at: 0, q: "city IN ('Chennai', 'Pune') keeps a contact from…", options: ['Either city', 'Both cities at once'], answer: 0 },
        2: { at: 0, q: 'Is a ₹499 lunch box inside BETWEEN 100 AND 500?', options: ['Yes', 'No'], answer: 0 },
      }}
      play={{
        title: 'Search your phone’s contacts',
        prompt: 'Type a test. Every contact it matches lights up as you type.',
        count: playChallenges.length,
        node: <TableLight id="track/sql/patterns-and-ranges" setup={CONTACTS} name="contacts" columns={['name', 'phone', 'city']} rows={CONTACTS_ROWS} challenges={playChallenges} />,
      }}
      examples={[
        { where: 'Emails from one company', code: "WHERE email LIKE '%@infosys.com'" },
        { where: 'Orders from three states', code: "WHERE state IN ('KA', 'TN', 'KL')" },
        { where: 'December’s bills', code: "WHERE date BETWEEN '2026-12-01' AND '2026-12-31'" },
      ]}
      lab={{ prompt: 'Your phone’s contacts and a shop’s shelf. Search them.', node: <SqlLab setup={DB} initial={Q.lab} /> }}
      remember={["LIKE 'A%' starts with A; '%a' ends with a; '%x%' contains x.", 'IN (…) matches any value on a list.', 'BETWEEN a AND b includes both ends.']}
      practice={practice}
    />
  )
}
