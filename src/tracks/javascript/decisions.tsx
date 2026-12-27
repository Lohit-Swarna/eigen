import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'

const S = {
  ifelse: `const total = 640\nlet delivery\nif (total >= 500) {\n  delivery = 0\n} else if (total >= 200) {\n  delivery = 30\n} else {\n  delivery = 50\n}\nconsole.log(delivery)`,
  equal: `console.log(5 == "5")\nconsole.log(5 === "5")\nconsole.log(5 === 5)`,
  ternary: `const stock = 0\nconst label = stock > 0 ? "Add to cart" : "Sold out"\nconsole.log(label)`,
  lab: `// Delivery charges for a food app. Try different totals.\nconst total = 180\nconst member = true\nlet fee = total >= 500 ? 0 : 40\nif (member) fee = 0\nconsole.log(\`Delivery: ₹\${fee}\`)`,
}
const gate = (x: number, text: string) => ({ k: 'crate' as const, x, y: 80, value: text, w: 170, h: 54, size: 15, fill: C.paper })

const fee = framesPicture(
  beats(
    { g1: gate(30, 'total ≥ 500 → ₹0'), g2: gate(235, 'total ≥ 200 → ₹30'), g3: gate(440, 'else → ₹50'), bag: { k: 'token', x: 115, y: 230, r: 34, label: '₹640', size: 13, fill: C.ochreSoft }, ...cap('three rules, checked left to right') },
    { g1: { fill: C.sageSoft }, ...cap('640 ≥ 500? Yes') },
    { out: { k: 'bubble', x: 115, y: 320, text: 'free delivery' }, ...cap('the first rule that passes wins; the rest are skipped', C.sage) },
  ),
  'An order of 640 rupees passes the first rule and gets free delivery',
)

const eq = framesPicture(
  beats(
    { a: { k: 'crate', x: 120, y: 130, value: '5', kind: 'number', w: 120, h: 80, size: 28, fill: C.blueSoft }, b: { k: 'crate', x: 400, y: 130, value: '"5"', kind: 'string', w: 120, h: 80, size: 28, fill: C.ochreSoft }, ...cap('a number and a string') },
    { m: { k: 'text', x: 320, y: 175, text: '== true', mono: true, size: 20, c: C.ochre }, ...cap('== converts first, so they “match”') },
    { m: { text: '=== false', c: C.sage }, ...cap('=== also checks the kind: use === always', C.sage) },
  ),
  'Loose and strict equality between 5 and the text 5',
)

const tern = framesPicture(
  beats(
    { s: { k: 'crate', x: 60, y: 140, value: '0', kind: 'stock', w: 120, h: 80, size: 28, fill: C.paper }, ...cap('stock > 0 ? … : …') },
    { y: { k: 'crate', x: 300, y: 60, value: '"Add to cart"', kind: 'if true', w: 260, h: 60, size: 16, fill: C.paper }, n: { k: 'crate', x: 300, y: 220, value: '"Sold out"', kind: 'if false', w: 260, h: 60, size: 16, fill: C.paper }, ...cap('two possible labels') },
    { n: { fill: C.redSoft }, out: { k: 'bubble', x: 430, y: 330, text: 'Sold out' }, ...cap('0 > 0 is false: the second one', C.red) },
  ),
  'A shop button chooses its label from the stock',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>grade(marks)</code>: <code>"A"</code> for 75 or more, <code>"B"</code> for 60 or more, otherwise <code>"C"</code>.
      </>
    ),
    starter: `function grade(marks) {\n  \n}\n`,
    tests: [
      { expr: 'grade(80)', expect: '"A"' },
      { expr: 'grade(60)', expect: '"B"' },
      { expr: 'grade(12)', expect: '"C"' },
    ],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Make <code>ticket</code> <code>"child"</code> when <code>age</code> is under 12, otherwise <code>"adult"</code>, in one line with <code>? :</code>.
      </>
    ),
    starter: `const age = 9\nconst ticket = \n`,
    tests: [{ expr: 'ticket', expect: '"child"' }],
  },
  {
    kind: 'choose',
    prompt: 'What does 0 === "0" give?',
    options: ['true', 'false'],
    answer: 1,
    explain: 'A number and a string are different kinds, and === checks the kind.',
  },
]

export const checks = { snippets: S, practice, solutions: [`function grade(m) { if (m >= 75) return "A"; if (m >= 60) return "B"; return "C" }`, `const age = 9\nconst ticket = age < 12 ? "child" : "adult"`] }

export default function Decisions() {
  return (
    <PictureLesson
      track="javascript"
      lesson="decisions"
      scenes={[
        {
          title: 'Rules for delivery',
          say: 'if / else if / else runs the first branch whose test is true.',
          code: S.ifelse,
          beats: [
            { line: 1, note: 'An order of ₹640.' },
            { line: 3, note: 'First rule: at least 500? Yes.' },
            { line: 10, note: 'Free delivery; the other rules never run.' },
          ],
          picture: fee,
          inside: runIt(S.ifelse),
          insideLabel: 'Run it',
        },
        {
          title: 'Three equals',
          say: '== converts before comparing; === doesn’t. Use ===.',
          code: S.equal,
          beats: [
            { line: 1, note: 'A number and a string.' },
            { line: 1, note: '== says equal.' },
            { line: 2, note: '=== says not.' },
          ],
          picture: eq,
          inside: runIt(S.equal),
          insideLabel: 'Run it',
        },
        {
          title: 'A one-line choice',
          say: 'test ? a : b picks a when the test is true, b when it’s false.',
          code: S.ternary,
          beats: [
            { line: 1, note: 'Stock is 0.' },
            { line: 2, note: 'Two labels to choose from.' },
            { line: 3, note: 'Sold out.' },
          ],
          picture: tern,
          inside: runIt(S.ternary),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 0, q: 'An order of ₹640. Delivery costs…', options: ['₹0', '₹30', '₹50'], answer: 0 },
        1: { at: 1, q: 'And 5 === "5"?', options: ['true', 'false'], answer: 1 },
        2: { at: 1, q: 'Stock is 0. Which label shows?', options: ['Sold out', 'Add to cart'], answer: 0 },
      }}
      examples={[
        { where: 'Showing a login button', code: 'if (!user) showLogin()' },
        { where: 'A discount badge', code: 'const badge = off > 0 ? `${off}% off` : ""' },
        { where: 'Form checks', code: 'if (password.length < 8) { warn() }' },
      ]}
      lab={{ prompt: 'Delivery charges for a food app. Try different totals and members.', node: <JsLab initial={S.lab} /> }}
      remember={['if / else if / else: the first true branch runs.', 'Use === and !==, not == and !=.', 'test ? a : b picks between two values.']}
      practice={practice}
    />
  )
}
