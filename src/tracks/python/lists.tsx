import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture, type Frame } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { pyInside } from '../../components/picture/py'
import { PythonLab } from '../../components/python/TracePlayer'
import snapshots from './lists.snapshots.json'
import snippets from './lists.snippets.json'
import { listsPlay } from './lists.play'

const inside = (k: string) => pyInside(snippets, snapshots, k)
const car = (x: number, y: number, value: string, w = 130, fill: string = C.paper) => ({ k: 'crate' as const, x, y, value, w, h: 64, size: 15, fill })
const idx = (x: number, y: number, t: string, c: string = C.ink3) => ({
  k: 'text' as const,
  x,
  y,
  text: t,
  mono: true,
  size: 13,
  c,
})

const train = framesPicture(
  beats(
    {
      a: car(60, 150, 'Kesariya'),
      b: car(220, 150, 'Raataan…'),
      c: car(380, 150, 'Tum Hi Ho'),
      i0: idx(125, 135, '[0]'),
      i1: idx(285, 135, '[1]'),
      i2: idx(445, 135, '[2]'),
      m1: idx(445, 245, '[-1]', C.blue),
    },
    {
      a: { fill: C.redSoft },
      first: { k: 'tag', x: 72, y: 90, text: 'first' },
    },
    {
      c: { fill: C.blueSoft },
      last: { k: 'tag', x: 392, y: 280, text: 'last', c: C.blue },
    },
    { n: { k: 'bubble', x: 560, y: 120, text: 'len 3' } },
  ),
  'A playlist drawn as a train of three carriages, numbered from 0',
)

const songs = framesPicture(
  beats(
    { k: car(40, 160, 'Kesariya', 112), t: car(170, 160, 'Tum Hi Ho', 112) },
    { f: car(300, 160, 'Kun Faya…', 112, C.sageSoft) },
    { i: car(170, 70, 'Ilahi', 112, C.sageSoft) },
    { i: { y: 160 }, t: { x: 300 }, f: { x: 430 } },
    { t: { y: 290 }, gone: idx(356, 380, 'removed') },
    { t: null, gone: null, i: { x: 170 }, f: { x: 300 } },
    {
      f: { y: 290 },
      last: { k: 'tag', x: 314, y: 250, text: 'last', c: C.blue },
    },
  ),
  'Songs join and leave the playlist: added at the end, slotted in, removed, popped',
)

const temps = [31, 33, 30, 29, 34, 35, 32]
const day = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const base: Frame = Object.fromEntries(
  temps.map((t, i) => [
    `d${i}`,
    {
      k: 'crate' as const,
      x: 30 + i * 84,
      y: 170,
      value: String(t),
      w: 68,
      h: 56,
      size: 18,
      kind: day[i],
    },
  ]),
)
const lift = (ids: number[], fill: string) => Object.fromEntries(temps.map((_, i) => [`d${i}`, ids.includes(i) ? { y: 80, fill } : { y: 170, fill: C.paper }]))
const week = framesPicture(
  beats(
    base,
    {
      ...lift([5, 6], C.redSoft),
      cap: {
        k: 'text',
        x: 320,
        y: 320,
        text: 'week[5:]  from 5 to the end',
        mono: true,
        size: 15,
        c: C.red,
      },
    },
    {
      ...lift([0, 1, 2], C.blueSoft),
      cap: { text: 'week[:3]  up to, not including, 3', c: C.blue },
    },
    {
      ...lift([0, 2, 4, 6], C.sageSoft),
      cap: { text: 'week[::2]  every second day', c: C.sage },
    },
  ),
  'A week of temperatures; slices lift out the weekend, the first three days, every other day',
)

const marks = [72, 91, 64, 88]
const sorted = [91, 88, 72, 64]
const asc = [64, 72, 88, 91]
const sortPic = framesPicture(
  beats(
    Object.fromEntries(
      marks.map((m, i) => [
        `m${m}`,
        {
          k: 'crate' as const,
          x: 60 + i * 130,
          y: 90,
          value: String(m),
          w: 100,
          h: 60,
          size: 22,
        },
      ]),
    ),
    Object.fromEntries([
      ...sorted.map((m, i) => [
        `s${m}`,
        {
          k: 'crate' as const,
          x: 60 + i * 130,
          y: 230,
          value: String(m),
          w: 100,
          h: 60,
          size: 22,
          fill: C.sageSoft,
        },
      ]),
      ['sl', idx(320, 320, 'ranked: a new, sorted copy', C.sage)],
    ]),
    Object.fromEntries(asc.map((m, i) => [`m${m}`, { x: 60 + i * 130 }])),
    { info: { k: 'bubble', x: 320, y: 40, text: 'max 91 · average 78.75' } },
  ),
  'Exam marks: sorted makes a new ordered row; sort reorders the original',
)

export default function Lists() {
  return (
    <PictureLesson
      track="python"
      lesson="lists"
      scenes={[
        {
          title: 'A list is a train',
          say: 'Items sit in order, numbered from 0. Negative numbers count from the back.',
          code: snippets.index,
          beats: [
            { line: 1, note: 'Three songs in carriages 0, 1, 2.' },
            { line: 2, note: 'playlist[0] is the first carriage.' },
            { line: 3, note: 'playlist[-1] is the last.' },
            { line: 4, note: 'len counts the carriages.' },
          ],
          picture: train,
          inside: inside('index'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Add, insert, remove',
          say: 'A list can grow and shrink while the program runs.',
          code: snippets.change,
          beats: [
            { line: 1, note: 'Two songs.' },
            { line: 2, note: 'append adds to the end.' },
            { line: 3, note: 'insert(1, …) slots a song in at position 1…' },
            { line: 3, note: '…and the rest shuffle along.' },
            { line: 4, note: 'remove takes out a song by name.' },
            { line: 4, note: 'The gap closes.' },
            {
              line: 5,
              note: 'pop takes the last one off and hands it to you.',
            },
          ],
          picture: songs,
          inside: inside('change'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Slices',
          say: 'A slice copies out a stretch of the list: start, stop before the end, and a step.',
          code: snippets.slice,
          beats: [
            { line: 1, note: 'A week of temperatures.' },
            { line: 2, note: 'The weekend.' },
            { line: 3, note: 'The first three days.' },
            { line: 4, note: 'Every other day.' },
          ],
          picture: week,
          inside: inside('slice'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Sorting',
          say: 'sorted gives you a new ordered list; .sort() reorders the list itself.',
          code: snippets.sort,
          beats: [
            { line: 1, note: 'Four exam marks.' },
            {
              line: 2,
              note: 'sorted(…, reverse=True) builds a new list, highest first.',
            },
            {
              line: 3,
              note: 'marks.sort() rearranges the original, lowest first.',
            },
            { line: 4, note: 'max, sum and len work on any list.' },
          ],
          picture: sortPic,
          inside: inside('sort'),
          insideLabel: 'Inside Python',
        },
      ]}
      play={{
        title: "Run a playlist",
        prompt: "Real Python runs as you type. The list is drawn as a row of numbered boxes.",
        count: 3,
        node: listsPlay,
      }}
      examples={[
        {
          where: 'A shopping list',
          code: 'cart = ["milk", "bread"]\ncart.append("eggs")',
        },
        {
          where: 'Top 3 scores on a leaderboard',
          code: 'top = sorted(scores, reverse=True)[:3]',
        },
        { where: 'Your latest message', code: 'latest = messages[-1]' },
      ]}
      lab={{
        prompt: 'A to-do list. Add a task, finish one, and run it.',
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 1,
          q: 'Which song is playlist[-1]?',
          options: ['The first', 'The last', 'An error'],
          answer: 1,
        },
        1: {
          at: 2,
          q: 'Ilahi goes in at position 1. What happens to Tum Hi Ho?',
          options: ['It’s replaced', 'It moves along to position 2'],
          answer: 1,
        },
        2: {
          at: 0,
          q: 'week[5:] gives which temperatures?',
          options: ['[35, 32]', '[34, 35, 32]', '[31, 33, 30, 29, 34]'],
          answer: 0,
        },
        3: {
          at: 1,
          q: 'Next, marks.sort(). What changes?',
          options: ['marks itself is rearranged', 'A new list is made'],
          answer: 0,
        },
      }}
      remember={['Lists keep order; the first item is [0].', 'append, insert, remove and pop change the list.', 'list[a:b] copies a stretch; sorted makes a new list.']}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this print?',
          code: `q = ["a", "b", "c", "d"]\nprint(q[1:3], q[-2])`,
          options: [<code>['b', 'c'] c</code>, <code>['b', 'c', 'd'] c</code>, <code>['a', 'b'] d</code>],
          answer: 0,
          explain: 'q[1:3] takes positions 1 and 2; q[-2] is second from the end.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>top_three(marks)</code> that returns the three highest marks, highest first, without changing the original list.
            </>
          ),
          starter: `def top_three(marks):\n    return []\n`,
          tests: [
            { expr: 'top_three([72, 91, 64, 88, 55])', expect: '[91, 88, 72]' },
            { expr: 'top_three([5, 9])', expect: '[9, 5]' },
            {
              expr: '(lambda m: (top_three(m), m))([3, 1, 2])[1]',
              expect: '[3, 1, 2]',
              label: 'the original list is unchanged',
            },
          ],
          hint: (
            <>
              <code>sorted(marks, reverse=True)[:3]</code>
            </>
          ),
        },
        {
          kind: 'lines',
          prompt: 'After this runs, scores is None. Which line causes it?',
          code: `scores = [40, 90, 70]\nscores = scores.sort()\nprint(scores)`,
          answer: 2,
          explain: '.sort() sorts in place and returns None, which is then assigned to scores. Write scores.sort() on its own line.',
        },
      ]}
    />
  )
}
