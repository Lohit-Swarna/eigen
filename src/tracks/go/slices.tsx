import type { PracticeItem } from '../../components/Practice'
import { NativeLab } from '../../components/native/NativeRun'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, shows } from './common'
import out from './slices.out.json'
import S from './slices.snippets.json'

const inside = shows(out)
const song = (id: string, x: number, v: string, fill: string = C.paper) => ({ [id]: { k: 'crate' as const, x, y: 150, value: v, w: 160, h: 64, size: 15, fill } })

const grow = framesPicture(
  beats(
    { ...song('a', 40, 'Kesariya'), ...song('b', 220, 'Ilahi'), ...cap('a slice: a list you can grow') },
    { ...song('c', 400, 'Kun Faya Kun', C.sageSoft), ...cap('playlist = append(playlist, …)') },
    { a: { fill: C.blueSoft, kind: '[0]' }, c: { fill: C.blueSoft, kind: '[len-1]' }, ...cap('index from 0; the last is len-1', C.ink2) },
  ),
  'A playlist growing with append',
)

const R = [4, 6, 1, 0, 4, 6]
const balls = Object.assign({}, ...R.map((r, i) => ({ [`r${i}`]: { k: 'crate' as const, x: 30 + i * 100, y: 160, value: String(r), kind: String(i), w: 80, h: 70, size: 24 } })))
const win = framesPicture(
  beats(
    { ...balls, ...cap('six balls of an over') },
    { r0: { fill: C.blueSoft }, r1: { fill: C.blueSoft }, f: { k: 'rect', x: 22, y: 150, w: 196, h: 90, stroke: C.blue }, ...cap('runs[:2]: from the start up to 2 (not including)') },
    { r3: { fill: C.ochreSoft }, r4: { fill: C.ochreSoft }, r5: { fill: C.ochreSoft }, l: { k: 'rect', x: 322, y: 150, w: 296, h: 90, stroke: C.ochre }, ...cap('runs[3:]: from 3 to the end. Both are windows, not copies', C.ink2) },
  ),
  'Two windows onto one over of cricket',
)

const share = framesPicture(
  beats(
    { s0: { k: 'crate', x: 60, y: 200, value: 'A1', w: 110, h: 60, size: 20 }, s1: { k: 'crate', x: 190, y: 200, value: 'A2', w: 110, h: 60, size: 20 }, s2: { k: 'crate', x: 320, y: 200, value: 'A3', w: 110, h: 60, size: 20 }, s3: { k: 'crate', x: 450, y: 200, value: 'A4', w: 110, h: 60, size: 20 }, t: { k: 'text', x: 80, y: 290, text: 'seats', size: 14, c: C.ink3, anchor: 'start' }, ...cap('one row of seats') },
    { w: { k: 'rect', x: 50, y: 190, w: 260, h: 80, stroke: C.blue }, fl: { k: 'text', x: 60, y: 175, text: 'front := seats[:2]', size: 14, mono: true, c: C.blue, anchor: 'start' }, ...cap('front looks at the same seats') },
    { s0: { value: 'XX', fill: C.redSoft }, ...cap('change front[0] and seats[0] changes too', C.red) },
  ),
  'A slice window sharing seats with the full row',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'nums := []int{1, 2, 3}; nums = append(nums, 4); len(nums)?',
    options: ['3', '4'],
    answer: 1,
    explain: 'append adds one and gives back the longer slice.',
  },
  {
    kind: 'choose',
    prompt: 'a := []int{1, 2, 3}; b := a[:2]; b[1] = 9. What is a?',
    options: ['[1 2 3]', '[1 9 3]'],
    answer: 1,
    explain: 'b is a window onto a, so they share elements.',
  },
  {
    kind: 'choose',
    prompt: 'seats has 3 items. seats[5]?',
    options: ['An empty string', 'The program panics: index out of range'],
    answer: 1,
    explain: 'Go checks bounds and stops the program.',
  },
]

export default function Slices() {
  return (
    <PictureLesson
      track="go"
      lesson="slices"
      scenes={[
        {
          title: 'A list that grows',
          say: 'append adds to a slice; len counts; [i] picks.',
          code: S.append,
          beats: [
            { line: 6, note: 'Two songs.' },
            { line: 7, note: 'Append one.' },
            { line: 9, note: 'First and last.' },
          ],
          picture: grow,
          inside: inside('append'),
          insideLabel: 'Output',
        },
        {
          title: 'Windows',
          say: 's[a:b] is a window from a up to (not including) b.',
          code: S.window,
          beats: [
            { line: 6, note: 'An over.' },
            { line: 8, note: '[:2].' },
            { line: 7, note: '[3:].' },
          ],
          picture: win,
          inside: inside('window'),
          insideLabel: 'Output',
        },
        {
          title: 'Windows share',
          say: 'A window changes the original too.',
          code: S.shared,
          beats: [
            { line: 6, note: 'The row.' },
            { line: 7, note: 'A window.' },
            { line: 8, note: 'Change through it.' },
          ],
          picture: share,
          inside: inside('shared'),
          insideLabel: 'Output',
        },
      ]}
      guesses={{ 2: { at: 1, q: 'You set front[0] = "XX". What does seats print?', options: ['[XX A2 A3 A4]', '[A1 A2 A3 A4]'], answer: 0 } }}
      examples={[
        { where: 'Reading lines', code: 'lines := strings.Split(text, "\\n")' },
        { where: 'Paging results', code: 'page := items[start:end]' },
        { where: 'Collecting results', code: 'out = append(out, row)' },
      ]}
      lab={{ prompt: 'Keep only passing scores. Change the pass mark.', node: <NativeLab code={S.lab} out={out.lab} lang="go" /> }}
      remember={['append(s, x) grows a slice.', 's[a:b] is a window, not a copy.', 'Out of range panics.']}
      practice={practice}
    />
  )
}
