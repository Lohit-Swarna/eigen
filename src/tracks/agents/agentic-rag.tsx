import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'

const basic = framesPicture(
  beats(
    { ...box('q', 30, 150, 'Question', '', C.paper3, 120, 60, 15), ...cap('basic RAG: one search, then answer') },
    {
      ...box('s', 190, 150, 'Search docs', 'once', C.blueSoft, 130, 60, 15),
      ...line('a', 152, 180, 188, 180),
      ...box('d', 360, 150, 'Top 3 chunks', '', C.ochreSoft, 120, 60, 15),
      ...line('b', 322, 180, 358, 180),
      ...cap('it searches once and takes whatever comes back'),
    },
    {
      ...box('ans', 500, 150, 'Answer', '', C.sageSoft, 110, 60, 15),
      ...line('c', 482, 180, 498, 180),
      ...word('w', 320, 300, 'if the search missed, the answer is wrong', C.red, 15),
      ...cap('no second look: a bad search means a bad answer', C.red),
    },
  ),
  'A one-shot search-then-answer pipeline',
)

const agentic = framesPicture(
  beats(
    { ...box('q', 30, 40, '“Is the new phone better for photos than mine?”', '', C.paper3, 580, 50, 14), ...cap('agentic RAG: the agent runs the searches') },
    {
      ...box('s1', 30, 130, 'search: new phone camera', '', C.blueSoft, 270, 50, 13),
      ...box('s2', 340, 130, 'search: my phone model camera', '', C.blueSoft, 270, 50, 13),
      ...cap('it splits the question into searches it can actually answer'),
    },
    { ...box('ch', 160, 220, 'Results thin? Search again, reworded', 'check, refine', C.ochreSoft, 320, 56, 14), ...cap('it judges the results and searches again if they’re weak') },
    { ...box('v', 160, 310, 'Answer, checked against sources', 'verify', C.sageSoft, 320, 56, 14), ...cap('and checks its answer against what it found', C.sage) },
  ),
  'An agent splitting a question, re-searching and verifying',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What makes RAG “agentic”?',
    options: ['The agent decides what, when and how often to search', 'Using a bigger database'],
    answer: 0,
    explain: 'Plan, search, judge, refine, verify.',
  },
  {
    kind: 'choose',
    prompt: 'The first search returns nothing useful. An agentic RAG system…',
    options: ['Rewords and searches again', 'Answers anyway'],
    answer: 0,
    explain: 'That’s the main difference from basic RAG.',
  },
  {
    kind: 'choose',
    prompt: '“Compare these two phones” needs…',
    options: ['Two searches, then a comparison', 'One search for both names'],
    answer: 0,
    explain: 'Break a question that spans documents into parts.',
  },
]

export default function AgenticRag() {
  return (
    <PictureLesson
      track="agents"
      lesson="agentic-rag"
      scenes={[
        { title: 'Search once', say: 'Basic RAG searches once and answers from whatever it got.', beats: [{ note: 'A question.' }, { note: 'One search.' }, { note: 'An answer.' }], picture: basic },
        {
          title: 'Search like a researcher',
          say: 'An agent plans searches, judges results, tries again, and checks its answer.',
          beats: [{ note: 'The question.' }, { note: 'Split it.' }, { note: 'Refine.' }, { note: 'Verify.' }],
          picture: agentic,
        },
      ]}
      guesses={{ 0: { at: 1, q: 'The search missed the one document that mattered. What does basic RAG do?', options: ['Answers anyway, probably wrong', 'Searches again'], answer: 0 } }}
      examples={[
        { where: 'Company help desks', code: 'search policy → check date → answer with source' },
        { where: 'Shopping', code: 'compare specs across two product pages' },
        { where: 'Legal or medical lookup', code: 'cross-check two sources before answering' },
      ]}
      remember={['Basic RAG: one search, one answer.', 'Agentic RAG: plan, search, judge, refine.', 'Verify the answer against its sources.']}
      practice={practice}
    />
  )
}
