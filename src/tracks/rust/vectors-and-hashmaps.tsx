import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './vectors-and-hashmaps.out.json'
import S from './vectors-and-hashmaps.snippets.json'

const inside = shows(out)
const song = (id: string, x: number, v: string, fill: string = C.paper) => ({ [id]: { k: 'crate' as const, x, y: 150, value: v, w: 150, h: 64, size: 15, fill } })

const vec = framesPicture(
  beats(
    { ...song('a', 40, 'Kesariya'), ...song('b', 200, 'Ilahi'), ...cap('a Vec: a list that can grow') },
    { ...song('c', 360, 'Kun Faya Kun', C.sageSoft), ...cap('push adds to the end') },
    { a: { y: 290, fill: C.ochreSoft }, b: { x: 40 }, c: { x: 200, fill: C.paper }, ...cap('remove(0) takes the first; the rest shift up', C.ink2) },
  ),
  'A song queue growing and playing',
)

const votes = ['Asha', 'Ravi', 'Asha', 'Meera', 'Asha', 'Ravi']
const lx: Record<string, number> = { Asha: 70, Ravi: 260, Meera: 450 }
const tally = (() => {
  const c: Record<string, number> = {}
  const patches = votes.map((v) => {
    c[v] = (c[v] ?? 0) + 1
    return { [`L${v}`]: { k: 'crate' as const, x: lx[v], y: 200, value: String(c[v]), kind: v, w: 120, h: 90, size: 30, fill: C.ochreSoft }, ...cap(`entry("${v}").or_insert(0) += 1`) }
  })
  return beats({ ...cap('six ballots, a HashMap of lockers') }, ...patches)
})()
const count = framesPicture(tally, 'Votes counted into lockers by name')

const menu = framesPicture(
  beats(
    { d: { k: 'crate', x: 80, y: 120, value: '60', kind: '"dosa"', w: 140, h: 80, size: 26, fill: C.paper }, i: { k: 'crate', x: 260, y: 120, value: '40', kind: '"idli"', w: 140, h: 80, size: 26, fill: C.paper }, ...cap('a menu: name → price') },
    { d: { fill: C.sageSoft }, a: { k: 'bubble', x: 150, y: 270, text: 'get("dosa") → Some(60)' }, ...cap('get hands back an Option…') },
    { p: { k: 'crate', x: 440, y: 120, value: '?', kind: '"pizza"', w: 140, h: 80, size: 26, fill: C.paper3 }, b: { k: 'bubble', x: 510, y: 270, text: 'None' }, ...cap('…because the key might not be there', C.ink2) },
  ),
  'Looking up prices in a menu map',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'let mut v = vec![1, 2, 3]; v.push(4); what is v.len()?',
    options: ['3', '4'],
    answer: 1,
    explain: 'push adds one item to the end.',
  },
  {
    kind: 'choose',
    prompt: 'menu.get("pizza") when there’s no pizza:',
    options: ['Crashes', 'None', '0'],
    answer: 1,
    explain: 'get returns an Option, so a missing key is None, never a crash.',
  },
  {
    kind: 'choose',
    prompt: 'What does *tally.entry(name).or_insert(0) += 1 do?',
    options: ['Adds 1 to name’s count, starting it at 0 if new', 'Resets the count to 1'],
    answer: 0,
    explain: 'entry finds or makes the slot; or_insert gives a starting value.',
  },
]

export default function VectorsAndHashmaps() {
  return (
    <PictureLesson
      track="rust"
      lesson="vectors-and-hashmaps"
      scenes={[
        {
          title: 'A list that grows',
          say: 'Vec is a growable list: push, remove, index and len.',
          code: S.vec,
          beats: [
            { line: 2, note: 'Two songs.' },
            { line: 3, note: 'One more.' },
            { line: 4, note: 'Play the first.' },
          ],
          picture: vec,
          inside: inside('vec'),
          insideLabel: 'Output',
        },
        {
          title: 'Counting with a map',
          say: 'A HashMap stores a value under each key. entry().or_insert() counts things.',
          code: S.count,
          beats: [{ line: 4, note: 'Six ballots.' }, ...votes.map((v) => ({ line: 7, note: `${v}.` }))],
          picture: count,
          inside: inside('count'),
          insideLabel: 'Output',
        },
        {
          title: 'Look up by name',
          say: 'map.get(key) returns Some(value) or None.',
          code: S.get,
          beats: [
            { line: 5, note: 'A menu.' },
            { line: 7, note: 'dosa: Some(60).' },
            { line: 7, note: 'pizza: None.' },
          ],
          picture: menu,
          inside: inside('get'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 1: { at: 4, q: 'Asha’s locker shows 2. The next ballot is Meera. What changes?', options: ['A new Meera locker with 1', 'Asha goes to 3'], answer: 0 } }}
      examples={[
        { where: 'A chat history', code: 'let mut messages: Vec<Message> = Vec::new();' },
        { where: 'A cache', code: 'cache.insert(url, page);' },
        { where: 'Word counts', code: '*counts.entry(word).or_insert(0) += 1;' },
      ]}
      lab={{ prompt: 'Count the words in a review, and print the top word.', node: <NativeLab code={S.lab} out={out.lab} lang="rust" /> }}
      remember={['Vec: push, remove, v[i], len.', 'HashMap: insert, get (an Option).', 'entry(k).or_insert(0) for counting.']}
      practice={practice}
    />
  )
}
