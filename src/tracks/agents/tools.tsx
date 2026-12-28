import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'
import { toolsPlay } from './tools.play'

const call = framesPicture(
  beats(
    { ...box('m', 40, 60, 'Model', 'decides', C.blueSoft, 140, 70), ...box('c', 460, 60, 'Your code', 'runs things', C.ochreSoft, 140, 70), ...cap('the model and your code take turns') },
    { ...line('a', 185, 90, 455, 90), ...word('a1', 320, 75, 'get_weather("Pune")', C.ink, 14), ...cap('the model only writes a request: which tool, which inputs') },
    { ...box('w', 460, 200, 'weather API', '', C.paper3, 140, 60, 15), ...line('b', 530, 135, 530, 195), ...cap('your code makes the real call') },
    { ...line('r', 455, 110, 185, 110, C.sage), ...word('r1', 320, 135, '{ rain: 80% }', C.sage, 14), ...cap('the result goes back to the model, which writes the answer', C.sage) },
  ),
  'A model asking for a tool call and your code carrying it out',
)

const names = framesPicture(
  beats(
    {
      ...box('b1', 40, 60, 'do_thing(x)', 'what does it do?', C.redSoft, 250, 60, 15),
      ...box('b2', 40, 150, 'api_call(data)', 'which API?', C.redSoft, 250, 60, 15),
      ...cap('the model picks tools by their names and descriptions'),
    },
    {
      ...box('g1', 350, 60, 'get_order_by_id(id)', 'clear', C.sageSoft, 250, 60, 15),
      ...box('g2', 350, 150, 'create_support_ticket(…)', 'clear', C.sageSoft, 250, 60, 15),
      ...cap('say exactly what it does, one job per tool'),
    },
    { ...box('e', 160, 270, '“No order 4417. Check the ID.”', 'a useful error', C.paper3, 320, 60, 15), ...cap('and give errors it can act on, not just “failed”', C.ink2) },
  ),
  'Vague tool names beside clear ones',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Who actually runs a tool when an agent “calls” it?',
    options: ['The model', 'Your code'],
    answer: 1,
    explain: 'The model proposes the call. Your code decides whether and how to run it.',
  },
  { kind: 'choose', prompt: 'Which tool name will a model use best?', options: ['process(data)', 'cancel_order(order_id)'], answer: 1, explain: 'Specific names and one job per tool.' },
  {
    kind: 'choose',
    prompt: 'An agent only summarises web pages. Should it have send_email?',
    options: ['No, give each task only what it needs', 'Yes, more tools is better'],
    answer: 0,
    explain: 'Every extra tool is one more way things can go wrong.',
  },
]

export default function Tools() {
  return (
    <PictureLesson
      track="agents"
      lesson="tools"
      scenes={[
        {
          title: 'Asking, not doing',
          say: 'The model asks for a tool. Your code runs it and hands back the result.',
          beats: [{ note: 'Two players.' }, { note: 'A request.' }, { note: 'The real call.' }, { note: 'The result.' }],
          picture: call,
        },
        { title: 'Names matter', say: 'A model picks tools by name and description. Make them obvious.', beats: [{ note: 'Vague.' }, { note: 'Clear.' }, { note: 'Useful errors.' }], picture: names },
      ]}
      guesses={{ 0: { at: 1, q: 'The model wrote get_weather("Pune"). Who fetches the forecast?', options: ['Your code', 'The model'], answer: 0 } }}
      play={{ title: 'Hand out the tools', prompt: 'Tick the tools, run the agent, and watch it think, act and observe.', count: 3, node: toolsPlay }}
      examples={[
        { where: 'Your own systems', code: 'get_order_by_id, create_ticket' },
        { where: 'Built in', code: 'web search, code execution' },
        { where: 'Agent as a tool', code: 'a trip agent calls a flight-search agent' },
      ]}
      remember={['The model proposes; your code executes.', 'Clear names, one job each, helpful errors.', 'Only the tools the task needs.']}
      practice={practice}
    />
  )
}
