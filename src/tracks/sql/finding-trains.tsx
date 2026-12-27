import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { paint, table, where } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { TableLight, type TableChallenge } from '../../components/play/TableLight'
import { shown } from './data'
import { TRAINS, TRAINS_ROWS } from './trains'

const Q = {
  and: `SELECT name, departs, fare\nFROM trains\nWHERE origin = 'Chennai'\n  AND dest = 'Bengaluru';`,
  or: `SELECT name, dest, fare\nFROM trains\nWHERE dest = 'Delhi'\n   OR fare < 400;`,
  compare: `SELECT name, departs, fare\nFROM trains\nWHERE fare <= 1000\n  AND departs >= '20:00';`,
  lab: `-- Which trains would you take? Change the test and run it.\nSELECT number, name, departs, fare\nFROM trains\nWHERE origin = 'Kolkata';`,
}
const rows = shown(TRAINS_ROWS)
const R = TRAINS_ROWS
const t = table('t', ['number', 'name', 'from', 'to', 'leaves', 'mins', '₹'], rows, { x: 30, y: 16, h: 27, size: 11, w: [0, 150, 90, 130, 64, 0, 64] })
const cols = [1, 2, 3, 4, 6]
const chennai = where(R, (r) => r[2] === 'Chennai')
const both = where(R, (r) => r[2] === 'Chennai' && r[3] === 'Bengaluru')
const delhi = where(R, (r) => r[3] === 'Delhi')
const cheap = where(R, (r) => (r[6] as number) < 400)
const night = where(R, (r) => (r[6] as number) <= 1000 && String(r[4]) >= '20:00')
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 392, text, size: 13, c } })

const andPic = framesPicture(
  beats(
    { ...t.at({ cols }), ...cap('the whole timetable') },
    { ...t.view({ cols, fill: paint(chennai, C.ochreSoft) }), ...cap('origin = Chennai: these pass the first test') },
    { ...t.view({ cols, rows: chennai, fill: paint(both, C.sageSoft) }), ...cap('AND dest = Bengaluru: both tests must pass') },
    { ...t.view({ cols: [1, 4, 6], rows: both, fill: paint(both, C.sageSoft) }), ...cap('four trains, three columns', C.sage) },
  ),
  'A timetable filtered to trains from Chennai to Bengaluru',
)

const orPic = framesPicture(
  beats(
    { ...t.at({ cols }), ...cap('the whole timetable') },
    { ...t.view({ cols, fill: paint(delhi, C.blueSoft) }), ...cap('dest = Delhi') },
    { ...t.view({ cols, fill: { ...paint(delhi, C.blueSoft), ...paint(cheap, C.ochreSoft) } }), ...cap('OR fare < 400: either test is enough') },
    { ...t.view({ cols: [1, 3, 6], rows: [...new Set([...delhi, ...cheap])].sort((a, b) => a - b), fill: { ...paint(delhi, C.blueSoft), ...paint(cheap, C.ochreSoft) } }), ...cap('five trains pass one test or the other') },
  ),
  'Trains that go to Delhi or cost under 400 rupees',
)

const cmpPic = framesPicture(
  beats(
    { ...t.at({ cols }), ...cap('the whole timetable') },
    { ...t.view({ cols, fill: paint(where(R, (r) => (r[6] as number) <= 1000), C.ochreSoft) }), ...cap('fare <= 1000') },
    { ...t.view({ cols: [1, 4, 6], rows: night, fill: paint(night, C.sageSoft) }), ...cap('and leaving at 20:00 or later', C.sage) },
  ),
  'Cheap trains leaving late in the evening',
)

const practice: PracticeItem[] = [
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
    prompt: 'List the number and departure time of every train to Bengaluru that costs under ₹500.',
    setup: TRAINS,
    starter: `SELECT number, departs\nFROM trains\n`,
    expected: `SELECT number, departs FROM trains WHERE dest = 'Bengaluru' AND fare < 500;`,
  },
  {
    kind: 'sql',
    prompt: 'List the name of every train that goes to Delhi or to Mumbai.',
    setup: TRAINS,
    starter: `SELECT name\nFROM trains\n`,
    expected: `SELECT name FROM trains WHERE dest = 'Delhi' OR dest = 'Mumbai';`,
  },
  {
    kind: 'choose',
    prompt: 'How many rows can WHERE a AND b return, compared with WHERE a alone?',
    options: ['More', 'The same or fewer', 'Always the same'],
    answer: 1,
    explain: 'AND adds a second test, so a row must pass both. It can only keep the same rows or drop some.',
  },
]

const playChallenges: TableChallenge[] = [
  {
    goal: 'You’re in Chennai and need to get to Bengaluru. Light up only those trains.',
    starter: "SELECT name, departs, fare\nFROM trains\nWHERE origin = 'Chennai';",
    expect: "origin = 'Chennai' AND dest = 'Bengaluru'",
    hint: "Add a second test with AND: AND dest = 'Bengaluru'",
    win: 'Both tests had to pass, so four trains made it.',
  },
  {
    goal: 'Money is tight. Light up every train that costs under ₹500, from anywhere to anywhere.',
    starter: 'SELECT name, origin, dest, fare\nFROM trains\nWHERE ',
    expect: 'fare < 500',
    hint: 'WHERE fare < 500',
    win: 'One test, three cheap trains.',
  },
  {
    goal: 'A night train out of Chennai: leaving at 19:00 or later, and under ₹1000.',
    starter: 'SELECT name, dest, departs, fare\nFROM trains\nWHERE ',
    expect: "origin = 'Chennai' AND departs >= '19:00' AND fare < 1000",
    hint: "Three tests joined with AND. Times compare as text: departs >= '19:00'",
    win: 'Three tests at once. You’re booking like a pro.',
  },
]

export const checks = { setup: TRAINS, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function FindingTrains() {
  const run = (q: string) => <SqlLab setup={TRAINS} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="finding-trains"
      scenes={[
        {
          title: 'Keep the rows that match',
          say: 'WHERE keeps only rows that pass a test. AND means both tests must pass.',
          code: Q.and,
          beats: [
            { line: 2, note: 'Twelve trains.' },
            { line: 3, note: 'First test: leaving from Chennai.' },
            { line: 4, note: 'Second test: going to Bengaluru.' },
            { line: 1, note: 'Then show three columns of what’s left.' },
          ],
          picture: andPic,
          inside: run(Q.and),
          insideLabel: 'Run it',
        },
        {
          title: 'Either one will do',
          say: 'OR keeps a row if it passes either test.',
          code: Q.or,
          beats: [
            { line: 2, note: 'Twelve trains.' },
            { line: 3, note: 'Trains to Delhi.' },
            { line: 4, note: 'Or anything under ₹400.' },
            { line: 1, note: 'Five trains pass.' },
          ],
          picture: orPic,
          inside: run(Q.or),
          insideLabel: 'Run it',
        },
        {
          title: 'More, less, later',
          say: 'Compare with < <= > >= and <>. Times like 20:00 compare in clock order.',
          code: Q.compare,
          beats: [
            { line: 2, note: 'Twelve trains.' },
            { line: 3, note: 'Up to ₹1000.' },
            { line: 4, note: 'Leaving at 8 pm or later.' },
          ],
          picture: cmpPic,
          inside: run(Q.compare),
          insideLabel: 'Run it',
        },
      ]}
      play={{
        title: 'Light up the trains',
        prompt: 'Type a query. Every row your WHERE lets through lights up as you type.',
        count: playChallenges.length,
        node: <TableLight id="track/sql/finding-trains" setup={TRAINS} name="trains" columns={['number', 'name', 'origin', 'dest', 'departs', 'minutes', 'fare']} rows={TRAINS_ROWS as (string | number)[][]} challenges={playChallenges} />,
      }}
      examples={[
        { where: 'Flight search filters', code: "WHERE stops = 0 AND price < 6000" },
        { where: 'Unread emails', code: 'WHERE read = 0' },
        { where: 'Orders to deliver today', code: "WHERE status <> 'delivered'" },
      ]}
      lab={{ prompt: 'Which trains would you take? Change the test and run it.', node: <SqlLab setup={TRAINS} initial={Q.lab} /> }}
      remember={['WHERE test keeps matching rows.', 'AND: both must pass. OR: either is enough.', 'Text goes in single quotes: dest = \'Delhi\'.']}
      practice={practice}
    />
  )
}
