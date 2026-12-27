import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { orderBy, paint, table, where } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { CHECKINS, CHECKINS_ROWS } from './data'

const Q = {
  month: `SELECT strftime('%Y-%m', day) AS month,\n       COUNT(*) AS visits\nFROM checkins\nGROUP BY month;`,
  since: `SELECT member, day\nFROM checkins\nWHERE day >= date('2026-12-27', '-30 days');`,
  gap: `SELECT member,\n       julianday('2026-12-27') - julianday(MAX(day)) AS days_away\nFROM checkins\nGROUP BY member\nORDER BY days_away DESC;`,
  lab: `-- A gym's check-ins. Who's slipping? Which month was busiest?\nSELECT member, COUNT(*) AS visits, MAX(day) AS last_seen\nFROM checkins\nGROUP BY member;`,
}
const R = CHECKINS_ROWS
const t = table('k', ['member', 'day', 'month'], R.map((r) => [String(r[0]), String(r[1]), String(r[1]).slice(0, 7)]), { x: 110, y: 40, w: [120, 150, 110], h: 40 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const nov = where(R, (r) => String(r[1]).startsWith('2026-11'))
const dec = where(R, (r) => String(r[1]).startsWith('2026-12'))
const month = framesPicture(
  beats(
    { ...t.at({ cols: [0, 1] }), ...cap('gym check-ins, stored as YYYY-MM-DD text') },
    { ...t.view({ cols: [0, 1, 2] }), ...cap("strftime('%Y-%m', day) cuts out the month") },
    { ...t.view({ cols: [0, 1, 2], fill: { ...paint(nov, C.blueSoft), ...paint(dec, C.ochreSoft) } }), nv: { k: 'crate', x: 520, y: 80, value: String(nov.length), kind: '2026-11', w: 90, h: 60, size: 22, fill: C.blueSoft }, dc: { k: 'crate', x: 520, y: 180, value: String(dec.length), kind: '2026-12', w: 90, h: 60, size: 22, fill: C.ochreSoft }, ...cap('then group and count, like any column') },
  ),
  'Check-ins counted per month',
)

const recent = where(R, (r) => String(r[1]) >= '2026-11-27')
const since = framesPicture(
  beats(
    { ...t.at({ cols: [0, 1] }), ...cap('all check-ins') },
    { ...t.view({ cols: [0, 1] }), cut: { k: 'tag', x: 420, y: 70, text: "date('2026-12-27', '-30 days') = 2026-11-27" }, ...cap('work out the date 30 days ago') },
    { ...t.view({ cols: [0, 1], fill: paint(recent, C.sageSoft) }), ...cap('keep check-ins on or after it', C.sage) },
  ),
  'Check-ins from the last 30 days',
)

const last: Record<string, string> = {}
for (const r of R) last[String(r[0])] = String(r[1]) > (last[String(r[0])] ?? '') ? String(r[1]) : last[String(r[0])]
const away = Object.entries(last).map(([m, d]) => [m, d, String(Math.round((Date.parse('2026-12-27') - Date.parse(d)) / 864e5))])
const at = table('a', ['member', 'last visit', 'days away'], away, { x: 110, y: 60, w: [120, 150, 120], h: 44 })
const order = orderBy(away, away.map((_, i) => i), (r) => Number(r[2]), true)
const gap = framesPicture(
  beats(
    { ...at.at({ cols: [0, 1] }), ...cap('each member’s latest visit: MAX(day)') },
    { ...at.view({ cols: [0, 1, 2] }), ...cap('julianday turns dates into day numbers you can subtract') },
    { ...at.view({ cols: [0, 1, 2], rows: order, fill: { [order[0]]: C.redSoft } }), ...cap('Meera hasn’t been in for weeks: time for a reminder', C.red) },
  ),
  'How many days since each member last came',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'List every check-in in December 2026 (member and day).',
    setup: CHECKINS,
    starter: `SELECT member, day\nFROM checkins\nWHERE ...;`,
    expected: `SELECT member, day FROM checkins WHERE strftime('%Y-%m', day) = '2026-12';`,
  },
  {
    kind: 'sql',
    prompt: 'Show each member and their first visit (the earliest day).',
    setup: CHECKINS,
    starter: `SELECT member, ...\nFROM checkins\n`,
    expected: `SELECT member, MIN(day) FROM checkins GROUP BY member;`,
  },
  {
    kind: 'choose',
    prompt: "Why store dates as '2026-12-05' rather than '05/12/2026'?",
    options: ['It sorts and compares in date order as plain text', 'It uses less space', 'SQL can’t read slashes'],
    answer: 0,
    explain: "Year first, then month, then day: text order and date order are the same, so >, < and ORDER BY just work.",
  },
]

export const checks = { setup: CHECKINS, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function DatesInSql() {
  const run = (q: string) => <SqlLab setup={CHECKINS} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="dates-in-sql"
      scenes={[
        {
          title: 'Visits per month',
          say: 'strftime pulls parts out of a date, so you can group by month.',
          code: Q.month,
          beats: [
            { line: 3, note: 'Seven check-ins.' },
            { line: 1, note: 'Cut out year and month.' },
            { line: 4, note: 'Count per month.' },
          ],
          picture: month,
          inside: run(Q.month),
          insideLabel: 'Run it',
        },
        {
          title: 'The last 30 days',
          say: "date(…, '-30 days') does calendar maths for you.",
          code: Q.since,
          beats: [
            { line: 2, note: 'All check-ins.' },
            { line: 3, note: '30 days before 27 Dec.' },
            { line: 3, note: 'On or after it.' },
          ],
          picture: since,
          inside: run(Q.since),
          insideLabel: 'Run it',
        },
        {
          title: 'Who’s slipping?',
          say: 'julianday turns a date into a day count, so two dates can be subtracted.',
          code: Q.gap,
          beats: [
            { line: 4, note: 'Latest visit per member.' },
            { line: 2, note: 'Days between then and today.' },
            { line: 5, note: 'Longest gap first.' },
          ],
          picture: gap,
          inside: run(Q.gap),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'Which month had more visits?', options: ['December', 'November', 'Same'], answer: 0 },
        2: { at: 1, q: 'Who has stayed away longest?', options: ['Meera', 'Asha', 'Ravi'], answer: 0 },
      }}
      examples={[
        { where: 'This month’s orders', code: "WHERE strftime('%Y-%m', placed) = '2026-12'" },
        { where: 'Trials ending soon', code: "WHERE ends <= date('now', '+3 days')" },
        { where: 'Age in years', code: "(julianday('now') - julianday(born)) / 365.25" },
      ]}
      lab={{ prompt: 'A gym’s check-ins. Who’s slipping? Which month was busiest?', node: <SqlLab setup={CHECKINS} initial={Q.lab} /> }}
      remember={['Store dates as YYYY-MM-DD text: it sorts correctly.', "strftime('%Y-%m', d) cuts out parts.", "date(d, '-30 days') and julianday do date maths."]}
      practice={practice}
    />
  )
}
