import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { orderBy, paint, table } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { SCORES, SCORES_ROWS, shown } from './data'

const Q = {
  order: `SELECT player, runs\nFROM innings\nORDER BY runs DESC;`,
  limit: `SELECT player, runs\nFROM innings\nORDER BY runs DESC\nLIMIT 3;`,
  distinct: `SELECT DISTINCT team\nFROM innings\nORDER BY team;`,
  lab: `-- A season's innings. Who has the best strike rate?\nSELECT player, runs, balls\nFROM innings\nORDER BY runs DESC;`,
}
const R = SCORES_ROWS
const t = table('i', ['player', 'team', 'runs', 'balls'], shown(R), { x: 120, y: 40, w: [130, 120, 80, 80], h: 36 })
const all = R.map((_, i) => i)
const byRuns = orderBy(R, all, (r) => r[2] as number, true)
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })

const board = framesPicture(
  beats(
    { ...t.at({ cols: [0, 2] }), ...cap('innings in the order they were played') },
    { ...t.view({ cols: [0, 2], rows: byRuns }), ...cap('ORDER BY runs DESC: biggest at the top') },
    { ...t.view({ cols: [0, 2], rows: byRuns, fill: paint([byRuns[0]], C.ochreSoft) }), ...cap('Kiran’s 82 tops the board', C.ochre) },
  ),
  'Innings slide into order, highest score first',
)

const top3 = framesPicture(
  beats(
    { ...t.at({ cols: [0, 2], rows: byRuns }), ...cap('sorted, highest first') },
    { ...t.view({ cols: [0, 2], rows: byRuns, fill: paint(byRuns.slice(0, 3), C.sageSoft) }), ...cap('LIMIT 3 keeps the first three rows') },
    { ...t.view({ cols: [0, 2], rows: byRuns.slice(0, 3), fill: paint(byRuns.slice(0, 3), C.sageSoft) }), ...cap('the podium', C.sage) },
  ),
  'The top three scores are kept',
)

const teams = ['Chennai', 'Delhi', 'Kolkata', 'Mumbai']
const firstOf = teams.map((tm) => R.findIndex((r) => r[1] === tm))
const distinct = framesPicture(
  beats(
    { ...t.at({ cols: [1] }), ...cap('every row’s team, repeats and all') },
    { ...t.view({ cols: [1], fill: paint(firstOf, C.blueSoft) }), ...cap('DISTINCT keeps one of each') },
    { ...t.view({ cols: [1], rows: firstOf, fill: paint(firstOf, C.blueSoft) }), ...cap('four teams', C.blue) },
  ),
  'Repeated team names collapse to one of each',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'List every player and their runs, lowest score first.',
    setup: SCORES,
    starter: `SELECT player, runs\nFROM innings\n`,
    expected: `SELECT player, runs FROM innings ORDER BY runs;`,
    ordered: true,
  },
  {
    kind: 'sql',
    prompt: 'Show the player and balls of the two longest innings (most balls faced), longest first.',
    setup: SCORES,
    starter: `SELECT player, balls\nFROM innings\n`,
    expected: `SELECT player, balls FROM innings ORDER BY balls DESC LIMIT 2;`,
    ordered: true,
  },
  {
    kind: 'sql',
    prompt: 'List each player’s name once, in alphabetical order.',
    setup: SCORES,
    starter: `SELECT\nFROM innings\n`,
    expected: `SELECT DISTINCT player FROM innings ORDER BY player;`,
    ordered: true,
  },
  {
    kind: 'choose',
    prompt: 'What does LIMIT 3 return without ORDER BY?',
    options: ['The three biggest values', 'Any three rows the database picks', 'An error'],
    answer: 1,
    explain: 'Without ORDER BY, rows come in no promised order, so "the first three" could be any three.',
  },
]

export const checks = { setup: SCORES, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function SortingAndLimits() {
  const run = (q: string) => <SqlLab setup={SCORES} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="sorting-and-limits"
      scenes={[
        {
          title: 'A leaderboard',
          say: 'ORDER BY sorts the rows. DESC puts the biggest first.',
          code: Q.order,
          beats: [
            { line: 2, note: 'Eight innings, in match order.' },
            { line: 3, note: 'Sort by runs, highest first.' },
            { line: 1, note: 'The top scorer is on top.' },
          ],
          picture: board,
          inside: run(Q.order),
          insideLabel: 'Run it',
        },
        {
          title: 'Only the top few',
          say: 'LIMIT keeps the first rows of the sorted result.',
          code: Q.limit,
          beats: [
            { line: 3, note: 'Sorted, highest first.' },
            { line: 4, note: 'Keep three.' },
            { line: 4, note: 'The podium.' },
          ],
          picture: top3,
          inside: run(Q.limit),
          insideLabel: 'Run it',
        },
        {
          title: 'One of each',
          say: 'DISTINCT removes repeated rows from the answer.',
          code: Q.distinct,
          beats: [
            { line: 1, note: 'Teams repeat across innings.' },
            { line: 1, note: 'Keep the first of each.' },
            { line: 3, note: 'Four teams, in order.' },
          ],
          picture: distinct,
          inside: run(Q.distinct),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 0, q: 'Sorted by runs, highest first. Whose innings is on top?', options: ['Kiran, 82', 'Arjun, 68', 'Vivek, 12'], answer: 0 },
        1: { at: 0, q: 'LIMIT 3 after sorting keeps…', options: ['The top three scores', 'Three random rows'], answer: 0 },
        2: { at: 0, q: 'Eight rows of teams. How many does DISTINCT give?', options: ['4', '8', '1'], answer: 0 },
      }}
      examples={[
        { where: 'Cheapest flights first', code: 'ORDER BY price' },
        { where: 'Top 10 songs this week', code: 'ORDER BY plays DESC LIMIT 10' },
        { where: 'Cities you’ve shipped to', code: 'SELECT DISTINCT city FROM orders;' },
      ]}
      lab={{ prompt: 'A season’s innings. Sort them your way: by balls, or runs per ball.', node: <SqlLab setup={SCORES} initial={Q.lab} /> }}
      remember={['ORDER BY col sorts; add DESC for biggest first.', 'LIMIT n keeps the first n rows.', 'DISTINCT drops repeats.']}
      practice={practice}
    />
  )
}
