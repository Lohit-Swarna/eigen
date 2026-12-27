import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, MAX } from './common'

const NORMALIZE = `fn normalize(word: &str) -> String {
    word.chars()
        .filter(|c| c.is_alphabetic())
        .collect::<String>()
        .to_lowercase()
}`

const gate = (id: string, x: number, label: string, kind: string, fill: string = C.paper) => ({ [id]: { k: 'crate' as const, x, y: 150, value: label, kind, w: 170, h: 80, size: 16, fill } })

const ladder = framesPicture(
  beats(
    { ...gate('a', 20, 'safe?', 'every Rattle program', C.sageSoft), ...cap('code with no contract is still checked for memory safety') },
    { warn: { k: 'bubble', x: 105, y: 300, text: 'may still panic, loop or be wrong' }, ...cap('safe is not the same as right', C.red) },
    { warn: null, ...gate('b', 235, 'meets its contract?', 'proved by you or an agent', C.blueSoft), l1: { k: 'arrow', x1: 195, y1: 190, x2: 230, y2: 190 }, ...cap('add a contract and the build must prove it') },
    { ...gate('c', 450, 'bytes match?', 'down to the x86-64 binary', C.ochreSoft), l2: { k: 'arrow', x1: 410, y1: 190, x2: 445, y2: 190 }, ...cap('and the machine code must keep that meaning', C.ink2) },
  ),
  'Three checks: safe, meets its contract, and the machine code matches',
)

const agent = framesPicture(
  beats(
    { w: { k: 'crate', x: 30, y: 60, value: 'code', kind: 'written by a person or an AI', w: 170, h: 70, size: 18, fill: C.paper }, p: { k: 'crate', x: 30, y: 220, value: 'proof', kind: 'why it meets the contract', w: 170, h: 70, size: 18, fill: C.paper3 }, ...cap('a function and the reason it’s right travel together') },
    { k: { k: 'crate', x: 260, y: 140, value: 'AnTT', kind: 'the proof checker', w: 150, h: 80, size: 20, fill: C.ochreSoft }, a1: { k: 'arrow', x1: 205, y1: 95, x2: 255, y2: 160 }, a2: { k: 'arrow', x1: 205, y1: 255, x2: 255, y2: 200 }, ...cap('a checker reads both') },
    { ok: { k: 'crate', x: 470, y: 60, value: 'builds', kind: 'proof checks', w: 140, h: 64, size: 18, fill: C.sageSoft }, no: { k: 'crate', x: 470, y: 220, value: 'fails', kind: 'any proof missing', w: 140, h: 64, size: 18, fill: C.redSoft }, ...cap('no proof, no verified build', C.ink2) },
  ),
  'Code and proof going through a checker',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'A Rattle function has no contract. What does a verified build tell you about it?',
    options: ['It is memory safe', 'It gives the right answer', 'Nothing at all'],
    answer: 0,
    explain: 'Safety is checked for all code. Right answers need a contract and a proof.',
  },
  {
    kind: 'choose',
    prompt: 'What happens to a build when one proof doesn’t check?',
    options: ['It builds with a warning', 'The verified build fails'],
    answer: 1,
    explain: 'A failed proof stops the build unless you turn verification off.',
  },
  {
    kind: 'choose',
    prompt: 'Rattle is released as…',
    options: ['A research preview, not for production', 'A stable replacement for Rust'],
    answer: 0,
    explain: 'Anthropic calls it a research preview: not security audited and not maintained.',
  },
]

export default function MeetRattle() {
  return (
    <PictureLesson
      track="rattle"
      lesson="meet-rattle"
      scenes={[
        {
          title: 'Rust that proves itself',
          say: 'Rattle looks like Rust. Every program is checked to be safe; contracts go further.',
          code: NORMALIZE,
          beats: [
            { line: 1, note: 'Plain Rust-style code.' },
            { line: 3, note: 'Safe, but not proven right.' },
            { line: 1, note: 'A contract adds a promise.' },
            { line: 5, note: 'Down to machine code.' },
          ],
          picture: ladder,
        },
        {
          title: 'Code that brings its reason',
          say: 'Built for a world where AI writes code: the code arrives with a proof that a checker reads.',
          code: MAX,
          beats: [
            { line: 3, note: 'The promise.' },
            { line: 5, note: 'The code.' },
            { line: 1, note: 'Checked, or no build.' },
          ],
          picture: agent,
        },
      ]}
      guesses={{ 0: { at: 0, q: 'normalize has no contract. Is it proven to give the right answer?', options: ['No, only that it’s safe', 'Yes'], answer: 0 } }}
      examples={[
        { where: 'A verified zlib', code: 'Anthropic proved three zlib versions against one spec' },
        { where: 'AI-written code', code: 'agent writes fn + proof → build checks both' },
        { where: 'No bounds checks', code: 'callers prove index < length instead' },
      ]}
      remember={['Rattle is Rust-like and made by Anthropic.', 'All code is checked safe; contracts are proved.', 'It’s a research preview, not for production.']}
      practice={practice}
    />
  )
}
