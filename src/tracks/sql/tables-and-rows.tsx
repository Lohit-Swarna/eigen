import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { table } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { STUDENTS, STUDENTS_ROWS, shown } from './data'

const Q = {
  all: `SELECT *\nFROM students;`,
  pick: `SELECT name, city\nFROM students;`,
  rename: `SELECT name AS student,\n       class AS section\nFROM students;`,
  lab: `-- The class register. Pick the columns you want.\nSELECT roll, name\nFROM students;`,
}
const rows = shown(STUDENTS_ROWS)
const t = table('s', ['roll', 'name', 'class', 'city'], rows, { x: 90, y: 50, w: [70, 130, 110, 140] })

const register = framesPicture(
  beats(
    { ...t.at({ rows: [] }), cap: { k: 'text', x: 320, y: 360, text: 'a table: columns across the top', size: 14, c: C.ink3 } },
    { ...t.view(), cap: { text: 'one row per student' } },
    { ...t.view({ fill: { 2: C.ochreSoft } }), cap: { text: 'a row is one thing: Meera, 10A, Pune' } },
  ),
  'A class register drawn as a table: four columns, one row per student',
)

const pick = framesPicture(
  beats(t.at(), { ...t.view({ cols: [1, 3], fill: {} }), cap: { k: 'text', x: 320, y: 360, text: 'only name and city come back', size: 14, c: C.ink3 } }),
  'Only the name and city columns are kept',
)

const rename = framesPicture(
  beats(t.at({ cols: [1, 2] }), { ...t.view({ cols: [1, 2], heads: { 1: 'student', 2: 'section' } }), cap: { k: 'text', x: 320, y: 360, text: 'AS renames a column in the answer, not in the table', size: 14, c: C.ink3 } }),
  'Two columns are renamed in the result',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Show every column of the students table.',
    setup: STUDENTS,
    starter: `SELECT ...\nFROM students;`,
    expected: `SELECT * FROM students;`,
    hint: <>* means every column.</>,
  },
  {
    kind: 'sql',
    prompt: 'Show just the name and class of every student.',
    setup: STUDENTS,
    starter: `SELECT\nFROM students;`,
    expected: `SELECT name, class FROM students;`,
  },
  {
    kind: 'choose',
    prompt: 'The students table has 7 rows. How many rows does this return?',
    code: `SELECT city FROM students;`,
    lang: 'sql',
    options: ['3, one per city', '7, one per student', '1'],
    answer: 1,
    explain: 'Picking fewer columns never removes rows. Every student’s city comes back, repeats and all.',
  },
]

export const checks = { setup: STUDENTS, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function TablesAndRows() {
  const run = (q: string) => <SqlLab setup={STUDENTS} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="tables-and-rows"
      scenes={[
        {
          title: 'A register is a table',
          say: 'A database keeps data in tables: columns across the top, one row per thing.',
          code: Q.all,
          beats: [
            { line: 2, note: 'FROM names the table: the class register.' },
            { line: 1, note: '* asks for every column of every row.' },
            { line: 1, note: 'Each row is one student.' },
          ],
          picture: register,
          inside: run(Q.all),
          insideLabel: 'Run it',
        },
        {
          title: 'Pick the columns',
          say: 'List the columns you want after SELECT.',
          code: Q.pick,
          beats: [
            { line: 2, note: 'The whole register.' },
            { line: 1, note: 'Keep only name and city.' },
          ],
          picture: pick,
          inside: run(Q.pick),
          insideLabel: 'Run it',
        },
        {
          title: 'Rename for the reader',
          say: 'AS gives a column a new name in the answer.',
          code: Q.rename,
          beats: [
            { line: 1, note: 'Two columns.' },
            { line: 2, note: 'Shown as student and section.' },
          ],
          picture: rename,
          inside: run(Q.rename),
          insideLabel: 'Run it',
        },
      ]}
      examples={[
        { where: 'Your bank’s statement page', code: 'SELECT date, detail, amount\nFROM transactions;' },
        { where: 'A shop’s product list', code: 'SELECT name, price FROM products;' },
        { where: 'An app’s user list', code: 'SELECT * FROM users;' },
      ]}
      lab={{ prompt: 'The class register. Pick the columns you want and run it.', node: <SqlLab setup={STUDENTS} initial={Q.lab} /> }}
      remember={['A table has columns (what) and rows (who or which).', 'SELECT columns FROM table;  * means all.', 'AS renames a column in the answer.']}
      practice={practice}
    />
  )
}
