import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { Belt, C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'

const S = {
  forof: `const orders = [240, 410, 380]\nlet total = 0\nfor (const amount of orders) {\n  total = total + amount\n}\nconsole.log(total)`,
  count: `for (let i = 1; i <= 3; i++) {\n  console.log("Table", i, "ready")\n}`,
  while: `let rice = 10\nlet days = 0\nwhile (rice > 0) {\n  rice = rice - 4\n  days++\n}\nconsole.log(days)`,
  lab: `// A multiplication table. Change n and run it.\nconst n = 7\nfor (let i = 1; i <= 10; i++) {\n  console.log(\`\${n} × \${i} = \${n * i}\`)\n}`,
}
const ord = [240, 410, 380]
const till = (v: number) => ({ till: { k: 'crate' as const, x: 470, y: 70, value: '₹' + v, kind: 'total', w: 130, h: 70, size: 22, fill: C.ochreSoft } })
const box = (i: number, x: number) => ({ [`o${i}`]: { k: 'crate' as const, x, y: 200, value: '₹' + ord[i], w: 90, h: 60, size: 18, fill: C.paper } })

const belt = framesPicture(
  beats(
    { ...box(0, 40), ...box(1, 140), ...box(2, 240), ...till(0), ...cap('three orders on the belt') },
    { o0: { x: 480, fill: C.sageSoft }, amt: { k: 'tag', x: 490, y: 180, text: 'amount' }, ...cap('for…of hands each one over in turn') },
    { o0: null, ...till(240) },
    { o1: { x: 480, fill: C.sageSoft } },
    { o1: null, ...till(650) },
    { o2: { x: 480, fill: C.sageSoft } },
    { o2: null, amt: null, ...till(1030), ...cap('none left: the loop ends', C.ink2) },
  ),
  'Orders ride a belt to a till that adds each one',
  <Belt x={20} y={265} w={600} />,
)

const tables = framesPicture(
  beats(
    { i: { k: 'crate', x: 60, y: 140, value: '1', kind: 'let i = 1', w: 120, h: 80, size: 30, fill: C.blueSoft }, ...cap('start at 1') },
    { t1: { k: 'token', x: 300, y: 120, r: 34, label: 'T1', fill: C.sageSoft }, ...cap('i <= 3? yes: run the body') },
    { i: { value: '2', kind: 'i++' }, t2: { k: 'token', x: 400, y: 120, r: 34, label: 'T2', fill: C.sageSoft }, ...cap('i++ adds one, test again') },
    { i: { value: '3' }, t3: { k: 'token', x: 500, y: 120, r: 34, label: 'T3', fill: C.sageSoft } },
    { i: { value: '4', fill: C.redSoft }, ...cap('i <= 3? no: stop', C.red) },
  ),
  'A counter from 1 to 3 readies three tables',
)

const rice = framesPicture(
  beats(
    { s: { k: 'crate', x: 80, y: 120, value: '10 kg', kind: 'rice', w: 150, h: 100, size: 26, fill: C.ochreSoft }, d: { k: 'crate', x: 400, y: 130, value: '0', kind: 'days', w: 120, h: 80, size: 28, fill: C.paper }, ...cap('a sack of rice') },
    { s: { value: '6 kg' }, d: { value: '1' }, ...cap('rice > 0? cook 4 kg') },
    { s: { value: '2 kg' }, d: { value: '2' } },
    { s: { value: '−2 kg', fill: C.redSoft }, d: { value: '3' }, ...cap('again, even if it’s nearly empty') },
    { ...cap('rice > 0? no: the loop stops after 3 days', C.ink2) },
  ),
  'A sack of rice used up over three days',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>sum(prices)</code> that adds up an array with a <code>for…of</code> loop.
      </>
    ),
    starter: `function sum(prices) {\n  let total = 0\n  \n  return total\n}\n`,
    tests: [
      { expr: 'sum([240, 410, 380])', expect: '1030' },
      { expr: 'sum([])', expect: '0' },
    ],
  },
  {
    kind: 'js',
    prompt: <>Log the numbers 5, 4, 3, 2, 1 on separate lines with a counting loop.</>,
    starter: `for (let i = 5; ...) {\n  console.log(i)\n}\n`,
    tests: [{ stdout: '5\n4\n3\n2\n1' }],
  },
  {
    kind: 'choose',
    prompt: 'How many times does this log?',
    code: `for (let i = 0; i < 3; i++) console.log(i)`,
    lang: 'js',
    options: ['2', '3', '4'],
    answer: 1,
    explain: 'i takes 0, 1 and 2. At 3 the test i < 3 fails.',
  },
]

export const checks = { snippets: S, practice, solutions: [`function sum(p) { let t = 0; for (const x of p) t += x; return t }`, `for (let i = 5; i >= 1; i--) console.log(i)`] }

export default function Loops() {
  return (
    <PictureLesson
      track="javascript"
      lesson="loops"
      scenes={[
        {
          title: 'One at a time',
          say: 'for…of runs the body once for each item in an array.',
          code: S.forof,
          beats: [
            { line: 1, note: 'Three orders.' },
            { line: 3, note: 'The first one arrives.' },
            { line: 4, note: 'Added: 240.' },
            { line: 3, note: 'Next.' },
            { line: 4, note: '650.' },
            { line: 3, note: 'Last.' },
            { line: 6, note: '1030.' },
          ],
          picture: belt,
          inside: runIt(S.forof),
          insideLabel: 'Run it',
        },
        {
          title: 'Counting',
          say: 'for (start; test; step) counts while the test holds.',
          code: S.count,
          beats: [
            { line: 1, note: 'i starts at 1.' },
            { line: 2, note: 'Table 1.' },
            { line: 1, note: 'i++: 2. Table 2.' },
            { line: 2, note: 'Table 3.' },
            { line: 1, note: 'i is 4: the test fails.' },
          ],
          picture: tables,
          inside: runIt(S.count),
          insideLabel: 'Run it',
        },
        {
          title: 'While it lasts',
          say: 'while repeats as long as its test is true.',
          code: S.while,
          beats: [
            { line: 1, note: '10 kg of rice.' },
            { line: 4, note: 'Day 1.' },
            { line: 4, note: 'Day 2.' },
            { line: 4, note: 'Day 3.' },
            { line: 7, note: 'Out of rice: 3 days.' },
          ],
          picture: rice,
          inside: runIt(S.while),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 3, q: 'Total so far is 240. After ₹410?', options: ['650', '410', '240410'], answer: 0 },
        1: { at: 3, q: 'Next i is 4. Does Table 4 get readied?', options: ['No', 'Yes'], answer: 0 },
        2: { at: 2, q: '2 kg left. Does the loop run again?', options: ['Yes', 'No'], answer: 0 },
      }}
      examples={[
        { where: 'Showing every product', code: 'for (const p of products) render(p)' },
        { where: 'Retrying a download', code: 'while (!done && tries < 3) …' },
        { where: 'Numbering pages', code: 'for (let p = 1; p <= pages; p++) …' },
      ]}
      lab={{ prompt: 'A multiplication table. Change n and run it.', node: <JsLab initial={S.lab} /> }}
      remember={['for (const x of list) { … } visits each item.', 'for (let i = 1; i <= n; i++) counts.', 'while (test) { … } repeats while true.']}
      practice={practice}
    />
  )
}
