import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'

const two = framesPicture(
  beats(
    {
      ...box('p', 40, 40, 'Plan, then do', 'list every step first', C.blueSoft, 240, 64, 16),
      ...box('r', 360, 40, 'Step by step', 'decide each move as you go', C.ochreSoft, 240, 64, 16),
      ...cap('two ways to tackle a big task'),
    },
    {
      ...word('p2', 160, 160, 'good when the path is known', C.ink2, 15),
      ...word('p3', 160, 185, 'like moving house', C.ink3, 14),
      ...word('r2', 480, 160, 'good when you can’t see ahead', C.ink2, 15),
      ...word('r3', 480, 185, 'like finding a lost parcel', C.ink3, 14),
      ...cap('each fits a different kind of job'),
    },
    { ...box('m', 170, 260, 'A rough plan, revised as you go', 'what most agents do', C.sageSoft, 300, 64, 16), ...cap('in practice: a light plan, checked after every step', C.sage) },
  ),
  'Planning ahead beside deciding step by step',
)

const tree = framesPicture(
  beats(
    { ...box('g', 220, 20, 'Organise a wedding', 'the goal', C.paper3, 200, 56, 15), ...cap('hierarchical planning: big goals into smaller ones') },
    {
      ...box('a', 30, 130, 'Venue', '', C.blueSoft, 130, 50, 15),
      ...box('b', 180, 130, 'Food', '', C.blueSoft, 130, 50, 15),
      ...box('c', 330, 130, 'Guests', '', C.blueSoft, 130, 50, 15),
      ...box('d', 480, 130, 'Music', '', C.blueSoft, 130, 50, 15),
      ...line('ga', 280, 80, 95, 125),
      ...line('gb', 300, 80, 245, 125),
      ...line('gc', 340, 80, 395, 125),
      ...line('gd', 360, 80, 545, 125),
      ...cap('each part is a goal of its own'),
    },
    {
      ...box('b1', 120, 240, 'taste menus', '', C.sageSoft, 120, 44, 13),
      ...box('b2', 250, 240, 'book caterer', '', C.sageSoft, 120, 44, 13),
      ...line('bb1', 230, 185, 180, 235),
      ...line('bb2', 260, 185, 310, 235),
      ...cap('and breaks down again, until each step is one clear action', C.ink2),
    },
  ),
  'A wedding broken into parts and then into actions',
)

const replan = framesPicture(
  beats(
    {
      ...box('s1', 30, 80, 'Book 8:10 train', '', C.sageSoft, 170, 60, 15),
      ...box('s2', 235, 80, 'Taxi to office', '', C.paper, 170, 60, 15),
      ...box('s3', 440, 80, 'Meeting at 11', '', C.paper, 170, 60, 15),
      ...cap('a plan for the morning'),
    },
    { s1: { fill: C.redSoft, kind: 'cancelled' }, ...cap('a step fails: the train is cancelled', C.red) },
    {
      ...box('n1', 30, 220, 'Book 8:40 bus', 're-planned', C.sageSoft, 170, 60, 15),
      ...line('nn', 115, 145, 115, 215, C.sage),
      s2: { fill: C.blueSoft },
      ...cap('re-plan from where you are; the goal is the same', C.sage),
    },
  ),
  'A morning plan re-planned after a cancelled train',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'You’re tracking down why a payment failed. Which approach fits?',
    options: ['Step by step, deciding from what each check shows', 'A fixed plan written in advance'],
    answer: 0,
    explain: 'You can’t know the path until you see the clues.',
  },
  { kind: 'choose', prompt: 'When should an agent re-plan?', options: ['When a step fails or the facts change', 'Never, plans are final'], answer: 0, explain: 'Keep the goal; change the route.' },
  {
    kind: 'choose',
    prompt: 'Breaking “launch the app” into “write the store page”, “record the video”… is…',
    options: ['Hierarchical planning', 'Reflection'],
    answer: 0,
    explain: 'Goals into sub-goals into actions.',
  },
]

export default function Planning() {
  return (
    <PictureLesson
      track="agents"
      lesson="planning"
      scenes={[
        {
          title: 'Plan or improvise',
          say: 'Plan ahead when the path is clear; decide as you go when it isn’t.',
          beats: [{ note: 'Two ways.' }, { note: 'When each fits.' }, { note: 'The middle way.' }],
          picture: two,
        },
        { title: 'Goals inside goals', say: 'Break a big goal into parts, and parts into single actions.', beats: [{ note: 'The goal.' }, { note: 'Parts.' }, { note: 'Actions.' }], picture: tree },
        { title: 'Re-plan', say: 'When a step fails, keep the goal and change the route.', beats: [{ note: 'The plan.' }, { note: 'A step fails.' }, { note: 'A new route.' }], picture: replan },
      ]}
      guesses={{ 2: { at: 1, q: 'The 8:10 train is cancelled. What should the agent do?', options: ['Find another way to the 11 o’clock meeting', 'Cancel the meeting'], answer: 0 } }}
      examples={[
        { where: 'Coding agents', code: 'plan the change → edit → test → adjust' },
        { where: 'Travel', code: 'book in order, re-book when one falls through' },
        { where: 'Research', code: 'questions → sub-questions → searches' },
      ]}
      remember={['Plan when the path is known.', 'Break goals down until each step is one action.', 'Re-plan when reality changes.']}
      practice={practice}
    />
  )
}
