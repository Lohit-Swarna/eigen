import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'
import { objectsPlay } from './objects.play'

const S = {
  card: `const contact = { name: "Asha", phone: "98410 22113", city: "Chennai" }\nconsole.log(contact.name)\ncontact.city = "Pune"\ncontact.email = "asha@mail.com"\nconsole.log(contact)`,
  nested: `const order = {\n  id: 101,\n  customer: { name: "Ravi", area: "Adyar" },\n  items: ["dosa", "coffee"],\n}\nconsole.log(order.customer.area, order.items[1])`,
  unpack: `const user = { name: "Meera", age: 21, city: "Pune" }\nconst { name, city } = user\nconsole.log(\`\${name} from \${city}\`)`,
  lab: `// A contact card. Add a field, change one, and log it.\nconst contact = { name: "Asha", phone: "98410 22113" }\ncontact.city = "Chennai"\nconsole.log(contact)\nconsole.log(Object.keys(contact))`,
}
const drawer = (i: number, label: string, value: string, fill: string = C.paper) => ({ [`d${i}`]: { k: 'crate' as const, x: 160, y: 50 + i * 75, value, kind: label, w: 320, h: 56, size: 17, fill } })

const card = framesPicture(
  beats(
    { ...drawer(0, 'name', '"Asha"'), ...drawer(1, 'phone', '"98410 22113"'), ...drawer(2, 'city', '"Chennai"'), ...cap('an object: labelled drawers') },
    { d0: { fill: C.blueSoft }, ...cap('contact.name opens the drawer called name') },
    { d0: { fill: C.paper }, d2: { value: '"Pune"', fill: C.ochreSoft }, ...cap('assigning changes what’s inside') },
    { d2: { fill: C.paper }, ...drawer(3, 'email', '"asha@mail.com"', C.sageSoft), ...cap('assigning a new label adds a drawer', C.sage) },
  ),
  'A contact card drawn as labelled drawers',
)

const nested = framesPicture(
  beats(
    { o: { k: 'rect', x: 40, y: 40, w: 560, h: 300 }, id: { k: 'crate', x: 70, y: 70, value: '101', kind: 'id', w: 120, h: 56, size: 18 }, ...cap('an order') },
    { c: { k: 'rect', x: 230, y: 70, w: 340, h: 120, fill: C.blueSoft }, cn: { k: 'crate', x: 250, y: 95, value: '"Ravi"', kind: 'name', w: 140, h: 50, size: 16 }, ca: { k: 'crate', x: 410, y: 95, value: '"Adyar"', kind: 'area', w: 140, h: 50, size: 16 }, cl: { k: 'text', x: 400, y: 64, text: 'customer', mono: true, size: 13 }, ...cap('a drawer can hold another object…') },
    { i0: { k: 'crate', x: 230, y: 240, value: '"dosa"', kind: '0', w: 150, h: 50, size: 16 }, i1: { k: 'crate', x: 400, y: 240, value: '"coffee"', kind: '1', w: 150, h: 50, size: 16 }, il: { k: 'text', x: 400, y: 232, text: 'items', mono: true, size: 13 }, ...cap('…or an array') },
    { ca: { fill: C.sageSoft }, i1: { fill: C.sageSoft }, ...cap('order.customer.area and order.items[1]: follow the path', C.sage) },
  ),
  'An order holding a customer object and an array of items',
)

const unpack = framesPicture(
  beats(
    { ...drawer(0, 'name', '"Meera"'), ...drawer(1, 'age', '21'), ...drawer(2, 'city', '"Pune"'), ...cap('a user object') },
    { d0: { x: 40, y: 280, w: 200, fill: C.ochreSoft }, d2: { x: 400, y: 280, w: 200, fill: C.ochreSoft }, ...cap('{ name, city } = user: take two drawers out as variables') },
    { out: { k: 'bubble', x: 320, y: 230, text: 'Meera from Pune' }, ...cap('', C.ink2) },
  ),
  'Two fields lifted out of an object into their own variables',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Make <code>book</code> with <code>title</code> "Wings of Fire" and <code>copies</code> 3, then add a field <code>author</code> set to "Kalam".
      </>
    ),
    starter: `const book = {}\n`,
    tests: [{ expr: 'book', expect: '({ title: "Wings of Fire", copies: 3, author: "Kalam" })' }],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>cityOf(order)</code> that returns <code>order.customer.area</code>.
      </>
    ),
    starter: `function cityOf(order) {\n  \n}\n`,
    tests: [{ expr: 'cityOf({ customer: { area: "Adyar" } })', expect: '"Adyar"' }],
  },
  {
    kind: 'choose',
    prompt: 'What is user.phone if user has no phone field?',
    options: ['An error', 'undefined', '""'],
    answer: 1,
    explain: 'A missing drawer reads as undefined. Reading a field of undefined is what errors.',
  },
]

export const checks = { snippets: S, practice, solutions: [`const book = { title: "Wings of Fire", copies: 3 }\nbook.author = "Kalam"`, `function cityOf(o) { return o.customer.area }`] }

export default function Objects() {
  return (
    <PictureLesson
      track="javascript"
      lesson="objects"
      scenes={[
        {
          title: 'Labelled drawers',
          say: 'An object stores values under names. Read and write them with a dot.',
          code: S.card,
          beats: [
            { line: 1, note: 'A contact card.' },
            { line: 2, note: 'Read a drawer.' },
            { line: 3, note: 'Change one.' },
            { line: 4, note: 'Add one.' },
          ],
          picture: card,
          inside: runIt(S.card),
          insideLabel: 'Run it',
        },
        {
          title: 'Objects inside objects',
          say: 'Drawers can hold objects and arrays. Follow the path with dots and brackets.',
          code: S.nested,
          beats: [
            { line: 2, note: 'An order with an id.' },
            { line: 3, note: 'A customer object inside.' },
            { line: 4, note: 'An array of items.' },
            { line: 6, note: 'Follow the path.' },
          ],
          picture: nested,
          inside: runIt(S.nested),
          insideLabel: 'Run it',
        },
        {
          title: 'Take fields out',
          say: 'const { a, b } = obj pulls fields out into variables of the same name.',
          code: S.unpack,
          beats: [
            { line: 1, note: 'A user.' },
            { line: 2, note: 'Take name and city out.' },
            { line: 3, note: 'Use them.' },
          ],
          picture: unpack,
          inside: runIt(S.unpack),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 2, q: 'contact.email = "…" when there is no email drawer…', options: ['Adds the drawer', 'Is an error'], answer: 0 },
        1: { at: 2, q: 'order.items[1] is…', options: ['"coffee"', '"dosa"'], answer: 0 },
      }}
      play={{
        title: "Fill in a profile",
        prompt: "Your JavaScript runs as you type. An object is drawn as key → value rows.",
        count: 3,
        node: objectsPlay,
      }}
      examples={[
        { where: 'A logged-in user', code: 'const user = { id: 7, name: "Asha", plan: "pro" }' },
        { where: 'Settings', code: 'settings.theme = "dark"' },
        { where: 'Reading API data', code: 'const { title, price } = product' },
      ]}
      lab={{ prompt: 'A contact card. Add a field, change one, and log it.', node: <JsLab initial={S.lab} /> }}
      remember={['{ key: value } is an object; obj.key reads it.', 'Assigning a new key adds it.', 'const { a, b } = obj takes fields out.']}
      practice={practice}
    />
  )
}
