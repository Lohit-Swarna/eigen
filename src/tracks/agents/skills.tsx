import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, word } from './common'

const SKILL = `---
name: code-review
description: Review a pull request for security, tests and naming.
  Use when asked to review code or a PR.
---

# Code review
1. Security: look for secrets and unsafe input.
2. Tests: is every change covered?
3. Names: clear, consistent.
Report findings as a short list, worst first.`

const levels = framesPicture(
  beats(
    { ...box('l1', 40, 50, 'Level 1 · name + description', 'always loaded, a few lines', C.sageSoft, 560, 56, 15), ...cap('a skill is a recipe card the agent pulls out when needed') },
    { ...box('l2', 40, 140, 'Level 2 · the instructions', 'loaded when the skill is chosen', C.blueSoft, 560, 56, 15), ...cap('the full steps arrive only when the task calls for them') },
    {
      ...box('l3', 40, 230, 'Level 3 · scripts and files', 'opened only if a step needs one', C.ochreSoft, 560, 56, 15),
      ...cap('extras stay closed until they’re used. The desk stays clear', C.ink2),
    },
  ),
  'Three levels of a skill, loaded only as needed',
)

const compare = framesPicture(
  beats(
    {
      ...box('t', 30, 120, 'Tool', 'one action: send_email', C.ochreSoft, 180, 70, 15),
      ...box('m', 230, 120, 'MCP', 'a way to plug tools in', C.blueSoft, 180, 70, 15),
      ...box('s', 430, 120, 'Skill', 'know-how: how to do a job', C.sageSoft, 180, 70, 15),
      ...cap('three different things'),
    },
    { ...word('w', 320, 280, 'a skill can say which tools to use, and how', C.ink2, 16), ...cap('they work together', C.ink2) },
  ),
  'Tools, MCP and skills side by side',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Which part of a skill is always in the agent’s context?',
    options: ['Its name and description', 'Every script it has'],
    answer: 0,
    explain: 'Progressive disclosure keeps the rest out until needed.',
  },
  {
    kind: 'choose',
    prompt: 'Why does the description matter so much?',
    options: ['The agent uses it to decide when to use the skill', 'It sets the font'],
    answer: 0,
    explain: 'Say what it does and when to use it.',
  },
  { kind: 'choose', prompt: '“How we review a pull request here” is best written as…', options: ['A skill', 'A single tool'], answer: 0, explain: 'Know-how, not one action.' },
]

export default function Skills() {
  return (
    <PictureLesson
      track="agents"
      lesson="skills"
      scenes={[
        {
          title: 'Recipe cards',
          say: 'A skill’s summary is always visible; its steps load when needed.',
          code: SKILL,
          lang: 'python',
          beats: [
            { line: 2, note: 'Name and description.' },
            { line: 7, note: 'The instructions.' },
            { line: 11, note: 'Extras on demand.' },
          ],
          picture: levels,
        },
        { title: 'Tool, MCP, skill', say: 'A tool does one thing, MCP plugs tools in, a skill knows how.', beats: [{ note: 'Three things.' }, { note: 'Together.' }], picture: compare },
      ]}
      guesses={{ 0: { at: 0, q: 'An agent has 50 skills installed. What sits in its context all the time?', options: ['50 short descriptions', 'All 50 full instructions'], answer: 0 } }}
      examples={[
        { where: 'A skill folder', code: 'code-review/SKILL.md (+ scripts/)' },
        { where: 'Frontmatter', code: 'name and description are required' },
        { where: 'Good skills', code: 'one domain, clear steps, example output' },
      ]}
      remember={['A skill is a recipe card in a folder.', 'Name and description always; the rest on demand.', 'Skills hold know-how; tools do actions.']}
      practice={practice}
    />
  )
}
