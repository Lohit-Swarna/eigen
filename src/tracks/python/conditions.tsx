import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { Arrow, C, Person } from '../../components/picture/kit'
import { pyInside } from '../../components/picture/py'
import { PythonLab } from '../../components/python/TracePlayer'
import snapshots from './conditions.snapshots.json'
import snippets from './conditions.snippets.json'
import { conditionsPlay } from './conditions.play'

const inside = (k: string) => pyInside(snippets, snapshots, k)
const lamp = (x: number, y: number, text: string, on: boolean | null) => ({
  k: 'crate' as const,
  x,
  y,
  value: text,
  w: 150,
  h: 56,
  size: 15,
  fill: on === null ? C.paper : on ? C.sageSoft : C.redSoft,
})

const scale = framesPicture(
  beats(
    {
      m: {
        k: 'crate',
        x: 245,
        y: 40,
        value: '72',
        kind: 'marks',
        w: 150,
        h: 64,
      },
    },
    {
      p: lamp(60, 190, 'marks >= 40', null),
      pv: {
        k: 'text',
        x: 135,
        y: 280,
        text: 'True',
        mono: true,
        size: 18,
        c: C.sage,
      },
    },
    {
      d: lamp(245, 190, 'marks >= 75', null),
      dv: {
        k: 'text',
        x: 320,
        y: 280,
        text: 'False',
        mono: true,
        size: 18,
        c: C.red,
      },
    },
    {
      e: lamp(430, 190, 'marks == 72', null),
      ev: {
        k: 'text',
        x: 505,
        y: 280,
        text: 'True',
        mono: true,
        size: 18,
        c: C.sage,
      },
    },
  ),
  'A mark of 72 is checked against three questions; each answers True or False',
)

const gate = (y: number, text: string) => ({
  k: 'crate' as const,
  x: 60,
  y,
  value: text,
  w: 190,
  h: 50,
  size: 15,
})
const dot = (y: number) => ({
  k: 'token' as const,
  x: 155,
  y,
  r: 14,
  label: '72',
  size: 11,
  fill: C.ochreSoft,
})
const sorter = framesPicture(
  beats(
    {
      g1: gate(40, 'marks >= 75 ?'),
      g2: gate(130, 'marks >= 60 ?'),
      g3: gate(220, 'marks >= 40 ?'),
      b: dot(20),
    },
    {
      b: { y: 65 },
      n1: {
        k: 'text',
        x: 300,
        y: 72,
        text: 'no, keep going',
        size: 14,
        c: C.red,
        anchor: 'start',
      },
    },
    {
      b: { y: 155 },
      n2: {
        k: 'text',
        x: 300,
        y: 162,
        text: 'yes!',
        size: 14,
        c: C.sage,
        anchor: 'start',
      },
    },
    {
      b: { x: 470, y: 155 },
      out: {
        k: 'crate',
        x: 410,
        y: 120,
        value: 'first class',
        w: 140,
        h: 70,
        size: 16,
        fill: C.sageSoft,
      },
    },
    {
      skip: {
        k: 'text',
        x: 300,
        y: 252,
        text: 'never asked',
        size: 14,
        c: C.ink3,
        anchor: 'start',
      },
    },
  ),
  'A result sorter: the mark drops through questions until one says yes',
  <>
    <Arrow x1={155} y1={90} x2={155} y2={128} c={C.ink3} />
    <Arrow x1={155} y1={180} x2={155} y2={218} c={C.ink3} />
  </>,
)

const cinema = framesPicture(
  beats(
    {
      kid: {
        k: 'art',
        x: 100,
        y: 240,
        node: <Person x={0} y={0} label="age 17" />,
      },
    },
    {
      par: {
        k: 'art',
        x: 160,
        y: 240,
        node: <Person x={0} y={0} c={C.blue} label="parent" />,
      },
    },
    {
      tk: {
        k: 'crate',
        x: 240,
        y: 60,
        value: '₹120',
        kind: 'ticket',
        w: 110,
        h: 54,
        size: 18,
      },
    },
    {
      or: lamp(400, 150, '18+ OR parent', true),
      orv: {
        k: 'text',
        x: 475,
        y: 230,
        text: 'can enter',
        size: 15,
        c: C.sage,
      },
    },
    {
      and: lamp(400, 40, 'kid AND > ₹100', true),
      andv: {
        k: 'text',
        x: 475,
        y: 120,
        text: 'gets discount',
        size: 15,
        c: C.sage,
      },
    },
  ),
  'A cinema door: a 17-year-old with a parent gets in, and gets a discount',
)

const empty = framesPicture(
  beats(
    {
      n: {
        k: 'crate',
        x: 50,
        y: 80,
        value: '""',
        kind: 'name',
        w: 150,
        h: 60,
        fill: C.redSoft,
      },
      i: {
        k: 'crate',
        x: 245,
        y: 80,
        value: '[]',
        kind: 'items',
        w: 150,
        h: 60,
        fill: C.redSoft,
      },
      c: {
        k: 'crate',
        x: 440,
        y: 80,
        value: '0',
        kind: 'count',
        w: 150,
        h: 60,
        fill: C.redSoft,
      },
      cap: {
        k: 'text',
        x: 320,
        y: 200,
        text: 'empty text, empty list and zero all count as False',
        size: 15,
      },
    },
    { n: { value: '"guest"', fill: C.sageSoft } },
    {
      skip: {
        k: 'text',
        x: 320,
        y: 240,
        text: 'no items, so nothing printed',
        size: 14,
        c: C.ink3,
      },
    },
    { out: { k: 'bubble', x: 320, y: 320, text: 'guest False True' } },
  ),
  'Empty things count as no: an empty name gets a default',
)

export default function Conditions() {
  return (
    <PictureLesson
      track="python"
      lesson="conditions"
      scenes={[
        {
          title: 'Questions with yes or no',
          say: 'A comparison asks a question, and the answer is True or False.',
          code: snippets.compare,
          beats: [
            { line: 1, note: 'A student scored 72.' },
            { line: 2, note: 'At least 40? True.' },
            { line: 3, note: 'At least 75? False.' },
            { line: 4, note: '== asks “equal?”, != asks “different?”.' },
          ],
          picture: scale,
          inside: inside('compare'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'The first yes wins',
          say: 'if, elif and else ask in order and take the first branch that says yes.',
          code: snippets.ifelif,
          beats: [
            { line: 2, note: 'Distinction? 72 is not 75 or more.' },
            { line: 2, note: 'No, so drop to the next question.' },
            { line: 4, note: 'First class? 72 is 60 or more: yes!' },
            { line: 5, note: 'Take that branch.' },
            { line: 10, note: 'The other questions are skipped.' },
          ],
          picture: sorter,
          inside: inside('ifelif'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'and, or, not',
          say: 'and needs both answers yes; or needs just one; not flips the answer.',
          code: snippets.logic,
          beats: [
            { line: 1, note: 'A 17-year-old…' },
            { line: 2, note: '…with a parent…' },
            { line: 3, note: '…buys a ₹120 ticket.' },
            {
              line: 4,
              note: '18 or over? No. With a parent? Yes. or: allowed in.',
            },
            {
              line: 5,
              note: 'Under 18 and over ₹100? Both yes. and: discount.',
            },
          ],
          picture: cinema,
          inside: inside('logic'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Empty means no',
          say: 'Empty text, an empty list and zero all count as False in an if.',
          code: snippets.truthy,
          beats: [
            { line: 3, note: 'Three empty things.' },
            { line: 5, note: 'No name? Use “guest”.' },
            { line: 6, note: 'No items, so the print is skipped.' },
            {
              line: 8,
              note: 'Careful: "0" is text with something in it, so it’s True.',
            },
          ],
          picture: empty,
          inside: inside('truthy'),
          insideLabel: 'Inside Python',
        },
      ]}
      play={{
        title: 'Open the gates',
        prompt: 'Real Python runs as you type. When a branch doesn’t run, its line numbers get crossed out.',
        count: 3,
        node: conditionsPlay,
      }}
      examples={[
        {
          where: 'Free delivery over ₹499',
          code: 'if total >= 499:\n    fee = 0',
        },
        {
          where: 'Login check',
          code: 'if password_ok and not locked:\n    open_app()',
        },
        {
          where: 'Dark mode at night',
          code: 'theme = "dark" if hour >= 19 else "light"',
        },
      ]}
      lab={{
        prompt: 'Railway fare rules. Change the age and distance, then run it.',
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: { at: 1, q: 'Is 72 >= 75?', options: ['True', 'False'], answer: 1 },
        1: {
          at: 1,
          q: 'Next question: is 72 >= 60?',
          options: ['Yes, take this branch', 'No, keep going'],
          answer: 0,
        },
        2: {
          at: 2,
          q: 'age >= 18 or with_parent: can a 17-year-old with a parent go in?',
          options: ['Yes', 'No'],
          answer: 0,
        },
        3: {
          at: 0,
          q: 'name is empty text. What is not name?',
          options: ['True', 'False'],
          answer: 0,
        },
      }}
      remember={['Comparisons answer True or False.', 'if / elif / else take the first yes.', 'Empty things and zero count as False.']}
      practice={[
        {
          kind: 'choose',
          prompt: 'With marks = 80, what does this print?',
          code: `if marks >= 40:\n    print("pass")\nelif marks >= 75:\n    print("distinction")`,
          options: ['pass', 'distinction', 'pass, then distinction'],
          answer: 0,
          explain: 'The first true branch runs and the rest are skipped. The stricter test should come first.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>grade(marks)</code>: 75 and above is <code>"A"</code>, 60 to 74 is <code>"B"</code>, 40 to 59 is <code>"C"</code>, below 40 is <code>"F"</code>.
            </>
          ),
          starter: `def grade(marks):\n    return "F"\n`,
          tests: [
            { expr: 'grade(91)', expect: '"A"' },
            { expr: 'grade(75)', expect: '"A"' },
            { expr: 'grade(74)', expect: '"B"' },
            { expr: 'grade(40)', expect: '"C"' },
            { expr: 'grade(12)', expect: '"F"' },
          ],
          hint: (
            <>
              Start with the highest band: <code>if marks &gt;= 75: return "A"</code>, then <code>elif</code> downwards.
            </>
          ),
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>can_vote(age, citizen)</code> that returns True only for citizens aged 18 or over.
            </>
          ),
          starter: `def can_vote(age, citizen):\n    return False\n`,
          tests: [
            { expr: 'can_vote(18, True)', expect: 'True' },
            { expr: 'can_vote(17, True)', expect: 'False' },
            { expr: 'can_vote(40, False)', expect: 'False' },
          ],
        },
        {
          kind: 'lines',
          prompt: 'This should print “even” for even numbers, but it’s a syntax error. Which line?',
          code: `n = 10\nif n % 2 = 0:\n    print("even")`,
          answer: 2,
          explain: 'Comparing needs ==. A single = is assignment, which isn’t allowed inside an if.',
        },
      ]}
    />
  )
}
