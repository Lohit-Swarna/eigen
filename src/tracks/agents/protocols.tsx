import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'

const nm = framesPicture(
  beats(
    Object.assign(
      {},
      ...[0, 1, 2].map((i) => box(`a${i}`, 40, 60 + i * 100, `Agent ${i + 1}`, '', C.blueSoft, 120, 50, 14)),
      ...[0, 1, 2, 3].map((j) => box(`t${j}`, 480, 40 + j * 80, `Tool ${j + 1}`, '', C.ochreSoft, 120, 50, 14)),
      cap('3 agents, 4 tools'),
    ),
    Object.assign({}, ...[0, 1, 2].flatMap((i) => [0, 1, 2, 3].map((j) => line(`l${i}${j}`, 162, 85 + i * 100, 478, 65 + j * 80, C.red))), cap('without a standard, 12 custom connections')),
    Object.assign(
      {},
      ...[0, 1, 2].flatMap((i) => [0, 1, 2, 3].map((j) => ({ [`l${i}${j}`]: null }))),
      box('mcp', 260, 150, 'MCP', 'one shared plug', C.sageSoft, 120, 60, 16),
      ...[0, 1, 2].map((i) => line(`x${i}`, 162, 85 + i * 100, 258, 180, C.sage)),
      ...[0, 1, 2, 3].map((j) => line(`y${j}`, 382, 180, 478, 65 + j * 80, C.sage)),
      cap('with a standard, each side plugs in once', C.sage),
    ),
  ),
  'Twelve custom links replaced by one shared standard',
)

const two = framesPicture(
  beats(
    { ...box('ag', 230, 40, 'Your agent', '', C.blueSoft, 180, 56, 16), ...cap('two kinds of conversation') },
    { ...box('m', 40, 200, 'MCP', 'agent ↔ tools and data', C.ochreSoft, 220, 70, 16), ...line('am', 280, 100, 150, 195), ...cap('MCP connects an agent to tools: a plug and socket') },
    {
      ...box('a2', 380, 200, 'A2A', 'agent ↔ other agents', C.sageSoft, 220, 70, 16),
      ...line('aa', 360, 100, 490, 195),
      ...word('card', 490, 300, 'each agent publishes an “agent card”', C.ink2, 13),
      ...cap('A2A lets agents find each other and hand off tasks: a phone call between colleagues', C.ink2),
    },
  ),
  'MCP for tools and A2A for other agents',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Your agent needs to read a company database through a standard connector. Which protocol?',
    options: ['MCP', 'A2A'],
    answer: 0,
    explain: 'MCP connects agents to tools and data.',
  },
  { kind: 'choose', prompt: 'Your travel agent asks a separate hotel-booking agent to handle a stay. Which protocol?', options: ['A2A', 'MCP'], answer: 0, explain: 'Agent to agent.' },
  { kind: 'choose', prompt: 'How does an A2A agent advertise what it can do?', options: ['An agent card', 'A screenshot'], answer: 0, explain: 'A small JSON description at a well-known address.' },
]

export default function Protocols() {
  return (
    <PictureLesson
      track="agents"
      lesson="protocols"
      scenes={[
        {
          title: 'Too many cables',
          say: 'Every agent wired to every tool doesn’t scale. A standard plug does.',
          beats: [{ note: '3 × 4.' }, { note: '12 links.' }, { note: 'One standard.' }],
          picture: nm,
        },
        { title: 'MCP and A2A', say: 'MCP for tools and data. A2A for talking to other agents.', beats: [{ note: 'Your agent.' }, { note: 'MCP.' }, { note: 'A2A.' }], picture: two },
      ]}
      guesses={{ 0: { at: 0, q: '3 agents each need their own link to 4 tools. How many links?', options: ['12', '7'], answer: 0 } }}
      examples={[
        { where: 'An MCP server', code: 'exposes tools like query_database' },
        { where: 'An agent card', code: '/.well-known/agent-card.json' },
        { where: 'Together', code: 'agents talk over A2A, each uses tools over MCP' },
      ]}
      remember={['Standards turn N × M into N + M.', 'MCP: agent to tools.', 'A2A: agent to agent.']}
      practice={practice}
    />
  )
}
