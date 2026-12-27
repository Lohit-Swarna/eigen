import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { SqlLab } from '../../components/sql/SqlLab'
import { ACCOUNTS } from './data'

const Q = {
  commit: `BEGIN;\nUPDATE accounts SET balance = balance - 1000 WHERE name = 'Asha';\nUPDATE accounts SET balance = balance + 1000 WHERE name = 'Ravi';\nCOMMIT;\nSELECT * FROM accounts;`,
  rollback: `BEGIN;\nUPDATE accounts SET balance = balance - 1000 WHERE name = 'Asha';\n-- the network drops here\nROLLBACK;\nSELECT * FROM accounts;`,
  check: `UPDATE accounts\nSET balance = balance - 2000\nWHERE name = 'Ravi';`,
  lab: `-- Move money safely. Try sending more than Ravi has.\nBEGIN;\nUPDATE accounts SET balance = balance - 500 WHERE name = 'Ravi';\nUPDATE accounts SET balance = balance + 500 WHERE name = 'Asha';\nCOMMIT;\nSELECT * FROM accounts;`,
}
const acct = (x: number, name: string, bal: number, fill: string = C.paper) => ({ k: 'crate' as const, x, y: 120, value: '₹' + bal, kind: name, w: 160, h: 90, size: 26, fill })
const cap = (text: string, c: string = C.ink3) => ({ cap: { k: 'text' as const, x: 320, y: 385, text, size: 14, c } })
const note = (x: number) => ({ k: 'token' as const, x, y: 85, r: 26, label: '₹1000', size: 11, fill: C.ochreSoft })
const box = { k: 'rect' as const, x: 30, y: 60, w: 580, h: 220, dash: '8 6' }

const commit = framesPicture(
  beats(
    { a: acct(60, 'Asha', 5000), r: acct(420, 'Ravi', 1200), ...cap('Asha sends Ravi ₹1000') },
    { box, bl: { k: 'text', x: 320, y: 50, text: 'BEGIN: nothing is final yet', mono: true, size: 13, c: C.blue }, ...cap('both steps go in one transaction') },
    { a: { value: '₹4000' }, m: note(250), ...cap('step 1: take it from Asha') },
    { r: { value: '₹2200' }, m: { x: 500 }, ...cap('step 2: give it to Ravi') },
    { m: null, box: null, bl: null, a: { fill: C.sageSoft }, r: { fill: C.sageSoft }, ok: { k: 'bubble', x: 320, y: 110, text: 'COMMIT: saved, both steps' }, ...cap('both happen, or neither', C.sage) },
  ),
  'A transfer of 1000 rupees in two steps, saved together',
)

const rollback = framesPicture(
  beats(
    { a: acct(60, 'Asha', 5000), r: acct(420, 'Ravi', 1200), ...cap('the same transfer') },
    { box, a: { value: '₹4000' }, m: note(250), ...cap('step 1 done…') },
    { cut: { k: 'text', x: 320, y: 310, text: '✕ connection lost', mono: true, size: 16, c: C.red }, ...cap('…then the network drops before step 2', C.red) },
    { a: { value: '₹5000', fill: C.blueSoft }, m: null, box: null, ...cap('ROLLBACK undoes step 1: no money vanishes', C.blue) },
  ),
  'A transfer interrupted halfway is undone',
)

const check = framesPicture(
  beats(
    { r: acct(240, 'Ravi', 1200), rule: { k: 'tag', x: 250, y: 70, text: 'CHECK (balance >= 0)' }, ...cap('a rule on the balance') },
    { r: { value: '₹−800?', fill: C.redSoft }, ...cap('taking ₹2000 would leave −800') },
    { r: { value: '₹1200', fill: C.paper }, no: { k: 'bubble', x: 320, y: 280, text: 'CHECK constraint failed' }, ...cap('refused: the balance stays as it was', C.red) },
  ),
  'An overdraft is refused by a check rule',
)

const practice: PracticeItem[] = [
  {
    kind: 'sql',
    prompt: 'In one transaction, move ₹200 from Ravi to Asha, commit it, then show both accounts.',
    setup: ACCOUNTS,
    starter: `BEGIN;\n\nCOMMIT;\nSELECT * FROM accounts;`,
    expected: `BEGIN; UPDATE accounts SET balance = balance - 200 WHERE name = 'Ravi'; UPDATE accounts SET balance = balance + 200 WHERE name = 'Asha'; COMMIT; SELECT * FROM accounts;`,
  },
  {
    kind: 'sql',
    prompt: 'Start a transaction, set Asha’s balance to 0, roll it back, then show both accounts.',
    setup: ACCOUNTS,
    starter: `BEGIN;\n\nSELECT * FROM accounts;`,
    expected: `BEGIN; UPDATE accounts SET balance = 0 WHERE name = 'Asha'; ROLLBACK; SELECT * FROM accounts;`,
  },
  {
    kind: 'choose',
    prompt: 'The power goes out between the two UPDATEs of a transfer inside BEGIN … COMMIT. Afterwards:',
    options: ['Asha has lost the money', 'Neither balance changed', 'Ravi got the money twice'],
    answer: 1,
    explain: 'Nothing was committed, so the database keeps the state from before BEGIN.',
  },
]

export const checks = { setup: ACCOUNTS, queries: [{ sql: Q.commit }, { sql: Q.rollback }, { sql: Q.check, error: true }, { sql: Q.lab }], practice }

export default function Transactions() {
  const run = (q: string) => <SqlLab setup={ACCOUNTS} initial={q} autorun />
  return (
    <PictureLesson
      track="sql"
      lesson="transactions"
      scenes={[
        {
          title: 'All or nothing',
          say: 'BEGIN … COMMIT groups steps so they’re saved together.',
          code: Q.commit,
          beats: [
            { line: 1, note: 'Asha sends Ravi ₹1000.' },
            { line: 1, note: 'Start a transaction.' },
            { line: 2, note: 'Take it from Asha.' },
            { line: 3, note: 'Give it to Ravi.' },
            { line: 4, note: 'Save both.' },
          ],
          picture: commit,
          inside: run(Q.commit),
          insideLabel: 'Run it',
        },
        {
          title: 'Undo halfway',
          say: 'ROLLBACK cancels everything since BEGIN.',
          code: Q.rollback,
          beats: [
            { line: 1, note: 'The same transfer.' },
            { line: 2, note: 'Step 1 done.' },
            { line: 3, note: 'Something goes wrong.' },
            { line: 4, note: 'Undo it all.' },
          ],
          picture: rollback,
          inside: run(Q.rollback),
          insideLabel: 'Run it',
        },
        {
          title: 'A rule that guards money',
          say: 'A CHECK constraint refuses any change that breaks it.',
          code: Q.check,
          beats: [
            { line: 1, note: 'Balances can’t go below 0.' },
            { line: 2, note: 'Take ₹2000 from ₹1200?' },
            { line: 3, note: 'Refused.' },
          ],
          picture: check,
          inside: run(Q.check),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 3, q: 'After COMMIT, what are the balances?', options: ['Asha ₹4000, Ravi ₹2200', 'Asha ₹5000, Ravi ₹1200'], answer: 0 },
        1: { at: 2, q: 'The connection dropped after step 1. After ROLLBACK, Asha has…', options: ['₹5000', '₹4000'], answer: 0 },
        2: { at: 0, q: 'Ravi has ₹1200 and the rule says balance >= 0. Taking ₹2000…', options: ['Is refused', 'Leaves −800'], answer: 0 },
      }}
      examples={[
        { where: 'A UPI transfer', code: 'BEGIN; debit; credit; COMMIT;' },
        { where: 'Booking the last seat', code: 'BEGIN; check seat; book; pay; COMMIT;' },
        { where: 'A failed checkout', code: 'ROLLBACK;' },
      ]}
      lab={{ prompt: 'Move money safely. Try sending more than Ravi has.', node: <SqlLab setup={ACCOUNTS} initial={Q.lab} /> }}
      remember={['BEGIN … COMMIT: all the steps, or none.', 'ROLLBACK undoes everything since BEGIN.', 'CHECK rules refuse bad values.']}
      practice={practice}
    />
  )
}
