import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'

const react = framesPicture(
  beats(
    { ...box('t', 245, 30, 'Think', '“Where’s the order?”', C.blueSoft, 150, 64), ...cap('ReAct: think, act, observe, again') },
    { ...box('a', 440, 200, 'Act', 'track_order(81)', C.ochreSoft, 150, 64), ...line('ta', 395, 70, 500, 195), ...cap('do one thing') },
    { ...box('o', 50, 200, 'Observe', '“stuck at hub”', C.sageSoft, 150, 64), ...line('ao', 435, 240, 205, 240), ...cap('look at what happened') },
    { ...line('ot', 130, 195, 240, 70), ...word('n', 320, 330, 'loop until done, with a limit on rounds', C.ink2, 15), ...cap('then think again, with the new facts in hand', C.ink2) },
  ),
  'The think, act, observe loop',
)

const reflect = framesPicture(
  beats(
    { ...box('d', 40, 120, 'Draft', 'first try', C.paper, 150, 70), ...cap('reflection: write, review, revise') },
    { ...box('r', 245, 120, 'Review', '“the date is wrong”', C.redSoft, 150, 70), ...line('dr', 195, 155, 240, 155), ...cap('check it against what good looks like') },
    {
      ...box('v', 450, 120, 'Revise', 'fixed', C.sageSoft, 150, 70),
      ...line('rv', 400, 155, 445, 155),
      ...word('w', 320, 290, 'two or three rounds is usually plenty', C.ink2, 15),
      ...cap('quality goes up; so do time and cost', C.ink2),
    },
  ),
  'Draft, review, revise',
)

const plan = framesPicture(
  beats(
    { ...box('g', 220, 20, 'Plan a weekend in Goa', 'the goal', C.paper3, 200, 60, 15), ...cap('planning: break the goal down first') },
    {
      ...box('s1', 20, 160, '1 · trains', '', C.blueSoft, 140, 56, 15),
      ...box('s2', 170, 160, '2 · stay', '', C.blueSoft, 140, 56, 15),
      ...box('s3', 320, 160, '3 · beaches', '', C.blueSoft, 140, 56, 15),
      ...box('s4', 470, 160, '4 · budget', '', C.blueSoft, 140, 56, 15),
      ...cap('a list of steps, then work through them'),
    },
    { s2: { fill: C.redSoft, kind: 'fully booked' }, ...box('s2b', 170, 270, '2 · another stay', 're-planned', C.sageSoft, 140, 56, 14), ...cap('when a step fails, re-plan the rest', C.ink2) },
  ),
  'A goal broken into steps, with one step re-planned',
)

const practice: PracticeItem[] = [
  { kind: 'choose', prompt: 'An agent keeps “thinking” the same thought. What protects you?', options: ['A maximum number of rounds', 'A bigger model'], answer: 0, explain: 'Always cap the loop.' },
  { kind: 'choose', prompt: 'Which task benefits most from reflection?', options: ['Writing code that must be correct', 'Saying hello'], answer: 0, explain: 'Reflection buys quality with time.' },
  {
    kind: 'choose',
    prompt: 'Halfway through a plan, a step fails. A good agent…',
    options: ['Re-plans the remaining steps', 'Stops forever'],
    answer: 0,
    explain: 'Plans are a starting point, not a promise.',
  },
]

export default function Patterns() {
  return (
    <PictureLesson
      track="agents"
      lesson="patterns"
      scenes={[
        {
          title: 'ReAct',
          say: 'Think, act, observe, repeat. The most common pattern of all.',
          beats: [{ note: 'Think.' }, { note: 'Act.' }, { note: 'Observe.' }, { note: 'Again.' }],
          picture: react,
        },
        { title: 'Reflection', say: 'Check your own work and fix it before you hand it over.', beats: [{ note: 'Draft.' }, { note: 'Review.' }, { note: 'Revise.' }], picture: reflect },
        { title: 'Planning', say: 'Break a big goal into steps, and re-plan when one fails.', beats: [{ note: 'A goal.' }, { note: 'Steps.' }, { note: 'Re-plan.' }], picture: plan },
      ]}
      guesses={{ 2: { at: 1, q: 'The hotel in step 2 is fully booked. What should the agent do?', options: ['Re-plan the stay and carry on', 'Give up on the trip'], answer: 0 } }}
      examples={[
        { where: 'Delivery support', code: 'think → track → see delay → reschedule' },
        { where: 'Code generation', code: 'write → run tests → fix → run again' },
        { where: 'Trip planning', code: 'plan steps → book each → re-plan on failure' },
      ]}
      remember={['ReAct: think, act, observe, with a cap.', 'Reflection: draft, review, revise.', 'Plan first, re-plan when things change.']}
      practice={practice}
    />
  )
}
