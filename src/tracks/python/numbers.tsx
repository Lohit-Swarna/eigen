import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { pyInside } from '../../components/picture/py'
import { PythonLab } from '../../components/python/TracePlayer'
import snapshots from './numbers.snapshots.json'
import snippets from './numbers.snippets.json'
import { numbersPlay } from './numbers.play'

const inside = (k: string) => pyInside(snippets, snapshots, k)
const sweet = (i: number, x: number, y: number, fill: string = C.ochreSoft) => [`s${i}`, { k: 'token' as const, x, y, r: 13, fill }] as const
const boxes = (n: number) => Object.fromEntries(Array.from({ length: n }, (_, b) => [`b${b}`, { k: 'rect' as const, x: 40 + b * 112, y: 150, w: 100, h: 80 }]))
const inBox = (i: number) => {
  const b = Math.floor(i / 5)
  const k = i % 5
  return b < 3 ? { x: 60 + b * 112 + (k % 3) * 30, y: 172 + Math.floor(k / 3) * 36 } : { x: 470 + (i - 15) * 34, y: 300 }
}
const start = Object.fromEntries(Array.from({ length: 17 }, (_, i) => sweet(i, 60 + (i % 9) * 30, 60 + Math.floor(i / 9) * 32)))
const sweets = framesPicture(
  beats(
    {
      ...start,
      cap: {
        k: 'text',
        x: 470,
        y: 76,
        text: '17 sweets, boxes of 5',
        size: 15,
        anchor: 'start',
      },
    },
    {
      ...boxes(3),
      ...Object.fromEntries(Array.from({ length: 17 }, (_, i) => [`s${i}`, inBox(i)])),
    },
    {
      q: {
        k: 'text',
        x: 208,
        y: 270,
        text: '17 // 5 = 3 full boxes',
        mono: true,
        size: 16,
        c: C.blue,
      },
    },
    {
      r: {
        k: 'text',
        x: 500,
        y: 350,
        text: '17 % 5 = 2 left over',
        mono: true,
        size: 16,
        c: C.red,
      },
    },
    { d: { k: 'bubble', x: 470, y: 130, text: '17 / 5 = 3.4' } },
  ),
  'Seventeen sweets packed into boxes of five: three full boxes and two left over',
)

const coins = framesPicture(
  beats(
    {
      a: { k: 'crate', x: 60, y: 120, value: '0.1', w: 120, h: 70, size: 24 },
      plus: { k: 'text', x: 210, y: 165, text: '+', size: 30 },
      b: { k: 'crate', x: 240, y: 120, value: '0.2', w: 120, h: 70, size: 24 },
    },
    {
      eq: { k: 'text', x: 390, y: 165, text: '=', size: 30 },
      c: {
        k: 'crate',
        x: 420,
        y: 120,
        value: '0.30000000000000004',
        w: 200,
        h: 70,
        size: 13,
        fill: C.redSoft,
      },
    },
    {
      why: {
        k: 'text',
        x: 320,
        y: 260,
        text: 'computers store decimals in binary, so tiny errors creep in',
        size: 14,
      },
    },
    {
      fix: {
        k: 'text',
        x: 320,
        y: 310,
        text: 'round(x, 2) == 0.3  → True',
        mono: true,
        size: 16,
        c: C.sage,
      },
    },
  ),
  '0.1 plus 0.2 comes out a hair over 0.3',
)

const bill = framesPicture(
  beats(
    {
      t: {
        k: 'crate',
        x: 50,
        y: 70,
        value: '₹1840',
        kind: 'dinner',
        w: 150,
        h: 70,
        size: 22,
      },
    },
    { p: { k: 'text', x: 330, y: 110, text: '3 friends', size: 18, c: C.ink } },
    {
      tip: {
        k: 'crate',
        x: 50,
        y: 200,
        value: '+ ₹184',
        kind: 'tip 10%',
        w: 150,
        h: 60,
        size: 20,
        fill: C.ochreSoft,
      },
    },
    {
      e1: {
        k: 'crate',
        x: 290,
        y: 200,
        value: '₹674.67',
        w: 100,
        h: 60,
        size: 15,
        fill: C.sageSoft,
      },
      e2: {
        k: 'crate',
        x: 400,
        y: 200,
        value: '₹674.67',
        w: 100,
        h: 60,
        size: 15,
        fill: C.sageSoft,
      },
      e3: {
        k: 'crate',
        x: 510,
        y: 200,
        value: '₹674.67',
        w: 100,
        h: 60,
        size: 15,
        fill: C.sageSoft,
      },
    },
    { out: { k: 'bubble', x: 450, y: 330, text: '674.67 each' } },
  ),
  'A dinner bill of 1840 rupees plus a tip, split three ways',
)

export default function Numbers() {
  return (
    <PictureLesson
      track="python"
      lesson="numbers"
      scenes={[
        {
          title: 'Sharing sweets',
          say: '/ divides exactly, // counts whole groups, and % gives what’s left over.',
          code: snippets.ops,
          beats: [
            { line: 1, note: '17 sweets to pack in boxes of 5.' },
            { line: 4, note: 'Fill boxes of 5.' },
            { line: 4, note: '// says 3 full boxes.' },
            { line: 4, note: '% says 2 are left over.' },
            { line: 4, note: '/ gives the exact answer, 3.4.' },
          ],
          picture: sweets,
          inside: inside('ops'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Decimals are a little off',
          say: 'Decimals are stored in binary, so 0.1 + 0.2 is a hair over 0.3. Round before comparing.',
          code: snippets.float,
          beats: [
            { line: 1, note: 'Add two simple decimals.' },
            { line: 2, note: 'The answer is very slightly off.' },
            { line: 3, note: 'So == 0.3 says False.' },
            { line: 4, note: 'Round first, then compare.' },
          ],
          picture: coins,
          inside: inside('float'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Splitting a bill',
          say: 'Brackets go first, just like on paper.',
          code: snippets.bill,
          beats: [
            { line: 1, note: 'Dinner cost ₹1840.' },
            { line: 2, note: 'Three friends.' },
            { line: 3, note: 'A 10% tip is ₹184.' },
            { line: 4, note: '(total + tip) first, then divide by 3.' },
            { line: 5, note: 'Round to paise.' },
          ],
          picture: bill,
          inside: inside('bill'),
          insideLabel: 'Inside Python',
        },
      ]}
      play={{
        title: "Do the shop’s maths",
        prompt: "Real Python runs as you type. The crates show every number as it changes.",
        count: 3,
        node: numbersPlay,
      }}
      examples={[
        {
          where: 'Hours and minutes in a train app',
          code: 'hours = 370 // 60\nminutes = 370 % 60',
        },
        { where: 'GST on a price', code: 'with_gst = price * 1.18' },
        { where: 'Odd or even page', code: 'is_even = page % 2 == 0' },
      ]}
      lab={{
        prompt: 'Turn minutes into hours and minutes, like a train app.',
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 2,
          q: 'What does 17 % 5 give?',
          options: ['2', '3', '3.4'],
          answer: 0,
        },
        1: {
          at: 0,
          q: 'What is 0.1 + 0.2?',
          options: ['Exactly 0.3', 'A hair over 0.3'],
          answer: 1,
        },
        2: {
          at: 2,
          q: '(1840 + 184) / 3 is about…',
          options: ['₹674.67', '₹613.33', '₹2024'],
          answer: 0,
        },
      }}
      remember={['/ divides exactly; // counts whole groups; % is the remainder.', 'Decimals can be slightly off: round before comparing.', 'int("249") turns text into a number.']}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              What is <code>23 // 4</code> and <code>23 % 4</code>?
            </>
          ),
          options: ['5.75 and 0', '5 and 3', '6 and 1'],
          answer: 1,
          explain: '4 goes into 23 five whole times, with 3 left over.',
        },
        {
          kind: 'choose',
          prompt: (
            <>
              What does <code>print(0.1 + 0.2 == 0.3)</code> print?
            </>
          ),
          options: ['True', 'False', 'An error'],
          answer: 1,
          explain: 'The sum is 0.30000000000000004, so the comparison is False.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>split_bill(total, people, tip_percent)</code> that returns each person’s share including the tip, rounded to 2 decimal places.
            </>
          ),
          starter: `def split_bill(total, people, tip_percent):\n    return 0\n`,
          tests: [
            { expr: 'split_bill(1840, 3, 10)', expect: '674.67' },
            { expr: 'split_bill(1000, 4, 0)', expect: '250.0' },
            { expr: 'split_bill(999, 2, 5)', expect: '524.48' },
          ],
          hint: (
            <>
              <code>round((total + total * tip_percent / 100) / people, 2)</code>
            </>
          ),
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>trays(plates)</code>: a tray holds 12 plates. Return how many trays you need, counting a part-full tray as one.
            </>
          ),
          starter: `def trays(plates):\n    return 0\n`,
          tests: [
            { expr: 'trays(24)', expect: '2' },
            { expr: 'trays(25)', expect: '3' },
            { expr: 'trays(0)', expect: '0' },
          ],
          hint: (
            <>
              Full trays are <code>plates // 12</code>; add one more if <code>plates % 12</code> isn’t 0.
            </>
          ),
        },
      ]}
    />
  )
}
