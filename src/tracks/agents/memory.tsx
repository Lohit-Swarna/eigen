import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'
import { memoryPlay } from './memory.play'

const kinds = framesPicture(
  beats(
    { ...box('s', 40, 60, 'Short-term', 'this conversation', C.blueSoft, 180, 70), ...cap('an agent has more than one kind of memory') },
    {
      ...box('l', 240, 60, 'Long-term', 'kept between sessions', C.sageSoft, 180, 70),
      ...word('l2', 330, 170, '“prefers aisle seats”', C.ink2, 14),
      ...cap('long-term: facts it saves and finds again next time'),
    },
    {
      ...box('p', 440, 60, 'Procedural', 'how to do things', C.ochreSoft, 170, 70),
      ...word('p2', 525, 170, '“refunds: check the date first”', C.ink2, 14),
      ...cap('procedural: the steps it has learned to follow', C.ink2),
    },
  ),
  'Short-term, long-term and procedural memory',
)

const rag = framesPicture(
  beats(
    { ...box('m', 60, 80, 'Memory', 'about you', C.blueSoft, 200, 80), ...box('r', 380, 80, 'Retrieval', 'about the world', C.ochreSoft, 200, 80), ...cap('two different shelves') },
    {
      ...word('m2', 160, 210, '“Asha is vegetarian”', C.ink2, 15),
      ...word('r2', 480, 210, '“Menu: 40 dishes, 12 veg”', C.ink2, 15),
      ...cap('memory is personal; retrieval looks things up in documents'),
    },
    {
      ...line('mm', 160, 230, 300, 300),
      ...line('rr', 480, 230, 340, 300),
      ...box('a', 220, 300, 'Veg dishes for Asha', '', C.sageSoft, 200, 56, 15),
      ...cap('a good answer often needs both', C.sage),
    },
  ),
  'Memory about you beside retrieval from documents',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Putting the whole product catalogue in every request is…',
    options: ['Wasteful, and can push out what matters', 'Always best'],
    answer: 0,
    explain: 'Context engineering means choosing, not stuffing.',
  },
  { kind: 'choose', prompt: '“The user prefers aisle seats”, saved for next month, is…', options: ['Long-term memory', 'Short-term memory'], answer: 0, explain: 'It outlives the conversation.' },
  {
    kind: 'choose',
    prompt: 'Looking up today’s return policy in company documents is…',
    options: ['Retrieval (RAG)', 'Memory'],
    answer: 0,
    explain: 'Retrieval brings in knowledge about the world; memory is about the user.',
  },
]

export default function Memory() {
  return (
    <PictureLesson
      track="agents"
      lesson="memory"
      scenes={[
        {
          title: 'Kinds of memory',
          say: 'This conversation, things saved for later, and how to do things.',
          beats: [{ note: 'Short-term.' }, { note: 'Long-term.' }, { note: 'Procedural.' }],
          picture: kinds,
        },
        {
          title: 'Memory or retrieval?',
          say: 'Memory is about the user. Retrieval looks things up.',
          beats: [{ note: 'Two shelves.' }, { note: 'What’s on each.' }, { note: 'Both together.' }],
          picture: rag,
        },
      ]}
      guesses={{ 1: { at: 1, q: 'To suggest dishes for Asha, which does the agent need?', options: ['Both memory and the menu', 'Only the menu'], answer: 0 } }}
      play={{ title: 'Set the desk', prompt: 'Choose what the model gets to see. Watch the token count, then ask.', count: 3, node: memoryPlay }}
      examples={[
        { where: 'A shopping assistant', code: 'remembers sizes, looks up stock' },
        { where: 'A long chat', code: 'summarise old turns, keep the last few whole' },
        { where: 'A support bot', code: 'order + policy, not the whole history' },
      ]}
      remember={['Short-term, long-term and procedural memory.', 'Memory is personal; retrieval is knowledge.', 'Context engineering: the right things on the desk.']}
      practice={practice}
    />
  )
}
