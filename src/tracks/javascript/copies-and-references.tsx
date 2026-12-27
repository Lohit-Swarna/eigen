import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'
import { copiesAndReferencesPlay } from './copies-and-references.play'

const S = {
  shared: `const a = ["milk"]\nconst b = a\nb.push("bread")\nconsole.log(a)`,
  spread: `const a = ["milk"]\nconst c = [...a]\nc.push("eggs")\nconsole.log(a, c)`,
  object: `const settings = { theme: "light", font: 14 }\nconst mine = { ...settings, theme: "dark" }\nconsole.log(settings.theme, mine.theme, mine.font)`,
  lab: `// Two shopping lists. Make one a real copy, then change it.\nconst home = ["rice", "dal"]\nconst party = home\nparty.push("cake")\nconsole.log("home:", home)\nconsole.log("party:", party)`,
}
const list = (items: string, fill: string = C.paper, x = 240) => ({ k: 'crate' as const, x, y: 170, value: items, kind: 'one list in memory', w: 200, h: 80, size: 16, fill })

const shared = framesPicture(
  beats(
    { L: list('["milk"]'), a: { k: 'tag', x: 250, y: 130, text: 'a' }, ...cap('one list, labelled a') },
    { b: { k: 'tag', x: 360, y: 130, text: 'b', c: C.blue }, ...cap('b = a adds a second label to the same list') },
    { L: { value: '["milk", "bread"]', fill: C.ochreSoft }, ...cap('push through b…') },
    { out: { k: 'bubble', x: 340, y: 300, text: 'a is ["milk", "bread"] too' }, ...cap('…changes the list a sees, because it’s the same one', C.ochre) },
  ),
  'Two labels on one shopping list',
)

const spread = framesPicture(
  beats(
    { L: list('["milk"]', C.paper, 80), a: { k: 'tag', x: 90, y: 130, text: 'a' }, ...cap('one list') },
    { C2: { ...list('["milk"]', C.blueSoft, 360), kind: 'a new list' }, c: { k: 'tag', x: 370, y: 130, text: 'c', c: C.blue }, ...cap('[...a] spreads the items into a new list') },
    { C2: { value: '["milk", "eggs"]', fill: C.ochreSoft }, ...cap('changing the copy leaves the original alone', C.sage) },
  ),
  'A real copy of a list, changed on its own',
)

const settings = framesPicture(
  beats(
    { s: { k: 'crate', x: 60, y: 130, value: 'theme: light · font: 14', kind: 'settings', w: 240, h: 80, size: 15, fill: C.paper }, ...cap('default settings') },
    { m: { k: 'crate', x: 360, y: 130, value: 'theme: light · font: 14', kind: 'mine: a copy', w: 240, h: 80, size: 15, fill: C.blueSoft }, ...cap('{ ...settings } copies every field') },
    { m: { value: 'theme: dark · font: 14', fill: C.ochreSoft }, ...cap('then theme: "dark" overrides one field', C.ochre) },
  ),
  'A user’s settings copied from the defaults with one change',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Make <code>copy</code> a real copy of <code>prices</code>, then push 99 onto <code>copy</code> only.
      </>
    ),
    starter: `const prices = [10, 20]\nconst copy = \n`,
    tests: [
      { expr: 'prices', expect: '[10, 20]' },
      { expr: 'copy', expect: '[10, 20, 99]' },
    ],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Make <code>updated</code>: a copy of <code>user</code> with <code>city</code> set to "Pune".
      </>
    ),
    starter: `const user = { name: "Asha", city: "Chennai" }\nconst updated = \n`,
    tests: [
      { expr: 'updated', expect: '({ name: "Asha", city: "Pune" })' },
      { expr: 'user.city', expect: '"Chennai"' },
    ],
  },
  {
    kind: 'choose',
    prompt: 'const b = a; b.push(1). Does a change?',
    options: ['Yes: a and b are labels on one array', 'No: b is a copy'],
    answer: 0,
    explain: 'Assigning an array or object copies the label, not the contents.',
  },
]

export const checks = { snippets: S, practice, solutions: [`const prices = [10, 20]\nconst copy = [...prices]\ncopy.push(99)`, `const user = { name: "Asha", city: "Chennai" }\nconst updated = { ...user, city: "Pune" }`] }

export default function CopiesAndReferences() {
  return (
    <PictureLesson
      track="javascript"
      lesson="copies-and-references"
      scenes={[
        {
          title: 'Two labels, one list',
          say: 'b = a doesn’t copy an array. Both labels point at the same one.',
          code: S.shared,
          beats: [
            { line: 1, note: 'One list.' },
            { line: 2, note: 'A second label.' },
            { line: 3, note: 'Change it through b.' },
            { line: 4, note: 'a sees it too.' },
          ],
          picture: shared,
          inside: runIt(S.shared),
          insideLabel: 'Run it',
        },
        {
          title: 'A real copy',
          say: '[...a] spreads the items into a brand-new array.',
          code: S.spread,
          beats: [
            { line: 1, note: 'One list.' },
            { line: 2, note: 'A new list with the same items.' },
            { line: 3, note: 'Change the copy only.' },
          ],
          picture: spread,
          inside: runIt(S.spread),
          insideLabel: 'Run it',
        },
        {
          title: 'Copy with changes',
          say: '{ ...obj, key: value } copies an object and overrides some fields.',
          code: S.object,
          beats: [
            { line: 1, note: 'The defaults.' },
            { line: 2, note: 'Copied…' },
            { line: 2, note: '…with dark mode.' },
          ],
          picture: settings,
          inside: runIt(S.object),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 2, q: 'What does console.log(a) show?', options: ['["milk", "bread"]', '["milk"]'], answer: 0 },
        1: { at: 2, q: 'And a?', options: ['["milk"]', '["milk", "eggs"]'], answer: 0 },
        2: { at: 1, q: 'Does settings.theme change too?', options: ['No, it stays light', 'Yes, it becomes dark'], answer: 0 },
      }}
      play={{
        title: "One cart or two?",
        prompt: "Your JavaScript runs as you type. Two names on one box means they share it.",
        count: 3,
        node: copiesAndReferencesPlay,
      }}
      examples={[
        { where: 'Updating app state in React', code: 'setUser({ ...user, name })' },
        { where: 'Adding to a list without changing it', code: 'const next = [...todos, newTodo]' },
        { where: 'Merging defaults', code: '{ ...defaults, ...userChoices }' },
      ]}
      lab={{ prompt: 'Two shopping lists. Make one a real copy, then change it.', node: <JsLab initial={S.lab} /> }}
      remember={['Assigning an array or object shares it.', '[...a] and { ...o } make real copies.', '{ ...o, key: v } copies and changes one field.']}
      practice={practice}
    />
  )
}
