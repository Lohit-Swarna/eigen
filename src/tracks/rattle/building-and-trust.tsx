import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { cap } from './common'

const BUILD = `load("@rattle//bazel:rules.bzl", "rattle_binary")

rattle_binary(
    name = "program",
    deps = ["@rattle//library/std"],
)`

const lanes = framesPicture(
  beats(
    { a: { k: 'crate', x: 30, y: 50, value: 'bazel build', kind: 'verifies everything, tests too', w: 260, h: 64, size: 18, fill: C.sageSoft }, ...cap('a normal build checks every proof, or fails') },
    { b: { k: 'crate', x: 30, y: 150, value: 'bazel run …:NAME.dev', kind: 'rechecks only what changed', w: 260, h: 64, size: 16, fill: C.blueSoft }, ...cap('while you work, recheck just what changed') },
    { c: { k: 'crate', x: 30, y: 250, value: 'rattle build --unproved', kind: 'skips proofs, no guarantees', w: 260, h: 64, size: 16, fill: C.paper3 }, ...cap('or skip proofs to try ideas fast. Then Rattle promises nothing') },
    { d: { k: 'bubble', x: 470, y: 160, text: 'ship only a full build' }, ...cap('only the full build counts as verified', C.ink2) },
  ),
  'Three ways to build, from fully verified to unproved',
)

const trust = framesPicture(
  beats(
    { y: { k: 'crate', x: 40, y: 60, value: 'proved', kind: 'contracts · safety · x86 code', w: 260, h: 70, size: 18, fill: C.sageSoft }, ...cap('what a verified build covers') },
    { n: { k: 'crate', x: 340, y: 60, value: 'not proved', kind: 'the compiler front end', w: 260, h: 70, size: 18, fill: C.redSoft }, n2: { k: 'crate', x: 340, y: 160, value: 'not proved', kind: 'timing leaks · running out of memory', w: 260, h: 70, size: 16, fill: C.redSoft }, ...cap('and what it doesn’t') },
    { s: { k: 'crate', x: 40, y: 260, value: 'research preview', kind: 'not audited · not maintained', w: 560, h: 64, size: 18, fill: C.ochreSoft }, ...cap('Anthropic says: don’t deploy it or verify untrusted code with it', C.red) },
  ),
  'What a verified build covers, and what it leaves out',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'You built with rattle build --unproved. What does Rattle guarantee?',
    options: ['Nothing, even for safe code', 'Everything except contracts'],
    answer: 0,
    explain: 'Unproved builds come with no guarantees.',
  },
  {
    kind: 'choose',
    prompt: 'Which build tool drives Rattle?',
    options: ['Bazel', 'Cargo', 'npm'],
    answer: 0,
    explain: 'Rattle uses Bazel and has no package registry.',
  },
  {
    kind: 'choose',
    prompt: 'Does a verified build prove there are no timing side channels?',
    options: ['No', 'Yes'],
    answer: 0,
    explain: 'Timing and resource exhaustion are outside the proofs.',
  },
]

export default function BuildingAndTrust() {
  return (
    <PictureLesson
      track="rattle"
      lesson="building-and-trust"
      scenes={[
        {
          title: 'Building is checking',
          say: 'A Bazel rule names the program. Building it verifies it.',
          code: BUILD,
          beats: [{ line: 3, note: 'Full build.' }, { line: 4, note: 'Quick recheck.' }, { line: 4, note: 'Unproved.' }, { line: 3, note: 'Only full counts.' }],
          picture: lanes,
        },
        {
          title: 'Know what’s proved',
          say: 'Proofs reach far, but not everywhere. Know the edges before you trust a result.',
          beats: [{ note: 'Covered.' }, { note: 'Not covered.' }, { note: 'Its status.' }],
          picture: trust,
        },
      ]}
      guesses={{ 0: { at: 2, q: 'You tried an idea with --unproved and it worked. Is it verified?', options: ['No', 'Yes'], answer: 0 } }}
      examples={[
        { where: 'A crate’s rule', code: 'rattle_binary(name = "program", …)' },
        { where: 'Watching while you edit', code: 'rattle build --unproved --watch' },
        { where: 'Allowing classical maths', code: 'axioms = ["Prim.Axiom.lem", "Prim.Axiom.ac"]' },
      ]}
      remember={['Building verifies, tests included.', '--unproved is for trying ideas only.', 'A research preview: learn from it, don’t deploy it.']}
      practice={practice}
    />
  )
}
