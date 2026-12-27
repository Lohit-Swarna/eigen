import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './maps.out.json'
import S from './maps.snippets.json'

const inside = shows(out)
const menu = framesPicture(
  beats(
    { d: { k: 'crate', x: 40, y: 120, value: '60', kind: '"dosa"', w: 130, h: 80, size: 26 }, i: { k: 'crate', x: 190, y: 120, value: '40', kind: '"idli"', w: 130, h: 80, size: 26 }, ...cap('a map: name → price') },
    { v: { k: 'crate', x: 340, y: 120, value: '35', kind: '"vada"', w: 130, h: 80, size: 26, fill: C.sageSoft }, ...cap('menu["vada"] = 35 adds a key') },
    { p: { k: 'crate', x: 490, y: 120, value: '?', kind: '"pizza"', w: 130, h: 80, size: 26, fill: C.paper3 }, b: { k: 'bubble', x: 555, y: 280, text: '0 false' }, ...cap('a missing key gives the zero value. ok tells you it wasn’t there', C.ink2) },
  ),
  'A menu map with a missing item',
)

const votes = ['Asha', 'Ravi', 'Asha', 'Meera', 'Asha', 'Ravi']
const lx: Record<string, number> = { Asha: 70, Ravi: 260, Meera: 450 }
const tally = (() => {
  const c: Record<string, number> = {}
  const patches = votes.map((v) => {
    c[v] = (c[v] ?? 0) + 1
    return { [`L${v}`]: { k: 'crate' as const, x: lx[v], y: 200, value: String(c[v]), kind: v, w: 120, h: 90, size: 30, fill: C.ochreSoft }, ...cap(`tally["${v}"]++`) }
  })
  return beats({ ...cap('six ballots, a map of counters') }, ...patches)
})()
const count = framesPicture(tally, 'Votes counted into a map by name')

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'm := map[string]int{}; m["x"]++. What is m["x"]?',
    options: ['1', 'A panic'],
    answer: 0,
    explain: 'A missing key reads as 0, so ++ makes it 1.',
  },
  {
    kind: 'choose',
    prompt: 'How do you tell "price is 0" from "not on the menu"?',
    options: ['price, ok := menu[k]', 'if menu[k] == nil'],
    answer: 0,
    explain: 'ok is false when the key is missing.',
  },
  {
    kind: 'choose',
    prompt: 'Ranging over a map gives keys in…',
    options: ['Insertion order', 'Alphabetical order', 'No fixed order'],
    answer: 2,
    explain: 'Go randomises map order; sort the keys when order matters.',
  },
]

export default function Maps() {
  return (
    <PictureLesson
      track="go"
      lesson="maps"
      scenes={[
        {
          title: 'Look up by name',
          say: 'A map stores a value under each key.',
          code: S.menu,
          beats: [
            { line: 6, note: 'A menu.' },
            { line: 7, note: 'Add vada.' },
            { line: 9, note: 'Look up pizza.' },
          ],
          picture: menu,
          inside: inside('menu'),
          insideLabel: 'Output',
        },
        {
          title: 'Counting',
          say: 'm[k]++ counts things, starting from zero.',
          code: S.count,
          beats: [{ line: 9, note: 'Six ballots.' }, ...votes.map((v) => ({ line: 12, note: `${v}.` }))],
          picture: count,
          inside: inside('count'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 1: { at: 3, q: 'Asha has 2. Next ballot is Meera. What changes?', options: ['A new counter for Meera at 1', 'Asha goes to 3'], answer: 0 } }}
      examples={[
        { where: 'A cache', code: 'cache[url] = page' },
        { where: 'Config', code: 'env := map[string]string{"PORT": "8080"}' },
        { where: 'Removing', code: 'delete(cart, "pen")' },
      ]}
      lab={{ prompt: 'Count words in a review. Try another review.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['m[k] = v to set, m[k] to read.', 'Missing keys read as zero; use v, ok :=.', 'Map order is random; sort keys to print.']}
      practice={practice}
    />
  )
}
