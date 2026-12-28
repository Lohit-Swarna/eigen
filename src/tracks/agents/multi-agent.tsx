import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'

const why = framesPicture(
  beats(
    { ...box('one', 220, 60, 'One agent', '30 tools, one huge prompt', C.redSoft, 200, 70), ...cap('one agent doing everything gets confused') },
    {
      ...box('a', 30, 220, 'Orders', '4 tools', C.blueSoft, 130, 60, 15),
      ...box('b', 180, 220, 'Payments', '3 tools', C.blueSoft, 130, 60, 15),
      ...box('c', 330, 220, 'Shipping', '4 tools', C.blueSoft, 130, 60, 15),
      ...box('d', 480, 220, 'Writing', '1 tool', C.blueSoft, 130, 60, 15),
      ...cap('specialists each do one job well, like a hospital’s departments', C.ink2),
    },
  ),
  'One overloaded agent beside a team of specialists',
)

const shapes = framesPicture(
  beats(
    {
      ...box('s1', 30, 40, 'Draft', '', C.blueSoft, 120, 50, 15),
      ...box('s2', 190, 40, 'Edit', '', C.blueSoft, 120, 50, 15),
      ...box('s3', 350, 40, 'Translate', '', C.blueSoft, 120, 50, 15),
      ...line('l1', 152, 65, 188, 65),
      ...line('l2', 312, 65, 348, 65),
      ...word('sl', 540, 70, 'in a line', C.ink2, 15),
      ...cap('sequential: an assembly line'),
    },
    {
      ...box('m', 220, 140, 'Manager', 'splits the work', C.ochreSoft, 160, 56, 15),
      ...box('w1', 90, 240, 'Worker', '', C.paper, 120, 48, 14),
      ...box('w2', 260, 240, 'Worker', '', C.paper, 120, 48, 14),
      ...box('w3', 430, 240, 'Worker', '', C.paper, 120, 48, 14),
      ...line('m1', 270, 200, 150, 235),
      ...line('m2', 300, 200, 320, 235),
      ...line('m3', 330, 200, 490, 235),
      ...cap('hierarchical: a manager hands out tasks and checks results'),
    },
    { ...word('c', 320, 330, 'or peers that discuss, or rivals whose best answer wins', C.ink2, 15), ...cap('pick the shape that matches the work', C.ink2) },
  ),
  'An assembly line and a manager with workers',
)

const refund = framesPicture(
  beats(
    { ...box('u', 230, 20, '“Refund my broken kettle”', '', C.paper3, 180, 50, 14), ...cap('a refund, handled by a small team') },
    {
      ...box('p', 30, 120, 'Planner', 'what’s needed?', C.blueSoft, 130, 56, 15),
      ...box('r', 180, 120, 'Retriever', 'find the order', C.blueSoft, 130, 56, 15),
      ...box('e', 330, 120, 'Executor', 'issue refund', C.ochreSoft, 130, 56, 15),
      ...box('v', 480, 120, 'Checker', 'policy OK?', C.sageSoft, 130, 56, 15),
      ...line('a', 162, 148, 178, 148),
      ...line('b', 312, 148, 328, 148),
      ...line('c', 462, 148, 478, 148),
      ...cap('plan, look up, act, check: four roles'),
    },
    { ...box('done', 200, 260, '₹1,499 refunded', 'checked before it went', C.sageSoft, 240, 60, 16), ...cap('the checker stops a wrong refund before money moves', C.sage) },
  ),
  'Four agents handling a refund',
)

const practice: PracticeItem[] = [
  { kind: 'choose', prompt: 'When is one agent enough?', options: ['When the task is focused and needs a few tools', 'Never'], answer: 0, explain: 'Add agents only when one gets overloaded.' },
  { kind: 'choose', prompt: 'Draft → edit → translate, each by its own agent, is…', options: ['Sequential', 'Competitive'], answer: 0, explain: 'An assembly line.' },
  { kind: 'choose', prompt: 'What does a checker agent add?', options: ['A review before anything irreversible happens', 'Speed'], answer: 0, explain: 'Quality gates catch mistakes early.' },
]

export default function MultiAgent() {
  return (
    <PictureLesson
      track="agents"
      lesson="multi-agent"
      scenes={[
        { title: 'Why a team', say: 'Too many tools and rules confuse one agent. Specialists stay sharp.', beats: [{ note: 'One agent.' }, { note: 'A team.' }], picture: why },
        { title: 'Team shapes', say: 'Assembly line, manager and workers, peers, or rivals.', beats: [{ note: 'Sequential.' }, { note: 'Hierarchical.' }, { note: 'Others.' }], picture: shapes },
        {
          title: 'A refund, by a team',
          say: 'Planner, retriever, executor and checker, each with one job.',
          beats: [{ note: 'The ask.' }, { note: 'Four roles.' }, { note: 'Done safely.' }],
          picture: refund,
        },
      ]}
      guesses={{ 2: { at: 1, q: 'The order is 40 days old and policy allows 30. Who should catch that?', options: ['The checker', 'Nobody, just refund it'], answer: 0 } }}
      examples={[
        { where: 'Software teams', code: 'coder, tester, reviewer agents' },
        { where: 'Content', code: 'researcher → writer → editor' },
        { where: 'Support', code: 'a router hands each ticket to a specialist' },
      ]}
      remember={['Start with one agent; split when it’s overloaded.', 'Shapes: line, manager, peers, rivals.', 'Give each agent one clear role.']}
      practice={practice}
    />
  )
}
