import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { table } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'

const DB = `PRAGMA foreign_keys = ON;
CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT NOT NULL, phone TEXT UNIQUE);
INSERT INTO members VALUES (1, 'Asha', '98410 22113'), (2, 'Ravi', '98450 11920');
CREATE TABLE loans (id INTEGER PRIMARY KEY, member_id INTEGER NOT NULL REFERENCES members(id), title TEXT);
INSERT INTO loans VALUES (1, 1, 'Wings of Fire');
`
const Q = {
  unique: `INSERT INTO members (name, phone)\nVALUES ('Meera', '98410 22113');`,
  notnull: `INSERT INTO members (phone)\nVALUES ('90030 55162');`,
  fk: `INSERT INTO loans (member_id, title)\nVALUES (9, 'Malgudi Days');`,
  lab: `-- A library with rules. Try to break them.\nINSERT INTO members (name, phone) VALUES ('Meera', '99620 33018');\nINSERT INTO loans (member_id, title) VALUES (3, 'Godan');\nSELECT * FROM loans;`,
}
const mt = table('m', ['id', 'name', 'phone'], [['1', 'Asha', '98410 22113'], ['2', 'Ravi', '98450 11920']], { x: 60, y: 50, w: [60, 120, 160], h: 42 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const knock = (value: string, kind: string) => ({ k: 'crate' as const, x: 420, y: 220, value, kind, w: 200, h: 70, size: 16, fill: C.paper })

const unique = framesPicture(
  beats(
    { ...mt.at(), rule: { k: 'tag', x: 230, y: 30, text: 'phone UNIQUE' }, ...cap('members, and a rule on phone') },
    { new: knock("Meera · 98410 22113", 'trying to join'), ...cap('a new member with Asha’s number') },
    { ...mt.view({ fill: { 0: C.redSoft } }), new: { fill: C.redSoft }, no: { k: 'bubble', x: 520, y: 200, text: 'UNIQUE constraint failed' }, ...cap('the database refuses: two people can’t share a number', C.red) },
  ),
  'A second member with the same phone number is refused',
)

const notnull = framesPicture(
  beats(
    { ...mt.at(), rule: { k: 'tag', x: 100, y: 30, text: 'name NOT NULL' }, ...cap('a rule on name') },
    { new: knock('NULL · 90030 55162', 'no name given'), ...cap('a member with no name') },
    { new: { fill: C.redSoft }, no: { k: 'bubble', x: 520, y: 200, text: 'NOT NULL constraint failed' }, ...cap('refused: a member must have a name', C.red) },
  ),
  'A member without a name is refused',
)

const lt = table('l', ['id', 'member_id', 'title'], [['1', '1', 'Wings of Fire']], { x: 330, y: 50, w: [50, 100, 150], h: 42 })
const fk = framesPicture(
  beats(
    { ...mt.at({ cols: [0, 1] }), ...lt.at(), link: { k: 'arrow', x1: 400, y1: 113, x2: 190, y2: 113, c: C.sage }, ...cap('a loan points at a member by id') },
    { new: { k: 'crate', x: 330, y: 220, value: 'member 9 · Malgudi Days', kind: 'a new loan', w: 240, h: 70, size: 15, fill: C.paper }, ...cap('a loan for member 9…') },
    { new: { fill: C.redSoft }, no: { k: 'bubble', x: 450, y: 200, text: 'FOREIGN KEY constraint failed' }, ...cap('…but there is no member 9, so it’s refused', C.red) },
  ),
  'A loan for a member who does not exist is refused',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Add Meera with phone 99620 33018, then show every member’s name.',
    setup: DB,
    starter: `INSERT INTO members (name, phone) VALUES (...);\nSELECT name FROM members;`,
    expected: `INSERT INTO members (name, phone) VALUES ('Meera', '99620 33018'); SELECT name FROM members;`,
  },
  {
    kind: 'sql',
    prompt: 'Lend "Godan" to Ravi (member 2), then show every loan’s title.',
    setup: DB,
    starter: `INSERT INTO loans (member_id, title) VALUES (...);\nSELECT title FROM loans;`,
    expected: `INSERT INTO loans (member_id, title) VALUES (2, 'Godan'); SELECT title FROM loans;`,
  },
  {
    kind: 'choose',
    prompt: 'Why give every table a PRIMARY KEY?',
    options: ['So each row can be found and pointed at by one unique value', 'To make it faster to add rows', 'It’s required by SQL'],
    answer: 0,
    explain: 'Two Ashas are two people. The id tells them apart, and other tables point at it.',
  },
]

export const checks = { setup: DB, queries: [{ sql: Q.unique, error: true }, { sql: Q.notnull, error: true }, { sql: Q.fk, error: true }, { sql: Q.lab }], practice }

export default function KeysAndConstraints() {
  const run = (q: string) => <SqlLab setup={DB} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="keys-and-constraints"
      scenes={[
        {
          title: 'No two the same',
          say: 'UNIQUE stops two rows from sharing a value.',
          code: Q.unique,
          beats: [
            { line: 1, note: 'phone must be unique.' },
            { line: 2, note: 'Meera tries Asha’s number.' },
            { line: 1, note: 'Refused.' },
          ],
          picture: unique,
          inside: run(Q.unique),
          insideLabel: 'Run it',
        },
        {
          title: 'Can’t be blank',
          say: 'NOT NULL makes a column required.',
          code: Q.notnull,
          beats: [
            { line: 1, note: 'name is required.' },
            { line: 2, note: 'No name given.' },
            { line: 1, note: 'Refused.' },
          ],
          picture: notnull,
          inside: run(Q.notnull),
          insideLabel: 'Run it',
        },
        {
          title: 'Point at something real',
          say: 'A FOREIGN KEY must match a row in the other table.',
          code: Q.fk,
          beats: [
            { line: 1, note: 'Loans point at members.' },
            { line: 2, note: 'A loan for member 9.' },
            { line: 1, note: 'No such member: refused.' },
          ],
          picture: fk,
          inside: run(Q.fk),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'Meera uses Asha’s phone number. What happens?', options: ['The insert is refused', 'Asha’s row is replaced', 'Both rows are stored'], answer: 0 },
        2: { at: 1, q: 'There is no member 9. The loan is…', options: ['Refused', 'Saved with a blank name'], answer: 0 },
      }}
      examples={[
        { where: 'One account per email', code: 'email TEXT UNIQUE NOT NULL' },
        { where: 'An order must belong to a user', code: 'user_id INTEGER REFERENCES users(id)' },
        { where: 'No negative balance', code: 'balance INTEGER CHECK (balance >= 0)' },
      ]}
      lab={{ prompt: 'A library with rules. Try to break them, and read what the database says.', node: <SqlLab setup={DB} initial={Q.lab} /> }}
      remember={['PRIMARY KEY: one unique id per row.', 'UNIQUE and NOT NULL guard a column.', 'REFERENCES: must point at a real row.']}
      practice={practice}
    />
  )
}
