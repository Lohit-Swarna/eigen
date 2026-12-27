import { Aside, Try, type Step } from '../../components/ChapterShell'
import { TrackShell } from '../../components/TrackShell'
import { SqlLab } from '../../components/sql/SqlLab'
import { TRAINS } from './trains'

const Q = [
  `SELECT number, name, departs\nFROM trains;`,
  `SELECT number, name, departs, fare\nFROM trains\nWHERE origin = 'Chennai'\n  AND dest = 'Bengaluru';`,
  `SELECT number, name, departs, fare\nFROM trains\nWHERE origin = 'Chennai' AND dest = 'Bengaluru'\nORDER BY fare\nLIMIT 2;`,
  `SELECT number, name, departs\nFROM trains\nWHERE name LIKE '%Rajdhani%'\n  AND departs BETWEEN '16:00' AND '20:00';`,
  `SELECT name, origin, dest,\n       minutes / 60 AS hours,\n       fare\nFROM trains\nWHERE dest = 'Delhi'\nORDER BY minutes;`,
  `-- The fastest train from Chennai to anywhere, in hours\nSELECT name, dest, ROUND(minutes / 60.0, 1) AS hours\nFROM trains\nWHERE origin = 'Chennai'\nORDER BY minutes\nLIMIT 3;`,
]

export default function FindingTrains() {
  const steps: Step[] = [
    {
      title: 'A timetable is a table',
      caption: 'Every train, three columns',
      body: (
        <>
          <p>
            A railway enquiry counter answers the same questions all day. Which trains go from Chennai to Bengaluru? Which is cheapest? Which leaves in the evening? Behind the counter, the timetable lives in a database table, one row per train.
          </p>
          <p>
            <code>SELECT</code> names the columns you want; <code>FROM</code> names the table. The figure is a real SQLite database in this page: edit the query and press Run.
          </p>
        </>
      ),
    },
    {
      title: 'Asking for some rows',
      caption: 'WHERE keeps the matching trains',
      body: (
        <>
          <p>
            <code>WHERE</code> keeps only rows that pass a test. Combine tests with <code>AND</code> (both must hold) and <code>OR</code> (either may). Text goes in single quotes.
          </p>
          <Try>Change Bengaluru to Mysuru and run it again.</Try>
        </>
      ),
    },
    {
      title: 'Sorting and taking the top',
      caption: 'The two cheapest',
      body: (
        <>
          <p>
            <code>ORDER BY fare</code> sorts from cheapest up; add <code>DESC</code> for the other way. <code>LIMIT 2</code> keeps the first two rows of the sorted result.
          </p>
          <Aside>Without ORDER BY, a database may return rows in any order it likes. If order matters, always say so.</Aside>
        </>
      ),
    },
    {
      title: 'Patterns and ranges',
      caption: 'Rajdhanis leaving between 4 and 8 pm',
      body: (
        <>
          <p>
            <code>LIKE '%Rajdhani%'</code> matches any name containing “Rajdhani”: <code>%</code> stands for any run of characters. <code>BETWEEN</code> tests a range, ends included.
          </p>
          <p>Times stored as text like '16:50' still compare correctly, because they have the same shape and sort in clock order.</p>
        </>
      ),
    },
    {
      title: 'Calculated columns',
      caption: 'Minutes turned into hours',
      body: (
        <>
          <p>
            A column in <code>SELECT</code> can be a calculation, and <code>AS hours</code> names the result. These Delhi journeys happen to be whole hours. A 370-minute trip would show 6, not 6.17, because dividing two whole numbers drops the fraction in SQLite.
          </p>
          <p>
            Write <code>60.0</code> to get decimals, as the next scene does.
          </p>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Ask the timetable anything',
      body: <p>The lab asks for the three quickest trains out of Chennai. Try your own question: every train under ₹500, or every overnight train leaving after 22:00.</p>,
    },
  ]
  const stage = (active: number) => <SqlLab key={active} setup={TRAINS} initial={Q[active]} autorun={active < 5} />
  return (
    <TrackShell
      track="sql"
      lesson="finding-trains"
      steps={steps}
      stage={stage}
      hint="Edit a query and run it"
      takeaways={[
        'SELECT picks columns, FROM picks the table.',
        'WHERE keeps the rows that pass a test; combine tests with AND and OR.',
        'ORDER BY sorts (DESC for largest first); LIMIT keeps the first rows.',
        'LIKE matches patterns with %; BETWEEN tests a range, ends included.',
        'Columns can be calculations, named with AS; divide by 60.0 to keep decimals.',
      ]}
      practice={[
        {
          kind: 'sql',
          prompt: 'List the number and name of every train that departs from Kolkata.',
          setup: TRAINS,
          starter: `SELECT number, name\nFROM trains\nWHERE ...;`,
          expected: `SELECT number, name FROM trains WHERE origin = 'Kolkata';`,
          hint: <>Text values go in single quotes: <code>origin = 'Kolkata'</code>.</>,
        },
        {
          kind: 'sql',
          prompt: 'Show the name and fare of the three most expensive trains, most expensive first.',
          setup: TRAINS,
          starter: `SELECT name, fare\nFROM trains\n`,
          expected: `SELECT name, fare FROM trains ORDER BY fare DESC LIMIT 3;`,
          ordered: true,
          hint: <><code>ORDER BY fare DESC</code>, then <code>LIMIT 3</code>.</>,
        },
        {
          kind: 'sql',
          prompt: 'List the number and departure time of every train to Bengaluru that costs under ₹500.',
          setup: TRAINS,
          starter: `SELECT number, departs\nFROM trains\n`,
          expected: `SELECT number, departs FROM trains WHERE dest = 'Bengaluru' AND fare < 500;`,
        },
        {
          kind: 'choose',
          prompt: 'What does this return for a 370-minute journey?',
          code: `SELECT 370 / 60;`,
          lang: 'sql',
          options: ['6', '6.17', '7'],
          answer: 0,
          explain: 'Two whole numbers divide to a whole number in SQLite, dropping the fraction. 370 / 60.0 gives 6.1666….',
        },
      ]}
    />
  )
}
