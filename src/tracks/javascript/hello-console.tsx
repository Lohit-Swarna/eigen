import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, out, runIt } from './common'

const S = {
  log: `console.log("Hello, Eigen")\nconsole.log(7 * 24)\nconsole.log("chai".repeat(3))`,
  let: `let seats = 40\nseats = seats - 3\nconst fare = 25\nconsole.log(seats, fare)`,
  lab: `// Every web page runs JavaScript. Change these and press Run.\nconst name = "Asha"\nlet visits = 1\nvisits = visits + 1\nconsole.log("Welcome back,", name)\nconsole.log("Visit number", visits)`,
}
const constErr = `const fare = 25\nfare = 30`
const consoleBox = (
  <>
    <rect x={60} y={60} width={520} height={200} fill="#1b1a16" />
    <text x={78} y={84} fontSize={12} fill="#86827a" fontFamily="var(--mono)">
      console
    </text>
  </>
)

const logPic = framesPicture(
  beats(
    { ...cap('the console: where a program can write messages') },
    { ...out(0, '> Hello, Eigen', '#ece7da'), ...cap('console.log writes a line') },
    { ...out(1, '> 168', '#ece7da'), ...cap('it works out 7 × 24 first') },
    { ...out(2, '> chaichaichai', '#ece7da'), ...cap('text can be repeated', C.ink2) },
  ),
  'A browser console printing three lines',
  consoleBox,
)

const crate = (v: string, fill: string = C.paper) => ({ k: 'crate' as const, x: 120, y: 150, value: v, w: 130, h: 90, size: 30, fill })
const letPic = framesPicture(
  beats(
    { c40: crate('40'), seats: { k: 'tag', x: 140, y: 110, text: 'let seats' }, ...cap('let makes a label you can move') },
    { c37: { ...crate('37', C.sageSoft), x: 300 }, seats: { x: 320 }, c40: null, ...cap('40 − 3 is worked out; the label moves to 37') },
    { c25: { ...crate('25', C.ochreSoft), x: 460 }, fare: { k: 'tag', x: 480, y: 110, text: 'const fare' }, ...cap('const makes a label that stays put') },
    { b: { k: 'bubble', x: 380, y: 300, text: '37 25' }, ...cap('', C.ink2) },
  ),
  'A label moves from 40 to 37, and a fixed label is tied to 25',
)

const constPic = framesPicture(
  beats(
    { c25: crate('25', C.ochreSoft), fare: { k: 'tag', x: 140, y: 110, text: 'const fare' }, ...cap('a const label') },
    { c30: { ...crate('30'), x: 380 }, ...cap('try to move it to 30…') },
    { c30: { fill: C.redSoft }, err: { k: 'bubble', x: 445, y: 120, text: 'TypeError: Assignment to constant variable.' }, ...cap('…JavaScript refuses', C.red) },
  ),
  'Trying to move a const label is refused',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Log exactly two lines: <code>Hello, Eigen</code> and then <code>Ready to learn</code>.
      </>
    ),
    starter: `console.log("Hello, Eigen")\n`,
    tests: [{ stdout: 'Hello, Eigen\nReady to learn' }],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Make <code>let score = 10</code>, then add 5 to it, so <code>score</code> ends at 15.
      </>
    ),
    starter: `let score = 10\n`,
    tests: [{ expr: 'score', expect: '15' }],
  },
  {
    kind: 'choose',
    prompt: 'You need a value that never changes, like the GST rate. Which keyword?',
    options: ['let', 'const'],
    answer: 1,
    explain: 'const ties the label for good, so a later line can’t move it by mistake.',
  },
]

export const checks = { snippets: { log: S.log, let: S.let, lab: S.lab }, practice, solutions: [`console.log("Hello, Eigen")\nconsole.log("Ready to learn")`, `let score = 10\nscore = score + 5`] }

export default function HelloConsole() {
  return (
    <PictureLesson
      track="javascript"
      lesson="hello-console"
      scenes={[
        {
          title: 'Write to the console',
          say: 'console.log shows a value. Every browser has a console (press F12).',
          code: S.log,
          beats: [
            { line: 1, note: 'An empty console.' },
            { line: 1, note: 'A line of text.' },
            { line: 2, note: 'A sum, worked out first.' },
            { line: 3, note: 'Text repeated three times.' },
          ],
          picture: logPic,
          inside: runIt(S.log),
          insideLabel: 'Run it',
        },
        {
          title: 'let and const',
          say: 'let makes a label you can move; const makes one that stays.',
          code: S.let,
          beats: [
            { line: 1, note: 'seats is tied to 40.' },
            { line: 2, note: 'Three people board: the label moves to 37.' },
            { line: 3, note: 'fare is fixed at 25.' },
            { line: 4, note: 'Both are logged.' },
          ],
          picture: letPic,
          inside: runIt(S.let),
          insideLabel: 'Run it',
        },
        {
          title: 'const means const',
          say: 'Moving a const label is an error, which protects values that shouldn’t change.',
          code: constErr,
          beats: [
            { line: 1, note: 'fare is a const.' },
            { line: 2, note: 'Try to change it…' },
            { line: 2, note: '…refused.' },
          ],
          picture: constPic,
          inside: runIt(constErr),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'console.log(7 * 24) shows…', options: ['168', '7 * 24'], answer: 0 },
        1: { at: 0, q: 'After seats = seats - 3, what does seats hold?', options: ['37', '40', '3'], answer: 0 },
        2: { at: 1, q: 'fare is a const. What happens on fare = 30?', options: ['An error', 'fare becomes 30'], answer: 0 },
      }}
      examples={[
        { where: 'Debugging a web page', code: 'console.log("cart:", cart)' },
        { where: 'A fixed tax rate', code: 'const GST = 0.18' },
        { where: 'A like counter', code: 'let likes = 0\nlikes = likes + 1' },
      ]}
      lab={{ prompt: 'Every web page runs JavaScript. Change the name and the count, then press Run.', node: <JsLab initial={S.lab} /> }}
      remember={['console.log(value) writes a line.', 'let: a label you can move. const: one that stays.', 'Press F12 in any browser to open its console.']}
      practice={practice}
    />
  )
}
