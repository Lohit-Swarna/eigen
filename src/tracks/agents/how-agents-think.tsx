import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, word } from './common'

const toks = ['Book', ' a', ' table', ' for', ' four', ' at', ' 8', 'pm']
const tokens = framesPicture(
  beats(
    { ...word('s', 320, 80, 'Book a table for four at 8pm', C.ink, 22), ...cap('a model doesn’t read letters or words') },
    Object.assign(
      {},
      ...toks.map((t, i) => box(`t${i}`, 20 + i * 76, 160, t.trim() || '·', String(i + 1), i % 2 ? C.blueSoft : C.ochreSoft, 70, 56, 14)),
      cap('it reads tokens: chunks of text. This line is about 8'),
    ),
    { ...word('p', 320, 300, 'Each step: predict the next token', C.ink2, 18), ...cap('everything it does comes from predicting the next token, again and again', C.ink2) },
  ),
  'A sentence split into tokens',
)

const desk = framesPicture(
  beats(
    {
      d: { k: 'rect', x: 60, y: 60, w: 520, h: 260, stroke: C.ink, fill: C.paper },
      ...word('dl', 320, 50, 'the context window: everything it can see at once', C.ink3, 13),
      ...cap('the context window is the model’s desk'),
    },
    {
      ...box('a', 80, 80, 'instructions', '', C.blueSoft, 140, 50, 14),
      ...box('b', 240, 80, 'tool list', '', C.ochreSoft, 120, 50, 14),
      ...box('c', 380, 80, 'your question', '', C.sageSoft, 180, 50, 14),
      ...cap('instructions, tools and your question go on first'),
    },
    {
      ...box('e', 80, 150, 'tool result 1', '', C.paper3, 150, 50, 14),
      ...box('f', 250, 150, 'tool result 2', '', C.paper3, 150, 50, 14),
      ...box('g', 420, 150, 'tool result 3', '', C.paper3, 140, 50, 14),
      ...box('h', 80, 220, 'tool result 4 …', '', C.paper3, 480, 80, 14),
      ...cap('each loop piles on more. A long task can fill the desk', C.red),
    },
  ),
  'A desk filling up with instructions, a question and tool results',
)

const temp = framesPicture(
  beats(
    {
      ...box('l', 40, 80, 'temperature 0', 'same answer each time', C.blueSoft, 230, 70, 16),
      ...box('h', 370, 80, 'temperature 1', 'varies, more creative', C.redSoft, 230, 70, 16),
      ...cap('temperature sets how adventurous each pick is'),
    },
    {
      ...word('l2', 155, 220, '“Refund: 7 days.”', C.ink, 16),
      ...word('l3', 155, 250, '“Refund: 7 days.”', C.ink, 16),
      ...word('h2', 485, 220, '“Seven days, usually!”', C.ink, 16),
      ...word('h3', 485, 250, '“About a week.”', C.ink, 16),
      ...cap('agents that call tools want low temperature: predictable steps', C.ink2),
    },
  ),
  'Low temperature giving the same answer, high giving varied ones',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What does a language model do at each step?',
    options: ['Looks up the answer in a database', 'Predicts the next token'],
    answer: 1,
    explain: 'Everything else grows out of next-token prediction.',
  },
  {
    kind: 'choose',
    prompt: 'Why can an agent run out of room on a long task?',
    options: ['Every tool result is added to the context', 'Models forget after 10 minutes'],
    answer: 0,
    explain: 'Each loop adds more text. Summarise or trim old results.',
  },
  { kind: 'choose', prompt: 'An agent decides which tool to call. Which temperature suits it?', options: ['Low', 'High'], answer: 0, explain: 'You want the same, sensible choice every time.' },
  {
    kind: 'choose',
    prompt: 'Why is an LLM risky for exact maths, like adding 37 prices?',
    options: ['It predicts text, it doesn’t calculate', 'It can’t read numbers'],
    answer: 0,
    explain: 'Give it a calculator tool.',
  },
]

export default function HowAgentsThink() {
  return (
    <PictureLesson
      track="agents"
      lesson="how-agents-think"
      scenes={[
        {
          title: 'Tokens',
          say: 'A model reads text in chunks called tokens, and predicts the next one.',
          beats: [{ note: 'A sentence.' }, { note: 'Tokens.' }, { note: 'Predict the next.' }],
          picture: tokens,
        },
        {
          title: 'The desk',
          say: 'The context window is everything the model can see in one go.',
          beats: [{ note: 'An empty desk.' }, { note: 'The first things.' }, { note: 'It fills up.' }],
          picture: desk,
        },
        { title: 'Steady or adventurous', say: 'Temperature decides how varied the answers are.', beats: [{ note: 'Two settings.' }, { note: 'What comes out.' }], picture: temp },
      ]}
      guesses={{ 1: { at: 1, q: 'The agent makes four tool calls. What happens to the desk?', options: ['It fills with their results', 'It stays the same'], answer: 0 } }}
      examples={[
        { where: 'Billing', code: 'you pay per token, in and out' },
        { where: 'A long chat', code: 'old messages get summarised to save room' },
        { where: 'Routing', code: 'a small model for easy steps, a big one for hard ones' },
      ]}
      remember={['Models predict tokens.', 'The context window is a desk with a size limit.', 'Low temperature for steady, tool-using agents.']}
      practice={practice}
    />
  )
}
