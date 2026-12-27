import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { SqlLab } from '../../components/sql/SqlLab'
import { SALES } from './data'

const Q = {
  cte: `WITH daily AS (\n  SELECT day, SUM(qty * price) AS takings\n  FROM sales\n  GROUP BY day\n)\nSELECT day, takings\nFROM daily\nWHERE takings > 300;`,
  two: `WITH daily AS (\n  SELECT day, SUM(qty * price) AS takings FROM sales GROUP BY day\n), avg_day AS (\n  SELECT AVG(takings) AS avg FROM daily\n)\nSELECT day, takings\nFROM daily, avg_day\nWHERE takings > avg;`,
  view: `CREATE VIEW daily AS\n  SELECT day, SUM(qty * price) AS takings\n  FROM sales GROUP BY day;\n\nSELECT * FROM daily ORDER BY takings DESC;`,
  lab: `-- Name your steps. Which counter beat its own average day?\nWITH per AS (\n  SELECT day, counter, SUM(qty * price) AS takings\n  FROM sales GROUP BY day, counter\n)\nSELECT * FROM per ORDER BY counter, day;`,
}
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const raw = { k: 'crate' as const, x: 40, y: 140, value: 'sales', kind: '8 bills', w: 130, h: 80, size: 22, fill: C.paper }
const step = (x: number, value: string, kind: string, fill: string) => ({ k: 'crate' as const, x, y: 140, value, kind, w: 150, h: 80, size: 18, fill })

const cte = framesPicture(
  beats(
    { raw, ...cap('a question in two steps') },
    { a1: { k: 'arrow', x1: 175, y1: 180, x2: 235, y2: 180 }, d: step(240, 'daily', 'Mon 305 · Tue 410 · Wed 355', C.blueSoft), ...cap('WITH daily AS (…): step 1, given a name') },
    { a2: { k: 'arrow', x1: 395, y1: 180, x2: 455, y2: 180 }, out: step(460, 'Mon, Tue, Wed', 'takings > 300', C.sageSoft), ...cap('step 2 reads daily like a table') },
  ),
  'A two-step question: first daily takings, then the good days',
)

const two = framesPicture(
  beats(
    { raw, d: step(240, 'daily', 'one row per day', C.blueSoft), a1: { k: 'arrow', x1: 175, y1: 180, x2: 235, y2: 180 }, ...cap('step 1: daily takings') },
    { av: { k: 'crate', x: 240, y: 270, value: '356.7', kind: 'avg_day', w: 150, h: 60, size: 20, fill: C.ochreSoft }, a3: { k: 'arrow', x1: 315, y1: 225, x2: 315, y2: 265 }, ...cap('step 2 uses step 1: the average day') },
    { out: step(460, 'Tue', 'above average', C.sageSoft), a2: { k: 'arrow', x1: 395, y1: 180, x2: 455, y2: 180 }, ...cap('step 3 uses both', C.sage) },
  ),
  'Three named steps, each building on the last',
)

const view = framesPicture(
  beats(
    { raw, ...cap('a query you’ll ask every day') },
    { d: { ...step(240, 'daily', 'a saved query', C.blueSoft), kind: 'CREATE VIEW: a saved query' }, a1: { k: 'arrow', x1: 175, y1: 180, x2: 235, y2: 180 }, ...cap('save it under a name') },
    { use: { k: 'text', x: 470, y: 185, text: 'SELECT * FROM daily', mono: true, size: 15, c: C.blue }, ...cap('then use it like a table, and it’s always up to date', C.blue) },
  ),
  'A saved query used like a table',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'Using WITH, make per_item (item and total qty), then list the items that sold more than 4.',
    setup: SALES,
    starter: `WITH per_item AS (\n  ...\n)\nSELECT * FROM per_item WHERE ...;`,
    expected: `WITH per_item AS (SELECT item, SUM(qty) AS sold FROM sales GROUP BY item) SELECT * FROM per_item WHERE sold > 4;`,
  },
  {
    kind: 'sql',
    prompt: 'Create a view drinks with only the drinks-counter bills, then select everything from it.',
    setup: SALES,
    starter: `CREATE VIEW drinks AS\n  ...;\nSELECT * FROM drinks;`,
    expected: `CREATE VIEW drinks AS SELECT * FROM sales WHERE counter = 'drinks'; SELECT * FROM drinks;`,
  },
  {
    kind: 'choose',
    prompt: 'A new sale is added to sales. What does SELECT * FROM daily (the view) show?',
    options: ['The old totals, saved when the view was made', 'Totals including the new sale'],
    answer: 1,
    explain: 'A view stores the question, not the answer. Each time you read it, it runs again on today’s data.',
  },
]

export const checks = { setup: SALES, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function CtesAndViews() {
  const run = (q: string) => <SqlLab setup={SALES} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="ctes-and-views"
      scenes={[
        {
          title: 'Name a step',
          say: 'WITH name AS (…) gives a step a name you can query.',
          code: Q.cte,
          beats: [
            { line: 3, note: 'The raw bills.' },
            { line: 1, note: 'Step 1: takings per day, called daily.' },
            { line: 6, note: 'Step 2: days over ₹300.' },
          ],
          picture: cte,
          inside: run(Q.cte),
          insideLabel: 'Run it',
        },
        {
          title: 'Steps on steps',
          say: 'Later steps can use earlier ones, like a recipe.',
          code: Q.two,
          beats: [
            { line: 2, note: 'Daily takings.' },
            { line: 4, note: 'The average of those.' },
            { line: 6, note: 'Days above the average.' },
          ],
          picture: two,
          inside: run(Q.two),
          insideLabel: 'Run it',
        },
        {
          title: 'Save the question',
          say: 'CREATE VIEW stores a query under a name for everyone to reuse.',
          code: Q.view,
          beats: [
            { line: 3, note: 'A useful query.' },
            { line: 1, note: 'Saved as a view.' },
            { line: 5, note: 'Read it like a table.' },
          ],
          picture: view,
          inside: run(Q.view),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'Mon 305, Tue 410, Wed 355. Which days took more than ₹300?', options: ['Mon and Tue', 'All three', 'Only Wed'], answer: 1 },
        1: { at: 1, q: 'The average day is 356.7. Which day beats it?', options: ['Tue', 'Mon and Tue', 'Wed'], answer: 0 },
      }}
      examples={[
        { where: 'A monthly report', code: 'WITH monthly AS (…), growth AS (…) SELECT …' },
        { where: 'A dashboard’s data', code: 'CREATE VIEW active_users AS …' },
        { where: 'Hiding private columns', code: 'CREATE VIEW public_profiles AS SELECT name, city FROM users;' },
      ]}
      lab={{ prompt: 'Name your steps. Which counter beat its own average day?', node: <SqlLab setup={SALES} initial={Q.lab} /> }}
      remember={['WITH name AS (…) names a step.', 'Steps can build on earlier steps.', 'CREATE VIEW saves the question, not the answer.']}
      practice={practice}
    />
  )
}
