import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'

const S = {
  kinds: `const price = 249.5\nconst item = "Notebook"\nconst inStock = true\nconsole.log(typeof price, typeof item, typeof inStock)`,
  glue: `const qty = "5"\nconsole.log(qty + 1)\nconsole.log(Number(qty) + 1)\nconsole.log(qty * 2)`,
  template: `const item = "Notebook"\nconst price = 249.5\nconsole.log(\`\${item} costs ₹\${price.toFixed(2)}\`)`,
  lab: `// A shop's price tag. Change the values and run it.\nconst item = "Gel pen"\nconst price = 15\nconst qty = 4\nconsole.log(\`\${qty} × \${item} = ₹\${price * qty}\`)`,
}
const box = (x: number, v: string, kind: string, fill: string) => ({ k: 'crate' as const, x, y: 140, value: v, kind, w: 150, h: 80, size: 22, fill })

const kinds = framesPicture(
  beats(
    { a: box(40, '249.5', 'number', C.blueSoft), ...cap('a number: no quotes') },
    { b: box(245, '"Notebook"', 'string', C.ochreSoft), ...cap('a string: text in quotes') },
    { c: box(450, 'true', 'boolean', C.sageSoft), ...cap('a boolean: true or false') },
    { t: { k: 'bubble', x: 320, y: 320, text: 'number string boolean' }, ...cap('typeof tells you the kind', C.ink2) },
  ),
  'Three kinds of value: a number, a string and a boolean',
)

const glue = framesPicture(
  beats(
    { q: box(60, '"5"', 'string', C.ochreSoft), ...cap('a quantity typed into a form arrives as text') },
    { p: { k: 'crate', x: 260, y: 140, value: '"51"', kind: '"5" + 1', w: 140, h: 80, size: 24, fill: C.redSoft }, ...cap('+ with text glues: "5" + 1 is "51"', C.red) },
    { n: { k: 'crate', x: 440, y: 140, value: '6', kind: 'Number("5") + 1', w: 160, h: 80, size: 24, fill: C.sageSoft }, ...cap('turn it into a number first, then add', C.sage) },
    { m: { k: 'text', x: 320, y: 300, text: '"5" * 2 → 10  (only + glues)', mono: true, size: 16, c: C.ink2 }, ...cap('') },
  ),
  'Text plus a number glues them together; converting first gives the sum',
)

const tag = framesPicture(
  beats(
    { t: { k: 'crate', x: 120, y: 120, value: '`${item} costs ₹${price}`', kind: 'a template, in backticks', w: 400, h: 70, size: 16, fill: C.paper }, ...cap('backticks make a template with holes') },
    { i: { k: 'crate', x: 120, y: 240, value: 'Notebook', kind: 'item', w: 150, h: 60, size: 18, fill: C.ochreSoft }, p: { k: 'crate', x: 370, y: 240, value: '249.50', kind: 'price.toFixed(2)', w: 150, h: 60, size: 18, fill: C.blueSoft }, ...cap('each ${…} hole is filled in') },
    { i: { x: 140, y: 125, w: 120, h: 60 }, p: { x: 370, y: 125, w: 120, h: 60 }, out: { k: 'bubble', x: 320, y: 300, text: 'Notebook costs ₹249.50' }, ...cap('a price tag, ready to show', C.ink2) },
  ),
  'Values drop into the holes of a template string',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        <code>age</code> arrives as the text <code>"21"</code>. Make <code>nextYear</code> the number 22.
      </>
    ),
    starter: `const age = "21"\nconst nextYear = \n`,
    tests: [{ expr: 'nextYear', expect: '22' }],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Using a template literal, log exactly <code>Asha has 3 tickets</code> from <code>name</code> and <code>n</code>.
      </>
    ),
    starter: `const name = "Asha"\nconst n = 3\n`,
    tests: [{ stdout: 'Asha has 3 tickets' }],
  },
  {
    kind: 'choose',
    prompt: 'What does this log?',
    code: `console.log("2" + 2)`,
    lang: 'js',
    options: ['4', '"22"', '22'],
    answer: 2,
    explain: '+ with a string glues text, so "2" + 2 is the text 22.',
  },
]

export const checks = { snippets: S, practice, solutions: [`const age = "21"\nconst nextYear = Number(age) + 1`, 'const name = "Asha"\nconst n = 3\nconsole.log(`${name} has ${n} tickets`)'] }

export default function ValuesAndTypes() {
  return (
    <PictureLesson
      track="javascript"
      lesson="values-and-types"
      scenes={[
        {
          title: 'Kinds of value',
          say: 'Numbers, strings and booleans are the everyday values. typeof names the kind.',
          code: S.kinds,
          beats: [
            { line: 1, note: 'A number.' },
            { line: 2, note: 'A string: text in quotes.' },
            { line: 3, note: 'A boolean: true or false.' },
            { line: 4, note: 'typeof tells them apart.' },
          ],
          picture: kinds,
          inside: runIt(S.kinds),
          insideLabel: 'Run it',
        },
        {
          title: 'The "5" + 1 trap',
          say: 'With text, + glues instead of adding. Convert with Number() first.',
          code: S.glue,
          beats: [
            { line: 1, note: 'A quantity from a form: text.' },
            { line: 2, note: 'Glued: "51".' },
            { line: 3, note: 'Converted, then added: 6.' },
            { line: 4, note: '* converts for you; only + glues.' },
          ],
          picture: glue,
          inside: runIt(S.glue),
          insideLabel: 'Run it',
        },
        {
          title: 'Fill in a template',
          say: 'Backtick strings fill ${…} holes with values.',
          code: S.template,
          beats: [
            { line: 3, note: 'A template with two holes.' },
            { line: 3, note: 'The values.' },
            { line: 3, note: 'Filled in.' },
          ],
          picture: tag,
          inside: runIt(S.template),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 0, q: 'What is typeof "Notebook"?', options: ['string', 'number', 'text'], answer: 0 },
        1: { at: 0, q: 'What is "5" + 1?', options: ['6', '"51"'], answer: 1 },
        2: { at: 1, q: 'What gets logged?', options: ['Notebook costs ₹249.50', '${item} costs ₹${price}'], answer: 0 },
      }}
      examples={[
        { where: 'A greeting on a site', code: 'header.textContent = `Hi, ${user.name}`' },
        { where: 'Reading a form field', code: 'const qty = Number(input.value)' },
        { where: 'A dark mode switch', code: 'let dark = false' },
      ]}
      lab={{ prompt: 'A shop’s price tag. Change the values and run it.', node: <JsLab initial={S.lab} /> }}
      remember={['number, string ("…"), boolean (true/false).', '+ with a string glues; use Number() to add.', '`…${x}…` fills values into text.']}
      practice={practice}
    />
  )
}
