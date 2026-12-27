import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap, MAX } from './common'

const PROOF = `from RattleGenerated.Prelude use ThisTarget
mod proofs ⦃this_target : ThisTarget⦄ where

use Rattle.a.crate.needs as needs
from std.Logic use inl, inr

pub max {𝓁} : needs.max-needs {𝓁}
max = record { returns = λ known. elim known.if-x-y.branch [ inl way ↦ grind_qf | inr way ↦ grind_qf ] }`

const AUTO = `pub from Rattle.core.specs.Lemmas.Auto use auto as default_tactic`

const flow = framesPicture(
  beats(
    { c: { k: 'crate', x: 30, y: 140, value: 'fn max', kind: 'code + contract', w: 160, h: 80, size: 20, fill: C.blueSoft }, ...cap('the compiler reads the code and its contract') },
    { g: { k: 'crate', x: 240, y: 140, value: 'goals', kind: 'what you must prove', w: 160, h: 80, size: 20, fill: C.ochreSoft }, a: { k: 'arrow', x1: 195, y1: 180, x2: 235, y2: 180 }, ...cap('it handles the memory reasoning and hands you a short list of goals') },
    { p: { k: 'crate', x: 450, y: 140, value: 'proofs/', kind: 'your answers, in AnTT', w: 160, h: 80, size: 20, fill: C.sageSoft }, b: { k: 'arrow', x1: 405, y1: 180, x2: 445, y2: 180 }, ...cap('you answer them in a proofs file, and AnTT checks each one', C.sage) },
  ),
  'Code to goals to proofs',
)

const branch = framesPicture(
  beats(
    { i: { k: 'crate', x: 220, y: 40, value: 'if x < y', kind: 'two ways through max', w: 200, h: 64, size: 20, fill: C.paper3 }, ...cap('the proof follows the code’s shape') },
    { l: { k: 'crate', x: 60, y: 170, value: 'inl: x < y', kind: 'returns y', w: 200, h: 64, size: 18, fill: C.blueSoft }, r: { k: 'crate', x: 380, y: 170, value: 'inr: not x < y', kind: 'returns x', w: 200, h: 64, size: 18, fill: C.blueSoft }, ...cap('elim is like match: one arm per branch') },
    { l: { fill: C.sageSoft, kind: 'grind_qf ✓' }, r: { fill: C.sageSoft, kind: 'grind_qf ✓' }, ...cap('grind_qf searches for each proof using equalities and arithmetic', C.sage) },
  ),
  'A proof splitting into the two branches of max',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'In the max proof, what is elim like in Rust?',
    options: ['match', 'loop'],
    answer: 0,
    explain: 'One arm for each branch of the if.',
  },
  {
    kind: 'choose',
    prompt: 'What does grind_qf do?',
    options: ['Searches for a proof using equalities and arithmetic', 'Compiles to x86'],
    answer: 0,
    explain: 'It’s a tactic: a proof-search helper.',
  },
  {
    kind: 'choose',
    prompt: 'A default tactic in proofs/Lib.antt…',
    options: ['Tries every goal you haven’t proven yourself', 'Skips all proofs'],
    answer: 0,
    explain: 'It’s a fallback that tries the rest.',
  },
]

export default function ProofsInAntt() {
  return (
    <PictureLesson
      track="rattle"
      lesson="proofs-in-antt"
      scenes={[
        {
          title: 'From code to goals',
          say: 'For most safe code the compiler does the memory reasoning and leaves a list of goals.',
          code: MAX,
          beats: [{ line: 3, note: 'Code and contract.' }, { line: 5, note: 'Goals.' }, { line: 3, note: 'Your proofs.' }],
          picture: flow,
        },
        {
          title: 'Reading a proof',
          say: 'The max proof handles each branch of the if, and a tactic finishes each one.',
          code: PROOF,
          beats: [
            { line: 7, note: 'What max needs.' },
            { line: 8, note: 'elim: one arm per branch.' },
            { line: 8, note: 'grind_qf on each.' },
          ],
          picture: branch,
        },
        {
          title: 'A fallback',
          say: 'A default tactic tries every goal you haven’t proved yourself.',
          code: AUTO,
          beats: [{ line: 1, note: 'auto as the default.' }],
          picture: framesPicture(beats({ t: { k: 'crate', x: 170, y: 130, value: 'auto', kind: 'default_tactic', w: 300, h: 90, size: 26, fill: C.sageSoft }, ...cap('many easy goals are closed without you writing anything', C.sage) }), 'A default tactic'),
        },
      ]}
      guesses={{ 1: { at: 0, q: 'max has an if with two branches. How many arms does the proof need?', options: ['2', '1', '4'], answer: 0 } }}
      examples={[
        { where: 'Where proofs live', code: 'proofs/Lib.antt' },
        { where: 'Where specs live', code: 'specs/Lib.antt' },
        { where: 'The agent skills', code: 'rattle and antt' },
      ]}
      remember={['The compiler turns contracts into goals.', 'Proofs are written in AnTT.', 'Tactics like grind_qf search for proofs.']}
      practice={practice}
    />
  )
}
