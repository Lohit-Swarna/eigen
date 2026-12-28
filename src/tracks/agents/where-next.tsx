import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, word } from './common'

const paths = framesPicture(
  beats(
    {
      ...box('a', 30, 40, 'Build a first agent', 'lessons 3, 13', C.sageSoft, 280, 64, 15),
      ...box('b', 330, 40, 'Fix an agent you have', 'lessons 5, 9', C.blueSoft, 280, 64, 15),
      ...cap('four ways to go from here'),
    },
    {
      ...box('c', 30, 140, 'Run agents at scale', 'lessons 10, 11, 18', C.ochreSoft, 280, 64, 15),
      ...box('d', 330, 140, 'Go deeper on theory', 'lessons 2, 4, 6', C.paper3, 280, 64, 15),
      ...cap('pick the one that matches what you’re doing now'),
    },
    { ...word('w', 320, 290, 'a first real project: an agent that answers questions from your team’s docs', C.ink2, 15), ...cap('then build something small, real, and yours', C.sage) },
  ),
  'Four learning paths',
)

const next = framesPicture(
  beats(
    {
      ...box('cu', 30, 60, 'Computer use', 'agents that click and type', C.paper, 180, 64, 14),
      ...box('mm', 230, 60, 'Multimodal', 'see, hear, speak', C.paper, 180, 64, 14),
      ...box('cm', 430, 60, 'Agentic shopping', 'buying on your behalf', C.paper, 180, 64, 14),
      ...cap('where the field is heading'),
    },
    {
      ...box('se', 130, 190, 'Self-improving', 'learn from past runs', C.paper, 180, 64, 14),
      ...box('ob', 330, 190, 'Observability', 'see inside every run', C.paper, 180, 64, 14),
      ...cap('each one makes safety and evaluation matter more, not less', C.ink2),
    },
  ),
  'Emerging areas of agent work',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'A good first real agent project is…',
    options: ['Answering questions from your team’s documents', 'A fully autonomous trading bot'],
    answer: 0,
    explain: 'Small, useful, low-risk.',
  },
  { kind: 'choose', prompt: 'As agents get more capable, evaluation and safety become…', options: ['More important', 'Less important'], answer: 0, explain: 'More power, more care.' },
]

export default function WhereNext() {
  return (
    <PictureLesson
      track="agents"
      lesson="where-next"
      scenes={[
        { title: 'Pick a path', say: 'Build one, improve one, scale them, or go deeper.', beats: [{ note: 'Two paths.' }, { note: 'Two more.' }, { note: 'Start small.' }], picture: paths },
        { title: 'What’s coming', say: 'Agents that use computers, see and hear, shop, and improve themselves.', beats: [{ note: 'Three trends.' }, { note: 'Two more.' }], picture: next },
      ]}
      examples={[
        { where: 'Original course', code: 'Agent Engineer by Addy Osmani (Apache 2.0)' },
        { where: 'Docs', code: 'Google’s ADK and Vertex AI guides' },
        { where: 'Practise', code: 'rebuild one lesson’s example yourself' },
      ]}
      remember={['Choose a path that fits your work.', 'Build something small and real.', 'Capability up, care up.']}
      practice={practice}
    />
  )
}
