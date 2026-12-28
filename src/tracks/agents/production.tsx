import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'

const gap = framesPicture(
  beats(
    { ...box('d', 40, 80, 'The demo', '5 happy questions', C.sageSoft, 220, 80, 17), ...cap('a demo shows the best case') },
    { ...box('p', 380, 80, 'Real users', 'typos, rudeness, odd asks, outages', C.redSoft, 220, 80, 15), ...cap('real users bring everything else') },
    { ...word('g', 320, 260, 'the gap between them is where agents break', C.ink2, 17), ...cap('production is about closing that gap on purpose', C.ink2) },
  ),
  'A tidy demo beside messy real use',
)

const gates = framesPicture(
  beats(
    { ...box('c', 20, 140, 'Change', 'new prompt or tool', C.paper3, 130, 70, 14), ...cap('treat prompt changes like code changes') },
    { ...box('e', 180, 140, 'Eval gate', 'score ≥ last time?', C.ochreSoft, 130, 70, 14), ...line('a', 152, 175, 178, 175), ...cap('every change runs the test conversations; a drop blocks it') },
    { ...box('k', 340, 140, 'Canary', '5% of users', C.blueSoft, 130, 70, 14), ...line('b', 312, 175, 338, 175), ...cap('then a small slice of real traffic') },
    {
      ...box('all', 500, 140, 'Everyone', 'if metrics hold', C.sageSoft, 120, 70, 14),
      ...line('d', 472, 175, 498, 175),
      ...cap('and everyone, only if the numbers hold. Otherwise, roll back', C.sage),
    },
  ),
  'A change passing an evaluation gate, a canary and full rollout',
)

const watch = framesPicture(
  beats(
    {
      ...box('l', 40, 60, 'Logs', 'what happened', C.paper, 160, 64, 15),
      ...box('t', 240, 60, 'Traces', 'each step, timed', C.blueSoft, 160, 64, 15),
      ...box('m', 440, 60, 'Metrics', 'success, cost, speed', C.ochreSoft, 160, 64, 15),
      ...cap('once it’s live, watch it'),
    },
    { ...box('o', 140, 220, 'Observe → act → improve', 'a loop that never ends', C.sageSoft, 360, 64, 16), ...cap('find failures, fix them, add them to the tests') },
    { ...word('c', 320, 340, 'save cost: small models for easy steps, cache repeats, cap tokens', C.ink2, 14), ...cap('', C.ink2) },
  ),
  'Logs, traces and metrics feeding an improvement loop',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'You tweak the system prompt. What should run before it ships?',
    options: ['The evaluation suite', 'Nothing, it’s only text'],
    answer: 0,
    explain: 'Prompts are code for agents. Gate them.',
  },
  {
    kind: 'choose',
    prompt: 'A canary release means…',
    options: ['Trying a change on a small share of users first', 'Shipping to everyone at night'],
    answer: 0,
    explain: 'Small blast radius, real traffic.',
  },
  { kind: 'choose', prompt: 'Which shows exactly which tool call was slow?', options: ['A trace', 'A daily total'], answer: 0, explain: 'Traces time every step.' },
]

export default function Production() {
  return (
    <PictureLesson
      track="agents"
      lesson="production"
      scenes={[
        {
          title: 'Demo vs real life',
          say: 'Demos show the happy path. Real users bring everything else.',
          beats: [{ note: 'The demo.' }, { note: 'Real users.' }, { note: 'The gap.' }],
          picture: gap,
        },
        {
          title: 'Ship it safely',
          say: 'Test every change, try it on a few users, then everyone.',
          beats: [{ note: 'A change.' }, { note: 'The gate.' }, { note: 'A canary.' }, { note: 'Everyone.' }],
          picture: gates,
        },
        { title: 'Keep watching', say: 'Logs, traces and metrics feed a loop of fixes.', beats: [{ note: 'Signals.' }, { note: 'The loop.' }, { note: 'Cost.' }], picture: watch },
      ]}
      guesses={{ 1: { at: 1, q: 'The new prompt scores lower than the old one. What happens?', options: ['It’s blocked from shipping', 'It ships anyway'], answer: 0 } }}
      examples={[
        { where: 'CI for agents', code: 'every pull request runs the eval set' },
        { where: 'Rollout', code: '5% → 25% → 100%, watching success rate' },
        { where: 'Cost', code: 'route easy steps to a cheaper model' },
      ]}
      remember={['Demos hide the hard cases.', 'Eval gates, canaries, rollbacks.', 'Observe, act, improve, forever.']}
      practice={practice}
    />
  )
}
