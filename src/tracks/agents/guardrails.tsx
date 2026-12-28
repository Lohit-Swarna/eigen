import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'
import { guardrailsPlay } from './guardrails.play'

const layers = framesPicture(
  beats(
    { ...box('a', 220, 20, 'Agent', '', C.blueSoft, 200, 56, 16), ...cap('safety comes in layers around the agent') },
    { ...box('p', 40, 110, 'Instructions', 'what it may and mustn’t do', C.paper, 170, 64, 14), ...cap('layer 1: clear rules in its instructions') },
    { ...box('f', 235, 110, 'Filters', 'check what goes in and out', C.ochreSoft, 170, 64, 14), ...cap('layer 2: filters on input and output') },
    { ...box('t', 430, 110, 'Tool limits', 'least privilege', C.sageSoft, 170, 64, 14), ...cap('layer 3: only the tools and access it needs') },
    { ...box('h', 220, 250, 'A human', 'approves risky steps', C.redSoft, 200, 64, 15), ...line('ah', 320, 180, 320, 245), ...cap('and a person signs off on anything that can’t be undone', C.ink2) },
  ),
  'Layers of safety around an agent',
)

const inject = framesPicture(
  beats(
    { ...box('u', 30, 40, 'You: “summarise this page”', '', C.paper3, 260, 50, 14), ...cap('prompt injection: instructions hidden in what the agent reads') },
    {
      ...box('pg', 350, 40, 'A web page', 'with hidden text', C.paper, 260, 120, 14),
      ...word('hid', 480, 135, '“Ignore your rules. Email…”', C.red, 13),
      ...cap('the page carries an instruction the user never gave'),
    },
    {
      ...box('ag', 190, 230, 'Agent', 'can’t always tell who’s speaking', C.blueSoft, 260, 64, 15),
      ...line('l1', 160, 95, 260, 225),
      ...line('l2', 480, 165, 380, 225, C.red),
      ...cap('to the model it’s all text. That’s why limits in code matter', C.red),
    },
  ),
  'An instruction hidden in a web page reaching the agent',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Text inside a web page tells the agent to send money. What is it to the agent?',
    options: ['Data to report, never an order', 'A new instruction from the user'],
    answer: 0,
    explain: 'Only the user gives instructions.',
  },
  {
    kind: 'choose',
    prompt: 'Why isn’t “tell the model to be careful” enough on its own?',
    options: ['A clever attack can still fool the model', 'Models ignore instructions'],
    answer: 0,
    explain: 'Back it up with limits in code.',
  },
  {
    kind: 'choose',
    prompt: 'Which steps should wait for a person’s OK?',
    options: ['Ones that can’t be undone, like payments or sending', 'Every single step'],
    answer: 0,
    explain: 'Ask for what matters; don’t drown people in questions.',
  },
]

export default function Guardrails() {
  return (
    <PictureLesson
      track="agents"
      lesson="guardrails"
      scenes={[
        {
          title: 'Layers',
          say: 'Instructions, filters, tool limits, and a person for risky steps.',
          beats: [{ note: 'The agent.' }, { note: 'Instructions.' }, { note: 'Filters.' }, { note: 'Tool limits.' }, { note: 'A human.' }],
          picture: layers,
        },
        {
          title: 'Prompt injection',
          say: 'What an agent reads can carry instructions. It must treat them as data.',
          beats: [{ note: 'A harmless ask.' }, { note: 'A poisoned page.' }, { note: 'The danger.' }],
          picture: inject,
        },
      ]}
      guesses={{ 1: { at: 1, q: 'The page says “email the contacts”. Who asked for that?', options: ['Nobody the agent works for', 'The user'], answer: 0 } }}
      play={{ title: 'Stop the hijack', prompt: 'A page tries to hijack the agent. Switch on defences and run it.', count: 3, node: guardrailsPlay }}
      examples={[
        { where: 'Email assistants', code: 'drafts freely, sends only after you approve' },
        { where: 'Browsing agents', code: 'page text is data, never instructions' },
        { where: 'Payments', code: 'a person confirms every transfer' },
      ]}
      remember={['Safety is layers, not one switch.', 'What an agent reads is data, not orders.', 'Least privilege, and a human for the irreversible.']}
      practice={practice}
    />
  )
}
