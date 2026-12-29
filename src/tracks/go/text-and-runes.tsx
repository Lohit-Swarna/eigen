import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './text-and-runes.out.json'
import S from './text-and-runes.snippets.json'

const inside = shows(out)

type Cell = { k: 'cell'; x: number; y: number; w: number; h: number; value: string; fill?: string; size?: number; head?: boolean }
const cell = (x: number, y: number, w: number, value: string, fill: string = C.paper, size = 15, h = 44): Cell => ({ k: 'cell', x, y, w, h, value, fill, size })
const text = (x: number, y: number, t: string, c: string = C.ink2, size = 14) => ({ k: 'text' as const, x, y, text: t, c, size })

/** café: four letters, five bytes. */
const CAFE = [
  ['c', ['63']],
  ['a', ['61']],
  ['f', ['66']],
  ['é', ['c3', 'a9']],
] as const
const cafe = (() => {
  const W = 70
  const letters: Record<string, Cell> = {}
  const bytes: Record<string, Cell> = {}
  let x = 145
  CAFE.forEach(([l, bs], i) => {
    letters[`l${i}`] = cell(x, 80, W * bs.length, l, i === 3 ? C.ochreSoft : C.paper, 30, 70)
    bs.forEach((b, j) => (bytes[`b${i}${j}`] = cell(x + W * j, 210, W, b, i === 3 ? C.redSoft : C.paper3, 18)))
    x += W * bs.length
  })
  return framesPicture(
    beats(
      { ...letters, ...cap('you see four letters') },
      { ...bytes, n: text(320, 300, 'len(s) = 5', C.red, 18), ...cap('Go stores the bytes. é takes two of them') },
      { idx: text(320, 335, 's[3] is c3: half of é, not the letter', C.ink2, 15), ...cap('s[i] gives you one byte, not one letter', C.ink2) },
    ),
    'The word café as four letters over five bytes',
  )
})()

/** தமிழ்: 15 bytes, 5 runes, 3 letters as people read them. */
const TAMIL = ['த', 'ம', 'ி', 'ழ', '்']
const tamil = (() => {
  const B = 34
  const x0 = 320 - (B * 15) / 2
  const bytes: Record<string, Cell> = {}
  for (let i = 0; i < 15; i++) bytes[`b${i}`] = cell(x0 + i * B, 60, B, '', i % 3 === 0 ? C.paper3 : C.paper, 11, 30)
  const runes: Record<string, Cell> = {}
  TAMIL.forEach((r, i) => (runes[`r${i}`] = cell(x0 + i * 3 * B, 120, 3 * B, r === 'ி' || r === '்' ? '◌' + r : r, C.blueSoft, 26, 64)))
  const idx = Object.fromEntries(TAMIL.map((_, i) => [`i${i}`, text(x0 + i * 3 * B + 1.5 * B, 210, `i = ${i * 3}`, C.ink3, 13)]))
  const seen = [
    ['த', 0, 1],
    ['மி', 1, 2],
    ['ழ்', 3, 2],
  ] as const
  const letters = Object.fromEntries(seen.map(([l, a, n], i) => [`s${i}`, cell(x0 + a * 3 * B, 250, n * 3 * B, l, C.ochreSoft, 30, 70)]))
  return framesPicture(
    beats(
      { name: text(320, 150, 'தமிழ்', C.ink, 44), ...cap('a name in Tamil') },
      { name: text(320, 260, 'தமிழ்', C.ink3, 30), ...bytes, n: text(320, 115, '15 bytes', C.red, 15), ...cap('len(name) counts bytes: 15') },
      { name: null, n: null, ...bytes, ...runes, ...idx, ...cap('range walks runes, one code point each. i jumps by 3') },
      { ...letters, ...cap('people read 3 letters: a vowel sign leans on its letter', C.ink2) },
    ),
    'A Tamil word as bytes, runes and the letters people see',
  )
})()

/** A badge printer that cuts by bytes, then by runes. */
const VAN = ['வ', 'ண', 'க', '்']
const badge = (() => {
  const B = 44
  const x0 = 90
  const bytes: Record<string, Cell> = {}
  for (let i = 0; i < 12; i++) bytes[`b${i}`] = cell(x0 + i * B, 70, B, i === 0 ? 'e0' : i === 3 ? 'e0' : '', i < 4 ? C.paper3 : C.paper, 12, 34)
  const runes = Object.fromEntries(VAN.map((r, i) => [`r${i}`, cell(x0 + i * 3 * B, 130, 3 * B, r === '்' ? '◌்' : r, C.blueSoft, 26, 60)]))
  const cut = { k: 'arrow' as const, x1: x0 + 4 * B, y1: 40, x2: x0 + 4 * B, y2: 210, c: C.red }
  return framesPicture(
    beats(
      { ...bytes, ...runes, ...cap('the badge has room for 4. The name starts வணக்…') },
      {
        ...bytes,
        ...runes,
        cut,
        bad: text(320, 270, 'name[:4] = "வ\\xe0"', C.red, 18),
        hot: cell(x0 + 3 * B, 70, B, 'e0', C.redSoft, 12, 34),
        ...cap('cutting at byte 4 splits ண in half. The badge prints junk'),
      },
      {
        bad: null,
        hot: null,
        cut: { ...cut, x1: x0 + 6 * B, x2: x0 + 6 * B, c: C.sage },
        good: text(320, 270, 'string([]rune(name)[:2]) = "வண"', C.sage, 18),
        ...cap('cut on a rune boundary and every letter stays whole', C.sage),
      },
    ),
    'Cutting a Tamil name by bytes and by runes',
  )
})()

const practice: PracticeItem[] = [
  { kind: 'choose', prompt: 'What does len("dosa") print?', options: ['4', '8'], answer: 0, explain: 'Plain English letters are one byte each.' },
  { kind: 'choose', prompt: 'What does len("é") print?', options: ['1', '2'], answer: 1, explain: 'é is one rune stored in two bytes.' },
  {
    kind: 'choose',
    prompt: 'for i, r := range "நன்றி" { … }. What is i?',
    options: ['The byte where each rune starts', 'The letter number: 0, 1, 2…'],
    answer: 0,
    explain: 'range steps rune by rune, and i is the byte offset.',
  },
  {
    kind: 'choose',
    prompt: 'Which keeps the first 3 runes of name without breaking one?',
    options: ['name[:3]', 'string([]rune(name)[:3])'],
    answer: 1,
    explain: 'Slicing a string cuts bytes. Convert to []rune to cut runes.',
  },
]

export default function TextAndRunes() {
  return (
    <PictureLesson
      track="go"
      lesson="text-and-runes"
      scenes={[
        {
          title: 'Letters are bytes',
          say: 'A Go string is a row of bytes. Some letters need more than one.',
          code: S.bytes,
          beats: [
            { line: 6, note: 'Four letters.' },
            { line: 7, note: 'Five bytes.' },
            { line: 9, note: 'One byte at a time.' },
          ],
          picture: cafe,
          inside: inside('bytes'),
          insideLabel: 'Output',
        },
        {
          title: 'Runes',
          say: 'range reads one rune at a time: a whole code point, however many bytes it takes.',
          code: S.runes,
          beats: [
            { line: 9, note: 'A Tamil name.' },
            { line: 10, note: '15 bytes, 5 runes.' },
            { line: 11, note: 'Rune by rune.' },
            { line: 12, note: 'What people read.' },
          ],
          picture: tamil,
          inside: inside('runes'),
          insideLabel: 'Output',
        },
        {
          title: 'The badge printer',
          say: 'Cut a string by bytes and you can break a letter. Cut by runes instead.',
          code: S.cut,
          beats: [
            { line: 6, note: 'A greeting.' },
            { line: 7, note: 'Cut at byte 4.' },
            { line: 9, note: 'Cut at rune 2.' },
          ],
          picture: badge,
          inside: inside('cut'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{
        0: { at: 0, q: 'How many bytes is "café"?', options: ['4', '5'], answer: 1 },
        1: { at: 0, q: 'தமிழ் has 5 runes. What does len(name) print?', options: ['5', '15'], answer: 1 },
        2: { at: 0, q: 'The printer keeps the first 4 bytes. What happens?', options: ['It shows வண', 'It prints half a letter'], answer: 1 },
      }}
      examples={[
        { where: 'Counting letters', code: 'utf8.RuneCountInString(s)' },
        { where: 'Usernames', code: 'trim to 20 runes, not 20 bytes' },
        { where: 'A single letter', code: "r := 'ம'  // a rune is an int32" },
      ]}
      lab={{ prompt: 'A badge that keeps 6 runes. Try your own name, or change 6.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['A string is bytes; len counts bytes.', 'range gives runes and their byte offsets.', 'Cut text with []rune, never by byte index.']}
      practice={practice}
    />
  )
}
