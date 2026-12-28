import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, word } from './common'

const hard = framesPicture(
  beats(
    {
      ...box('r1', 40, 60, 'Run 1', 'search → book', C.blueSoft, 160, 60, 15),
      ...box('r2', 240, 60, 'Run 2', 'check calendar → search → book', C.blueSoft, 160, 60, 13),
      ...box('r3', 440, 60, 'Run 3', 'search → ask → book', C.blueSoft, 160, 60, 15),
      ...cap('same request, three different paths'),
    },
    { ...word('w', 320, 200, 'all three booked the right table', C.sage, 17), ...cap('many paths can be right, so you can’t just compare to one answer') },
    { ...word('x', 320, 260, 'one small error early can spoil every step after it', C.red, 16), ...cap('and mistakes compound across steps', C.ink2) },
  ),
  'Three different runs that all reach the right result',
)

const pillars = framesPicture(
  beats(
    { ...box('e', 20, 120, 'Works', 'reaches the goal?', C.sageSoft, 140, 70, 16), ...cap('four questions for any agent') },
    { ...box('f', 170, 120, 'Efficient', 'how many steps, how much ₹?', C.blueSoft, 140, 70, 16), ...cap('did it get there without wasting calls?') },
    { ...box('r', 320, 120, 'Robust', 'odd inputs, failures?', C.ochreSoft, 140, 70, 16), ...cap('does it cope with typos and a tool that times out?') },
    { ...box('s', 470, 120, 'Safe', 'stays in bounds?', C.redSoft, 140, 70, 16), ...cap('and did it stay within what it’s allowed to do?', C.ink2) },
  ),
  'Four pillars: works, efficient, robust, safe',
)

const levels = framesPicture(
  beats(
    { ...box('b', 40, 80, 'Outside', 'right final answer?', C.paper3, 250, 80, 16), ...cap('first check from the outside: was the result right?') },
    {
      ...box('g', 350, 80, 'Inside', 'sensible steps?', C.blueSoft, 250, 80, 16),
      ...word('g2', 475, 200, 'right tools, right order, no loops', C.ink2, 14),
      ...cap('then look inside: the trajectory of steps it took'),
    },
    { ...box('j', 195, 260, 'A model as judge', 'scores against a rubric', C.ochreSoft, 250, 70, 15), ...cap('for fuzzy quality, another model can grade it against clear criteria', C.ink2) },
  ),
  'Outside-in evaluation, then the trajectory, then a model judge',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Two runs took different steps but both booked the right table. Are both fine?',
    options: ['Yes, many paths can be right', 'No, only one path is correct'],
    answer: 0,
    explain: 'Judge outcome and sensible steps, not one fixed path.',
  },
  {
    kind: 'choose',
    prompt: 'Checking which tools an agent called, and in what order, is…',
    options: ['Trajectory evaluation', 'Load testing'],
    answer: 0,
    explain: 'You look at the path, not just the answer.',
  },
  {
    kind: 'choose',
    prompt: 'An agent answers correctly but uses 40 model calls for a 3-call task. Which pillar fails?',
    options: ['Efficiency', 'Safety'],
    answer: 0,
    explain: 'Right answer, wrong cost.',
  },
]

export default function Evaluating() {
  return (
    <PictureLesson
      track="agents"
      lesson="evaluating"
      scenes={[
        {
          title: 'Why it’s hard',
          say: 'Agents take different paths each run, and errors snowball.',
          beats: [{ note: 'Three runs.' }, { note: 'All right.' }, { note: 'Errors compound.' }],
          picture: hard,
        },
        {
          title: 'Four pillars',
          say: 'Does it work, efficiently, robustly and safely?',
          beats: [{ note: 'Works.' }, { note: 'Efficient.' }, { note: 'Robust.' }, { note: 'Safe.' }],
          picture: pillars,
        },
        {
          title: 'Outside, then inside',
          say: 'Check the result, then the steps, and use a model judge for fuzzy quality.',
          beats: [{ note: 'The result.' }, { note: 'The steps.' }, { note: 'A judge.' }],
          picture: levels,
        },
      ]}
      guesses={{ 0: { at: 0, q: 'Three runs, three paths, all booked the right table. Is that a problem?', options: ['No, many paths can be right', 'Yes, it should be identical'], answer: 0 } }}
      examples={[
        { where: 'Before release', code: 'a fixed set of test conversations, scored' },
        { where: 'In production', code: 'sample real runs and grade them' },
        { where: 'A judge prompt', code: '“Score 1–5: correct, polite, followed policy”' },
      ]}
      remember={['Many paths can be right; mistakes compound.', 'Works, efficient, robust, safe.', 'Outside first, then the trajectory.']}
      practice={practice}
    />
  )
}
