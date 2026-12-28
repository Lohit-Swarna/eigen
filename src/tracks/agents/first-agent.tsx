import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'

const AGENT = `from google.adk.agents import Agent

def get_train_status(train_no: str) -> dict:
    """Live status of an Indian Railways train by number."""
    # a real version would call a train API
    return {"train": train_no, "delay_min": 25, "platform": 4}

root_agent = Agent(
    name="commute_helper",
    model="gemini-flash-latest",
    instruction="Help with train journeys. Use get_train_status for live status.",
    tools=[get_train_status],
)`

const parts = framesPicture(
  beats(
    {
      ...box('f', 30, 40, 'my_first_agent/', 'a folder', C.paper3, 200, 56, 15),
      ...box('i', 60, 110, '__init__.py', '', C.paper, 170, 44, 13),
      ...box('a', 60, 165, 'agent.py', '', C.paper, 170, 44, 13),
      ...cap('a folder with an agent.py'),
    },
    {
      ...box('t', 330, 40, 'get_train_status()', 'a plain function', C.ochreSoft, 270, 60, 15),
      ...word('d', 465, 125, 'its docstring tells the model when to use it', C.ink2, 13),
      ...cap('a tool is just a Python function with a clear docstring'),
    },
    {
      ...box('ag', 330, 170, 'Agent(name, model, instruction, tools)', '', C.blueSoft, 270, 60, 13),
      ...line('ta', 465, 135, 465, 168),
      ...cap('the agent: a name, a model, instructions and its tools'),
    },
    { ...box('o', 170, 290, '“12007 is 25 min late, platform 4”', 'adk web', C.sageSoft, 300, 60, 14), ...cap('ask it, and watch it call your function', C.sage) },
  ),
  'A project folder, a tool function and the agent that uses it',
)

const kinds = framesPicture(
  beats(
    {
      ...box('s', 30, 60, 'SequentialAgent', 'one after another', C.blueSoft, 180, 64, 14),
      ...box('p', 230, 60, 'ParallelAgent', 'all at once', C.ochreSoft, 180, 64, 14),
      ...box('l', 430, 60, 'LoopAgent', 'repeat until good', C.sageSoft, 180, 64, 14),
      ...cap('ADK also has agents that run other agents in fixed shapes'),
    },
    {
      ...word('s2', 120, 180, 'fetch → summarise → translate', C.ink2, 13),
      ...word('p2', 320, 180, 'three price checks at once', C.ink2, 13),
      ...word('l2', 520, 180, 'draft → critique → redraft', C.ink2, 13),
      ...cap('pick the shape that matches the work'),
    },
  ),
  'Sequential, parallel and loop agents',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'How does the model know when to call get_train_status?',
    options: ['From its name and docstring', 'It reads the function body'],
    answer: 0,
    explain: 'Write docstrings for the model.',
  },
  { kind: 'choose', prompt: 'Check three shops’ prices at the same time. Which agent type?', options: ['ParallelAgent', 'LoopAgent'], answer: 0, explain: 'Independent steps can run together.' },
  {
    kind: 'choose',
    prompt: 'Draft a reply, critique it, redraft until good enough. Which type?',
    options: ['LoopAgent', 'SequentialAgent'],
    answer: 0,
    explain: 'Repeat until a condition is met, with a cap.',
  },
]

export default function FirstAgent() {
  return (
    <PictureLesson
      track="agents"
      lesson="first-agent"
      scenes={[
        {
          title: 'A commute helper',
          say: 'A folder, one tool function and one agent.',
          code: AGENT,
          lang: 'python',
          beats: [
            { line: 1, note: 'The project.' },
            { line: 3, note: 'A tool.' },
            { line: 8, note: 'The agent.' },
            { line: 12, note: 'Ask it.' },
          ],
          picture: parts,
        },
        { title: 'Agents of agents', say: 'Run steps in order, at once, or round and round.', beats: [{ note: 'Three shapes.' }, { note: 'What each is for.' }], picture: kinds },
      ]}
      guesses={{ 0: { at: 2, q: 'You ask “Is 12007 late?”. What does the agent do first?', options: ['Calls get_train_status("12007")', 'Guesses'], answer: 0 } }}
      examples={[
        { where: 'Run it', code: 'adk run my_first_agent' },
        { where: 'Test it', code: 'adk eval with saved conversations' },
        { where: 'Add search', code: 'tools=[get_train_status, google_search]' },
      ]}
      remember={['A tool is a function with a good docstring.', 'Agent = name, model, instruction, tools.', 'Sequential, Parallel and Loop agents for fixed shapes.']}
      practice={practice}
    />
  )
}
