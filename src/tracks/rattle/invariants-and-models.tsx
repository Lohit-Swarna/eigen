import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap } from './common'

const EVEN = `use std::marker::Model;

#[derive(Drop)]
pub struct Even {
    n: u8,
    ghost even: { n % 2 ≡ 0 },
}

impl Model for Even {
    ghost Value = { ℕ };
    ghost Even = { λ n. n };
}

impl Even {
    #[total]
    pub fn new() -> Even
        ensures { result ≡ 0 }
    {
        Even { n: 0 }
    }
}`

const ghost = framesPicture(
  beats(
    { b: { k: 'crate', x: 200, y: 70, value: 'n: 4', kind: 'struct Even', w: 240, h: 90, size: 24, fill: C.blueSoft }, ...cap('a struct holding a number') },
    { g: { k: 'crate', x: 200, y: 200, value: 'n % 2 ≡ 0', kind: 'ghost field: only in proofs', w: 240, h: 70, size: 18, fill: C.paper3 }, gl: { k: 'rect', x: 192, y: 192, w: 256, h: 86, stroke: C.ink3 }, ...cap('a ghost field is a fact that travels with the value') },
    { m: { k: 'bubble', x: 320, y: 330, text: 'anyone holding an Even may assume n is even' }, ...cap('whoever makes or changes one must prove it', C.ink2) },
  ),
  'A struct carrying a ghost fact that its number is even',
)

const model = framesPicture(
  beats(
    { s: { k: 'crate', x: 40, y: 140, value: 'Even { n: 0 }', kind: 'what the code holds', w: 220, h: 80, size: 18, fill: C.blueSoft }, ...cap('code sees a struct') },
    { v: { k: 'crate', x: 380, y: 140, value: '0 : ℕ', kind: 'what contracts see', w: 220, h: 80, size: 22, fill: C.ochreSoft }, l: { k: 'arrow', x1: 265, y1: 180, x2: 375, y2: 180 }, t: { k: 'text', x: 320, y: 165, text: 'λ n. n', size: 14, mono: true, c: C.ink2 }, ...cap('the model says how to read it as a plain number') },
    { o: { k: 'bubble', x: 490, y: 300, text: 'ensures { result ≡ 0 }' }, ...cap('so new can simply promise 0', C.sage) },
  ),
  'A struct seen by contracts as a plain number',
)

const loop = framesPicture(
  beats(
    { l: { k: 'crate', x: 220, y: 60, value: 'loop', kind: 'turn after turn', w: 200, h: 70, size: 22 }, ...cap('to prove things about a loop you give it two things') },
    { i: { k: 'crate', x: 40, y: 200, value: 'invariant', kind: 'a fact true on every turn', w: 250, h: 80, size: 20, fill: C.sageSoft }, ...cap('an invariant, like “the total so far is right”') },
    { m: { k: 'crate', x: 350, y: 200, value: 'measure', kind: 'a number that always shrinks', w: 250, h: 80, size: 20, fill: C.ochreSoft }, ...cap('a measure, like “items left”, proves it ends', C.ink2) },
  ),
  'A loop with an invariant and a measure',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Does a ghost field take up memory when the program runs?',
    options: ['No, it exists only in proofs', 'Yes, one byte'],
    answer: 0,
    explain: 'Ghost fields are for proofs only.',
  },
  {
    kind: 'choose',
    prompt: 'What proves a loop eventually stops?',
    options: ['A measure that always decreases', 'An invariant'],
    answer: 0,
    explain: 'The invariant says what stays true; the measure shows it ends.',
  },
  {
    kind: 'lines',
    prompt: 'Which line says what contracts see an Even as?',
    code: EVEN,
    lang: 'rust',
    answer: 10,
    explain: 'ghost Value = { ℕ }: a natural number.',
  },
]

export default function InvariantsAndModels() {
  return (
    <PictureLesson
      track="rattle"
      lesson="invariants-and-models"
      scenes={[
        {
          title: 'Facts that travel',
          say: 'A ghost field is a fact the value always carries.',
          code: EVEN,
          beats: [
            { line: 5, note: 'The number.' },
            { line: 6, note: 'The ghost fact.' },
            { line: 6, note: 'Proved on creation, assumed on use.' },
          ],
          picture: ghost,
        },
        {
          title: 'How contracts see it',
          say: 'A model maps your struct to something simple, like a number.',
          code: EVEN,
          beats: [
            { line: 19, note: 'The struct.' },
            { line: 10, note: 'Seen as ℕ.' },
            { line: 17, note: 'So: result ≡ 0.' },
          ],
          picture: model,
        },
        {
          title: 'Loops',
          say: 'A loop needs an invariant to prove what it computes and a measure to prove it stops.',
          beats: [{ note: 'A loop.' }, { note: 'Invariant.' }, { note: 'Measure.' }],
          picture: loop,
        },
      ]}
      guesses={{ 0: { at: 1, q: 'Code adds 1 to an Even’s n. What must it do?', options: ['Prove n is still even, which fails', 'Nothing'], answer: 0 } }}
      examples={[
        { where: 'A fact in a struct', code: 'ghost even: { n % 2 ≡ 0 },' },
        { where: 'A model', code: 'ghost Value = { ℕ };' },
        { where: 'Where loop facts live', code: 'proofs/Invariants.antt' },
      ]}
      remember={['ghost fields: facts only proofs see.', 'Model: how contracts view a type.', 'Loops need an invariant and a measure.']}
      practice={practice}
    />
  )
}
