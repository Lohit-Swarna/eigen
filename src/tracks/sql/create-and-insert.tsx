import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { table } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'

const EMPTY = ''
const SHELF = `CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, copies INTEGER DEFAULT 1);\n`
const Q = {
  create: `CREATE TABLE books (\n  id      INTEGER PRIMARY KEY,\n  title   TEXT,\n  author  TEXT,\n  copies  INTEGER DEFAULT 1\n);`,
  insert: `INSERT INTO books (title, author, copies)\nVALUES ('Wings of Fire', 'Kalam', 3);\nINSERT INTO books (title, author)\nVALUES ('Malgudi Days', 'Narayan');\nSELECT * FROM books;`,
  many: `INSERT INTO books (title, author, copies) VALUES\n  ('The Guide', 'Narayan', 2),\n  ('Gitanjali', 'Tagore', 1),\n  ('Godan', 'Premchand', 4);\nSELECT * FROM books;`,
  lab: `-- Start your own library. Add books, then look at the shelf.\nCREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT, author TEXT, copies INTEGER DEFAULT 1);\nINSERT INTO books (title, author, copies) VALUES ('Wings of Fire', 'Kalam', 3);\nSELECT * FROM books;`,
}
const rows = [
  ['1', 'Wings of Fire', 'Kalam', '3'],
  ['2', 'Malgudi Days', 'Narayan', '1'],
  ['1', 'The Guide', 'Narayan', '2'],
  ['2', 'Gitanjali', 'Tagore', '1'],
  ['3', 'Godan', 'Premchand', '4'],
]
const t = table('b', ['id', 'title', 'author', 'copies'], rows, { x: 60, y: 60, w: [60, 200, 130, 90], h: 40 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })

const shelf = framesPicture(
  beats(
    { ...cap('an empty library: nothing to store things in yet') },
    { ...t.view({ rows: [] }), ...cap('CREATE TABLE sets up the columns') },
    { ...t.view({ rows: [] }), kinds: { k: 'text', x: 300, y: 130, text: 'INTEGER · TEXT · TEXT · INTEGER', mono: true, size: 14, c: C.blue }, ...cap('each column has a kind of value') },
    { ...t.view({ rows: [] }), kinds: null, pk: { k: 'tag', x: 70, y: 140, text: 'PRIMARY KEY: a unique number per row' }, ...cap('and the table is ready, empty', C.ink2) },
  ),
  'An empty library table is set up with four columns',
)

const add = framesPicture(
  beats(
    { ...t.at({ rows: [] }), ...cap('the empty shelf') },
    { ...t.view({ rows: [0], fill: { 0: C.sageSoft } }), ...cap('INSERT adds a row: id is filled in for you') },
    { ...t.view({ rows: [0, 1], fill: { 1: C.ochreSoft } }), ...cap('no copies given? the DEFAULT, 1, is used') },
    { ...t.view({ rows: [0, 1] }), ...cap('two books on the shelf', C.ink2) },
  ),
  'Books are added to the library table one row at a time',
)

const many = framesPicture(
  beats(
    { ...t.at({ rows: [] }), ...cap('the empty shelf') },
    { ...t.view({ rows: [2, 3, 4], fill: { 2: C.sageSoft, 3: C.sageSoft, 4: C.sageSoft } }), ...cap('one INSERT, three rows') },
    { ...t.view({ rows: [2, 3, 4] }), ...cap('SELECT * shows what’s now stored', C.ink2) },
  ),
  'Three books arrive in one statement',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Add the book "Gitanjali" by Tagore with 2 copies, then show every book.',
    setup: SHELF,
    starter: `INSERT INTO books (title, author, copies)\nVALUES (...);\nSELECT * FROM books;`,
    expected: `INSERT INTO books (title, author, copies) VALUES ('Gitanjali', 'Tagore', 2); SELECT * FROM books;`,
  },
  {
    kind: 'sql',
    prompt: 'Add "Godan" by Premchand without saying how many copies, then show its title and copies.',
    setup: SHELF,
    starter: `INSERT INTO books (title, author)\nVALUES (...);\nSELECT title, copies FROM books;`,
    expected: `INSERT INTO books (title, author) VALUES ('Godan', 'Premchand'); SELECT title, copies FROM books;`,
  },
  {
    kind: 'sql',
    prompt: 'Create a table members with an id (INTEGER PRIMARY KEY) and a name (TEXT), add Asha, and show the table.',
    setup: EMPTY,
    starter: `CREATE TABLE members (...);\nINSERT INTO members (name) VALUES ('Asha');\nSELECT * FROM members;`,
    expected: `CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO members (name) VALUES ('Asha'); SELECT * FROM members;`,
  },
]

export const checks = {
  setup: EMPTY,
  queries: [{ sql: Q.create }, { sql: Q.insert, setup: SHELF }, { sql: Q.many, setup: SHELF }, { sql: Q.lab }],
  practice,
}

export default function CreateAndInsert() {
  return (
    <PictureLesson
      track="sql"
      lesson="create-and-insert"
      scenes={[
        {
          title: 'Build the shelf',
          say: 'CREATE TABLE names a table and its columns, with a kind for each.',
          code: Q.create,
          beats: [
            { line: 1, note: 'Nothing yet.' },
            { line: 1, note: 'A table called books.' },
            { line: 3, note: 'Each column has a type.' },
            { line: 2, note: 'id is the primary key.' },
          ],
          picture: shelf,
          inside: <SqlLab setup={EMPTY} initial={Q.create + '\nSELECT * FROM books;'} autorun />,
          insideLabel: 'Run it',
        },
        {
          title: 'Put books on it',
          say: 'INSERT INTO adds rows. Columns you leave out get their default.',
          code: Q.insert,
          beats: [
            { line: 1, note: 'The shelf is empty.' },
            { line: 2, note: 'Wings of Fire, 3 copies.' },
            { line: 4, note: 'Malgudi Days, copies not given.' },
            { line: 5, note: 'Look at the shelf.' },
          ],
          picture: add,
          inside: <SqlLab setup={SHELF} initial={Q.insert} autorun />,
          insideLabel: 'Run it',
        },
        {
          title: 'Several at once',
          say: 'One INSERT can add many rows, separated by commas.',
          code: Q.many,
          beats: [
            { line: 1, note: 'An empty shelf again.' },
            { line: 2, note: 'Three rows in one go.' },
            { line: 5, note: 'Stored.' },
          ],
          picture: many,
          inside: <SqlLab setup={SHELF} initial={Q.many} autorun />,
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        1: { at: 1, q: 'Malgudi Days is added without copies. What goes in that column?', options: ['1, the default', 'NULL', '0'], answer: 0 },
        2: { at: 0, q: 'After this INSERT, how many books are on the shelf?', options: ['3', '1'], answer: 0 },
      }}
      examples={[
        { where: 'Signing up for an app', code: "INSERT INTO users (email) VALUES ('you@mail.com');" },
        { where: 'Adding to a cart', code: 'INSERT INTO cart (user_id, item_id, qty) VALUES (7, 42, 1);' },
        { where: 'A new to-do', code: "INSERT INTO todos (text) VALUES ('Pay rent');" },
      ]}
      lab={{ prompt: 'Start your own library. Add books, then look at the shelf.', node: <SqlLab setup={EMPTY} initial={Q.lab} /> }}
      remember={['CREATE TABLE name (col TYPE, …) sets up a table.', 'INSERT INTO t (cols) VALUES (…) adds rows.', 'Left-out columns get their DEFAULT, or NULL.']}
      practice={practice}
    />
  )
}
