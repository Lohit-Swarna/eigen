import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { AT, cap } from './common'

const PUSH = `pub fn push(&mut self, value: T)
    ensures { self.new ≡ self.old ++ [ value ] }`

const box = (id: string, x: number, y: number, v: string, fill: string = C.paper) => ({ [id]: { k: 'crate' as const, x, y, value: v, w: 80, h: 60, size: 20, fill } })

const push = framesPicture(
  beats(
    { ...box('o0', 60, 80, '4'), ...box('o1', 150, 80, '7'), ol: { k: 'text', x: 60, y: 60, text: 'self.old', size: 15, mono: true, anchor: 'start', c: C.ink3 }, ...cap('&mut: the vector before the call') },
    { v: { k: 'token', x: 360, y: 110, r: 34, label: '9' }, ...cap('push(9)') },
    { v: null, ...box('n0', 60, 240, '4', C.sageSoft), ...box('n1', 150, 240, '7', C.sageSoft), ...box('n2', 240, 240, '9', C.ochreSoft), nl: { k: 'text', x: 60, y: 220, text: 'self.new', size: 15, mono: true, anchor: 'start', c: C.ink3 }, ...cap('self.new ≡ self.old ++ [ value ]: old with 9 on the end', C.sage) },
  ),
  'A vector before and after push',
)

const now = framesPicture(
  beats(
    { ...box('a', 120, 130, 'a'), ...box('b', 210, 130, 'b'), ...box('c', 300, 130, 'c'), nl: { k: 'text', x: 120, y: 110, text: 'self.now', size: 15, mono: true, anchor: 'start', c: C.ink3 }, ...cap('&: a shared reference can’t change, so there is just .now') },
    { b: { fill: C.blueSoft }, o: { k: 'bubble', x: 250, y: 290, text: 'IsAt self.now 1 result.now' }, ...cap('at(1) promises its result is what sits at 1 right now', C.ink2) },
  ),
  'A shared reference read through .now',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'For a &mut reference, what is x.old?',
    options: ['The value before the call', 'The value when the borrow ends'],
    answer: 0,
    explain: 'x.old is before; x.new is when the borrow ends.',
  },
  {
    kind: 'choose',
    prompt: 'Why does a & reference only have .now?',
    options: ['It can’t change during the call', 'It’s always empty'],
    answer: 0,
    explain: 'Nothing can change through a shared reference, so one value is enough.',
  },
  {
    kind: 'choose',
    prompt: 'self.new ≡ self.old ++ [ value ] says…',
    options: ['The new vector is the old one with value appended', 'value replaced the old vector'],
    answer: 0,
    explain: '++ joins lists.',
  },
]

export default function OldAndNew() {
  return (
    <PictureLesson
      track="rattle"
      lesson="old-and-new"
      scenes={[
        {
          title: 'Before and after',
          say: 'For &mut, contracts see .old (before) and .new (after).',
          code: PUSH,
          beats: [
            { line: 1, note: 'The old vector.' },
            { line: 1, note: 'push(9).' },
            { line: 2, note: 'The promise.' },
          ],
          picture: push,
        },
        {
          title: 'Right now',
          say: 'For &, there is one value: .now.',
          code: AT,
          beats: [
            { line: 3, note: 'self.now.' },
            { line: 4, note: 'What’s at the index.' },
          ],
          picture: now,
        },
      ]}
      guesses={{ 0: { at: 1, q: 'Old is [4, 7]. After push(9), what is self.new?', options: ['[4, 7, 9]', '[9, 4, 7]', '[9]'], answer: 0 } }}
      examples={[
        { where: 'A push', code: 'self.new ≡ self.old ++ [ value ]' },
        { where: 'A read', code: 'index < length self.now' },
        { where: 'A plain value', code: 'result ≡ specs.larger x y' },
      ]}
      remember={['&: x.now.', '&mut: x.old before, x.new after.', 'Contracts describe the change.']}
      practice={practice}
    />
  )
}
