import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, word } from './common'

const jobs = framesPicture(
  beats(
    { ...box('o', 220, 30, 'Orchestrator', 'the director', C.ochreSoft, 200, 60, 16), ...cap('an orchestrator runs the show') },
    {
      ...box('a', 30, 160, 'What next?', 'control flow', C.blueSoft, 130, 60, 14),
      ...box('b', 180, 160, 'Who sees what', 'context', C.blueSoft, 130, 60, 14),
      ...box('c', 330, 160, 'What’s done', 'state', C.blueSoft, 130, 60, 14),
      ...box('d', 480, 160, 'If it fails', 'errors', C.redSoft, 130, 60, 14),
      ...cap('four jobs: order, context, memory of progress, recovery', C.ink2),
    },
  ),
  'An orchestrator and its four jobs',
)

const kinds = framesPicture(
  beats(
    { ...box('d', 40, 60, 'Fixed workflow', 'code decides the order', C.blueSoft, 240, 70, 16), ...word('d2', 160, 170, 'predictable, testable', C.ink2, 14), ...cap('code can decide the order') },
    {
      ...box('m', 360, 60, 'Model decides', 'an LLM picks the next step', C.ochreSoft, 240, 70, 16),
      ...word('m2', 480, 170, 'flexible, less predictable', C.ink2, 14),
      ...cap('or a model can decide it'),
    },
    { ...box('h', 170, 250, 'Hybrid', 'fixed skeleton, model inside steps', C.sageSoft, 300, 70, 16), ...cap('most real systems mix the two', C.sage) },
  ),
  'Fixed workflows, model-driven, and hybrid orchestration',
)

const patterns = framesPicture(
  beats(
    {
      ...box('s', 30, 50, 'Pipeline', 'A → B → C', C.paper, 180, 60, 15),
      ...box('p', 230, 50, 'Fan-out', 'A, B, C at once', C.paper, 180, 60, 15),
      ...box('l', 430, 50, 'Loop', 'until good enough', C.paper, 180, 60, 15),
      ...cap('the common shapes'),
    },
    {
      ...box('r', 30, 160, 'Router', 'send to the right expert', C.paper, 180, 60, 15),
      ...box('h', 230, 160, 'Coordinator', 'manager and workers', C.paper, 180, 60, 15),
      ...box('g', 430, 160, 'Group chat', 'agents take turns', C.paper, 180, 60, 15),
      ...cap('and three more'),
    },
    { ...word('w', 320, 300, 'start with the simplest; cap every loop', C.sage, 16), ...cap('compose them only when you must', C.ink2) },
  ),
  'Six orchestration patterns',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Payroll must run the same steps in the same order every month. Which orchestration?',
    options: ['A fixed workflow', 'Let the model decide'],
    answer: 0,
    explain: 'Predictable work, predictable control.',
  },
  { kind: 'choose', prompt: 'Support tickets go to billing, tech or returns experts. Which pattern?', options: ['Router', 'Pipeline'], answer: 0, explain: 'Dispatch to the right specialist.' },
  {
    kind: 'choose',
    prompt: 'A refine-until-good loop must always have…',
    options: ['A maximum number of rounds', 'A bigger model'],
    answer: 0,
    explain: 'Otherwise it can spin forever, burning money.',
  },
]

export default function Orchestrators() {
  return (
    <PictureLesson
      track="agents"
      lesson="orchestrators"
      scenes={[
        {
          title: 'The director',
          say: 'Decide what runs next, what each step sees, what’s done, and what to do on failure.',
          beats: [{ note: 'The orchestrator.' }, { note: 'Four jobs.' }],
          picture: jobs,
        },
        { title: 'Who decides the order', say: 'Code, a model, or a mix of both.', beats: [{ note: 'Fixed.' }, { note: 'Model-led.' }, { note: 'Hybrid.' }], picture: kinds },
        { title: 'Shapes', say: 'Pipeline, fan-out, loop, router, coordinator, group chat.', beats: [{ note: 'Three.' }, { note: 'Three more.' }, { note: 'Start simple.' }], picture: patterns },
      ]}
      guesses={{ 1: { at: 1, q: 'For a monthly payroll run, which would you choose?', options: ['A fixed workflow', 'Model decides each step'], answer: 0 } }}
      examples={[
        { where: 'ADK', code: 'SequentialAgent, ParallelAgent, LoopAgent' },
        { where: 'Routing', code: 'a small model picks the specialist' },
        { where: 'Safety', code: 'max_iterations on every loop' },
      ]}
      remember={['Order, context, state, errors.', 'Fixed for predictable work; model-led for open-ended.', 'Simplest pattern first; cap loops.']}
      practice={practice}
    />
  )
}
