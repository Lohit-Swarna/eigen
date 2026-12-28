import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line } from './common'

const SETUP = `pip install google-adk
export GOOGLE_API_KEY="your-key"
adk create my_first_agent
adk web`

const stack = framesPicture(
  beats(
    { ...box('g', 220, 20, 'Gemini models', 'the brains', C.blueSoft, 200, 56, 15), ...cap('Google’s stack for agents, from the bottom up') },
    { ...box('v', 220, 100, 'Vertex AI', 'hosting, evaluation, model choice', C.paper, 200, 56, 14), ...line('gv', 320, 80, 320, 98), ...cap('Vertex AI hosts and evaluates the models') },
    { ...box('a', 220, 180, 'ADK', 'the kit you build agents with', C.ochreSoft, 200, 56, 15), ...line('va', 320, 160, 320, 178), ...cap('the Agent Development Kit is how you write agents in code') },
    {
      ...box('e', 40, 270, 'Agent Engine', 'runs them for you', C.sageSoft, 170, 56, 14),
      ...box('s', 235, 270, 'Search / RAG', 'your documents', C.sageSoft, 170, 56, 14),
      ...box('m', 430, 270, 'Model Armor', 'screens inputs/outputs', C.redSoft, 170, 56, 14),
      ...cap('plus hosting, retrieval and a safety filter around it', C.ink2),
    },
  ),
  'The layers of Google Cloud’s agent stack',
)

const start = framesPicture(
  beats(
    { ...box('i', 30, 150, 'install', 'pip install google-adk', C.paper, 140, 64, 13), ...cap('four steps to a running agent') },
    { ...box('k', 180, 150, 'key', 'set GOOGLE_API_KEY', C.paper, 140, 64, 13), ...line('a', 172, 182, 178, 182), ...cap('give it a way to call Gemini') },
    { ...box('c', 330, 150, 'create', 'adk create', C.paper, 140, 64, 13), ...line('b', 322, 182, 328, 182), ...cap('scaffold a folder with agent.py') },
    { ...box('w', 480, 150, 'try it', 'adk web', C.sageSoft, 130, 64, 13), ...line('c2', 472, 182, 478, 182), ...cap('a local page to chat with it and see every tool call', C.sage) },
  ),
  'Install, key, create, run',
)

const practice: PracticeItem[] = [
  { kind: 'choose', prompt: 'Which piece do you write agents with in code?', options: ['ADK', 'Model Armor'], answer: 0, explain: 'The Agent Development Kit.' },
  {
    kind: 'choose',
    prompt: 'What does adk web give you?',
    options: ['A local page to chat with your agent and inspect its steps', 'A public website'],
    answer: 0,
    explain: 'It’s your debugging window.',
  },
  { kind: 'choose', prompt: 'Which part screens prompts and replies for harmful content?', options: ['Model Armor', 'Agent Engine'], answer: 0, explain: 'A filter layer around the model.' },
]

export default function VertexAndAdk() {
  return (
    <PictureLesson
      track="agents"
      lesson="vertex-and-adk"
      scenes={[
        {
          title: 'The stack',
          say: 'Models at the bottom, the kit in the middle, hosting and safety around it.',
          beats: [{ note: 'Models.' }, { note: 'Vertex AI.' }, { note: 'ADK.' }, { note: 'Around it.' }],
          picture: stack,
        },
        {
          title: 'Your first run',
          say: 'Install, add a key, create, and open the dev page.',
          code: SETUP,
          lang: 'python',
          beats: [
            { line: 1, note: 'Install.' },
            { line: 2, note: 'A key.' },
            { line: 3, note: 'Create.' },
            { line: 4, note: 'Try it.' },
          ],
          picture: start,
        },
      ]}
      guesses={{ 1: { at: 2, q: 'You want to watch the agent’s tool calls as you chat. What do you run?', options: ['adk web', 'pip install'], answer: 0 } }}
      examples={[
        { where: 'Hosting', code: 'deploy to Agent Engine or Cloud Run' },
        { where: 'Your documents', code: 'Vertex AI Search as a retrieval tool' },
        { where: 'Safety', code: 'Model Armor screens what goes in and out' },
      ]}
      remember={['Gemini → Vertex AI → ADK.', 'Agent Engine runs agents for you.', 'adk web is your debugging window.']}
      practice={practice}
    />
  )
}
