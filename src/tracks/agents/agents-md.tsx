import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'

const FILE = `# AGENTS.md

## Commands
- Install: npm install
- Test: npm test   (run before every commit)

## Code style
- TypeScript, single quotes, no semicolons

## Do not modify
- src/generated/ (built by a script)`

const packet = framesPicture(
  beats(
    { ...box('r', 40, 80, 'README.md', 'for people', C.paper, 220, 80, 17), ...cap('a README welcomes people to a project') },
    { ...box('a', 380, 80, 'AGENTS.md', 'for coding agents', C.ochreSoft, 220, 80, 17), ...cap('AGENTS.md is the welcome packet for coding agents') },
    {
      ...word('w', 320, 240, 'how to build · how to test · house rules · what not to touch', C.ink2, 15),
      ...word('w2', 320, 280, 'one open format, read by many different coding agents', C.ink3, 14),
      ...cap('', C.ink2),
    },
  ),
  'A README for people beside an AGENTS.md for agents',
)

const tree = framesPicture(
  beats(
    { ...box('root', 220, 30, 'AGENTS.md', 'whole repo', C.ochreSoft, 200, 56, 15), ...cap('in a big repo, files can nest') },
    {
      ...box('w', 60, 170, 'web/AGENTS.md', 'frontend rules', C.blueSoft, 200, 56, 14),
      ...box('a', 380, 170, 'api/AGENTS.md', 'backend rules', C.blueSoft, 200, 56, 14),
      ...line('l1', 280, 90, 160, 165),
      ...line('l2', 360, 90, 480, 165),
      ...cap('the nearest file wins for the code you’re working in', C.ink2),
    },
  ),
  'Nested AGENTS.md files in a large repository',
)

const practice: PracticeItem[] = [
  { kind: 'choose', prompt: 'Who is AGENTS.md written for?', options: ['Coding agents working in the repo', 'Website visitors'], answer: 0, explain: 'It’s the briefing an agent reads first.' },
  { kind: 'choose', prompt: 'What belongs in it?', options: ['Exact commands, tests, style and boundaries', 'The company history'], answer: 0, explain: 'Specific, actionable, short.' },
  {
    kind: 'choose',
    prompt: 'An agent keeps editing a generated folder. What do you add?',
    options: ['A “Do not modify” line naming it', 'Nothing'],
    answer: 0,
    explain: 'Fix the file when you see the agent go wrong.',
  },
]

export default function AgentsMd() {
  return (
    <PictureLesson
      track="agents"
      lesson="agents-md"
      scenes={[
        {
          title: 'A welcome packet',
          say: 'AGENTS.md tells a coding agent how this project works.',
          code: FILE,
          lang: 'python',
          beats: [
            { line: 1, note: 'For people.' },
            { line: 1, note: 'For agents.' },
            { line: 3, note: 'What’s in it.' },
          ],
          picture: packet,
        },
        { title: 'Nested rules', say: 'Big repos can have one per folder; the nearest applies.', beats: [{ note: 'The root.' }, { note: 'Per folder.' }], picture: tree },
      ]}
      guesses={{ 0: { at: 1, q: 'You add “run npm test before every commit”. What should a good agent do?', options: ['Run the tests before committing', 'Ignore it'], answer: 0 } }}
      examples={[
        { where: 'Commands', code: 'Test: npm test' },
        { where: 'Boundaries', code: 'Do not modify: migrations/' },
        { where: 'Style', code: 'Prefer small functions; no default exports' },
      ]}
      remember={['A README for agents.', 'Commands, tests, style, boundaries.', 'Keep it short; fix it when agents slip.']}
      practice={practice}
    />
  )
}
