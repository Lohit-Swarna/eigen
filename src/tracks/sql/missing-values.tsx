import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { paint, table, where } from '../../components/picture/table'
import { SqlLab } from '../../components/sql/SqlLab'
import { SIGNUPS, SIGNUPS_ROWS, shown } from './data'
import { TableLight, type TableChallenge } from '../../components/play/TableLight'

const Q = {
  isnull: `SELECT name\nFROM signups\nWHERE email IS NULL;`,
  trap: `SELECT name\nFROM signups\nWHERE email = NULL;`,
  coalesce: `SELECT name,\n       COALESCE(phone, email, 'no contact') AS reach\nFROM signups;`,
  lab: `-- A sign-up sheet with gaps. Who can we actually reach?\nSELECT name, email, phone\nFROM signups\nWHERE email IS NOT NULL OR phone IS NOT NULL;`,
}
const R = SIGNUPS_ROWS
const t = table('u', ['name', 'email', 'phone', 'city'], shown(R), { x: 30, y: 40, w: [100, 180, 170, 110], h: 40, size: 13 })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const noEmail = where(R, (r) => r[1] === null)

const blanks = framesPicture(
  beats(
    { ...t.at({ cols: [0, 1, 2] }), ...cap('a sign-up sheet: NULL means nobody filled it in') },
    { ...t.view({ cols: [0, 1, 2], fill: paint(noEmail, C.redSoft) }), ...cap('email IS NULL: the blank ones') },
    { ...t.view({ cols: [0, 1], rows: noEmail, fill: paint(noEmail, C.redSoft) }), ...cap('Ravi and Dev never gave an email', C.red) },
  ),
  'A sign-up sheet with blanks; the rows missing an email are picked out',
)

const trap = framesPicture(
  beats(
    { ...t.at({ cols: [0, 1] }), ...cap('the same sheet') },
    { ...t.view({ cols: [0, 1], fill: paint(noEmail, C.ochreSoft) }), q: { k: 'bubble', x: 500, y: 150, text: 'NULL = NULL? unknown' }, ...cap('= compares values, and NULL isn’t a value') },
    { ...t.view({ cols: [0, 1], rows: [] }), q: { text: 'no rows at all' }, ...cap('so = NULL never matches: always use IS NULL', C.red) },
  ),
  'Comparing with = NULL matches nothing',
)

const reach = framesPicture(
  beats(
    { ...t.at({ cols: [0, 2, 1] }), ...cap('phone, or else email, or else a note') },
    { ...t.view({ cols: [0, 2, 1], fill: paint(where(R, (r) => r[2] !== null), C.sageSoft) }), ...cap('has a phone: use it') },
    { ...t.view({ cols: [0, 2, 1], fill: { ...paint(where(R, (r) => r[2] !== null), C.sageSoft), ...paint(where(R, (r) => r[2] === null && r[1] !== null), C.blueSoft) } }), ...cap('no phone: fall back to email') },
    {
      ...t.view({ cols: [0, 2], heads: { 2: 'reach' }, set: Object.fromEntries(R.map((r, i) => [`${i}:2`, String(r[2] ?? r[1] ?? 'no contact')])), fill: { ...paint(where(R, (r) => r[2] !== null), C.sageSoft), ...paint(where(R, (r) => r[2] === null && r[1] !== null), C.blueSoft), ...paint(where(R, (r) => r[1] === null && r[2] === null), C.redSoft) } }),
      ...cap('COALESCE takes the first one that isn’t NULL', C.ink2),
    },
  ),
  'For each person, the first contact detail they gave',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'List the names of people who did give a phone number.',
    setup: SIGNUPS,
    starter: `SELECT name\nFROM signups\nWHERE ...;`,
    expected: `SELECT name FROM signups WHERE phone IS NOT NULL;`,
  },
  {
    kind: 'sql',
    prompt: 'Show each name with their city, writing "unknown" where the city is missing.',
    setup: SIGNUPS,
    starter: `SELECT name, ...\nFROM signups;`,
    expected: `SELECT name, COALESCE(city, 'unknown') FROM signups;`,
    hint: <>COALESCE(city, 'unknown').</>,
  },
  {
    kind: 'choose',
    prompt: 'How many rows does this return?',
    code: `SELECT name FROM signups WHERE phone = NULL;`,
    lang: 'sql',
    options: ['3, the ones without a phone', '0', 'All 6'],
    answer: 1,
    explain: 'Anything compared with NULL by = is unknown, never true. Use IS NULL.',
  },
]

const playChallenges: TableChallenge[] = [
  {
    goal: 'Who signed up without leaving an email?',
    starter: 'SELECT name\nFROM signups\nWHERE email = NULL;',
    expect: 'email IS NULL',
    hint: 'Nothing is ever equal to NULL, not even NULL. Use IS NULL.',
    win: 'IS NULL finds the gaps that = NULL never can.',
  },
  {
    goal: 'Who can we send a text to? Light up everyone who left a phone number.',
    starter: 'SELECT name, phone\nFROM signups\nWHERE ',
    expect: 'phone IS NOT NULL',
    hint: 'phone IS NOT NULL',
    win: 'Three people we can text.',
  },
  {
    goal: 'Who can’t we reach at all: no email and no phone?',
    starter: 'SELECT name\nFROM signups\nWHERE ',
    expect: 'email IS NULL AND phone IS NULL',
    hint: 'Two gaps at once: email IS NULL AND phone IS NULL',
    win: 'Only Dev. Someone should catch Dev at the door.',
  },
]

export const checks = { setup: SIGNUPS, queries: Object.values(Q).map((sql) => ({ sql })), practice }

export default function MissingValues() {
  const run = (q: string) => <SqlLab setup={SIGNUPS} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="missing-values"
      scenes={[
        {
          title: 'Blanks have a name',
          say: 'A missing value is NULL. Find blanks with IS NULL.',
          code: Q.isnull,
          beats: [
            { line: 2, note: 'Six sign-ups, some with gaps.' },
            { line: 3, note: 'Pick the rows with no email.' },
            { line: 1, note: 'Two people to chase.' },
          ],
          picture: blanks,
          inside: run(Q.isnull),
          insideLabel: 'Run it',
        },
        {
          title: 'The = NULL trap',
          say: 'NULL means unknown, so = NULL is never true.',
          code: Q.trap,
          beats: [
            { line: 2, note: 'The same sheet.' },
            { line: 3, note: 'Is unknown equal to unknown? Unknown.' },
            { line: 3, note: 'No rows come back.' },
          ],
          picture: trap,
          inside: run(Q.trap),
          insideLabel: 'Run it',
        },
        {
          title: 'Fill the gaps',
          say: 'COALESCE returns the first value that isn’t NULL.',
          code: Q.coalesce,
          beats: [
            { line: 2, note: 'Try phone, then email, then a note.' },
            { line: 2, note: 'Phone where there is one.' },
            { line: 2, note: 'Otherwise email.' },
            { line: 2, note: 'Otherwise "no contact".' },
          ],
          picture: reach,
          inside: run(Q.coalesce),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 0, q: 'Who has no email?', options: ['Ravi and Dev', 'Meera and Kabir', 'Nobody'], answer: 0 },
        1: { at: 0, q: 'WHERE email = NULL returns…', options: ['Ravi and Dev', 'No rows'], answer: 1 },
        2: { at: 2, q: 'Dev has no phone and no email. What does COALESCE give?', options: ['no contact', 'NULL', 'An error'], answer: 0 },
      }}
      play={{
        title: 'Find the gaps',
        prompt: 'Type a test. The sign-ups it matches light up, and the gaps show in red.',
        count: playChallenges.length,
        node: <TableLight id="track/sql/missing-values" setup={SIGNUPS} name="signups" columns={['name', 'email', 'phone', 'city']} rows={SIGNUPS_ROWS} challenges={playChallenges} />,
      }}
      examples={[
        { where: 'Profiles without a photo', code: 'WHERE photo_url IS NULL' },
        { where: 'A display name', code: "COALESCE(nickname, first_name, 'friend')" },
        { where: 'Unpaid invoices', code: 'WHERE paid_on IS NULL' },
      ]}
      lab={{ prompt: 'A sign-up sheet with gaps. Who can we actually reach?', node: <SqlLab setup={SIGNUPS} initial={Q.lab} /> }}
      remember={['NULL means missing or unknown.', 'Use IS NULL and IS NOT NULL, never = NULL.', 'COALESCE(a, b, …) gives the first non-NULL.']}
      practice={practice}
    />
  )
}
