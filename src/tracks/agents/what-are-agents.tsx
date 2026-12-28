import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { box, cap, line, word } from './common'

const two = framesPicture(
  beats(
    { ...box('q', 220, 20, 'Is my 7:10 train late?', 'you ask', C.paper3, 200, 60, 15), ...cap('the same question to two helpers') },
    {
      ...box('l', 40, 150, 'LLM alone', 'text in, text out', C.paper, 170, 70),
      ...line('a1', 270, 85, 140, 145),
      l2: { k: 'bubble', x: 170, y: 300, text: '“It’s usually on time.”' },
      ...cap('a model alone answers from memory, and may be out of date'),
    },
    {
      ...box('g', 430, 150, 'Agent', 'model + tools + a loop', C.sageSoft, 170, 70),
      ...line('a2', 370, 85, 500, 145),
      ...box('t', 470, 250, 'train_status(12007)', 'a tool', C.ochreSoft, 160, 50, 13),
      g2: { k: 'bubble', x: 500, y: 345, text: '“25 minutes late.”' },
      ...cap('an agent checks first, then answers', C.sage),
    },
  ),
  'A model answering from memory beside an agent that checks a live tool',
)

const parts = framesPicture(
  beats(
    { ...box('m', 245, 40, 'Model', 'the brain: reads, decides', C.blueSoft, 150, 70), ...cap('every agent has three parts') },
    { ...box('t', 60, 230, 'Tools', 'the hands: look up, do', C.ochreSoft, 150, 70), ...line('mt', 260, 115, 150, 225), ...cap('tools let it reach the world: search, a database, an email') },
    {
      ...box('o', 430, 230, 'Loop', 'think → act → observe', C.sageSoft, 150, 70),
      ...line('mo', 380, 115, 500, 225),
      ...line('to', 215, 265, 425, 265, C.ink3, '5 5'),
      ...cap('the loop runs it, step after step, until the job is done', C.ink2),
    },
  ),
  'Model, tools and loop: the three parts of an agent',
)

const ladder = framesPicture(
  beats(
    { ...box('l0', 30, 300, '0 · answers', 'chat only', C.paper, 120, 56, 14), ...cap('agents come in levels of independence') },
    { ...box('l1', 150, 240, '1 · uses tools', 'looks things up', C.blueSoft, 120, 56, 14), ...cap('level 1: one or two tool calls, like an order-status bot') },
    { ...box('l2', 270, 180, '2 · plans', 'many steps, adapts', C.sageSoft, 120, 56, 14), ...cap('level 2: plans several steps and changes course. Most real agents live here') },
    {
      ...box('l3', 390, 120, '3 · teams', 'agents together', C.ochreSoft, 120, 56, 14),
      ...box('l4', 510, 60, '4 · learns', 'improves itself', C.redSoft, 110, 56, 14),
      ...cap('3 and 4 are teams and self-improvers: powerful, and much harder to get right', C.ink2),
    },
  ),
  'A staircase of agent levels from 0 to 4',
)

const when = framesPicture(
  beats(
    { ...box('a', 40, 60, 'Translate this paragraph', 'one step, no live data', C.paper, 250, 60, 15), ...word('aa', 450, 95, 'a plain prompt', C.sage, 16), ...cap('not everything needs an agent') },
    {
      ...box('b', 40, 170, 'Find a cheaper flight and hold it', 'live data, several steps', C.paper, 250, 60, 15),
      ...word('bb', 450, 205, 'an agent', C.sage, 16),
      ...cap('reach for an agent when the path depends on what it finds'),
    },
    { ...box('c', 40, 280, 'Each extra loop', 'costs time and money', C.redSoft, 250, 60, 15), ...cap('every loop is another model call: slower and costlier than one prompt', C.red) },
  ),
  'Choosing between a prompt and an agent',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'What turns a language model into an agent?',
    options: ['A bigger model', 'Tools and a loop that lets it act and look again', 'A longer prompt'],
    answer: 1,
    explain: 'An agent is a model plus tools plus a loop of think, act, observe.',
  },
  {
    kind: 'choose',
    prompt: 'You need a poem about the monsoon. What do you use?',
    options: ['A single prompt', 'A multi-step agent'],
    answer: 0,
    explain: 'One step, no live data: a plain prompt is faster and cheaper.',
  },
  {
    kind: 'choose',
    prompt: 'Where do most agents in real use sit today?',
    options: ['Levels 1 and 2', 'Level 4'],
    answer: 0,
    explain: 'Tool use and multi-step plans. Teams and self-improving agents are still rare.',
  },
]

export default function WhatAreAgents() {
  return (
    <PictureLesson
      track="agents"
      lesson="what-are-agents"
      scenes={[
        {
          title: 'Talks, or checks?',
          say: 'A model alone answers from what it learned. An agent can go and check.',
          beats: [{ note: 'One question.' }, { note: 'A model guesses.' }, { note: 'An agent looks it up.' }],
          picture: two,
        },
        {
          title: 'Brain, hands, loop',
          say: 'Every agent is a model, some tools, and a loop that keeps it going.',
          beats: [{ note: 'The model.' }, { note: 'Tools.' }, { note: 'The loop.' }],
          picture: parts,
        },
        {
          title: 'Levels of independence',
          say: 'From answering, to using tools, to planning, to teams, to learning.',
          beats: [{ note: 'Level 0.' }, { note: 'Level 1.' }, { note: 'Level 2.' }, { note: 'Levels 3 and 4.' }],
          picture: ladder,
        },
        {
          title: 'Do you need one?',
          say: 'Use an agent when the steps depend on what it finds. Otherwise, a prompt.',
          beats: [{ note: 'A prompt.' }, { note: 'An agent.' }, { note: 'The cost.' }],
          picture: when,
        },
      ]}
      guesses={{ 0: { at: 1, q: 'The agent can call a train-status tool. What does it do before answering?', options: ['Checks the live status', 'Answers from memory'], answer: 0 } }}
      examples={[
        { where: 'Customer support', code: 'looks up your order, then answers' },
        { where: 'Coding assistants', code: 'reads files, runs tests, fixes, runs again' },
        { where: 'Research', code: 'searches, reads, compares, writes it up' },
      ]}
      remember={['Agent = model + tools + loop.', 'It decides its next step from what it sees.', 'If one prompt will do, use one prompt.']}
      practice={practice}
    />
  )
}
