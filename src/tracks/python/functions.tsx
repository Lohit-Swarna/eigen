import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { pyInside } from '../../components/picture/py'
import { PythonLab } from '../../components/python/TracePlayer'
import snapshots from './functions.snapshots.json'
import snippets from './functions.snippets.json'
import { functionsPlay } from './functions.play'

const inside = (k: string) => pyInside(snippets, snapshots, k)
const machine = {
  k: 'crate' as const,
  x: 240,
  y: 130,
  value: 'gst',
  kind: 'machine: + 18%',
  w: 160,
  h: 90,
  size: 26,
  fill: C.ochreSoft,
}

const juicer = framesPicture(
  beats(
    { m: machine },
    {
      a: {
        k: 'crate',
        x: 40,
        y: 150,
        value: '500',
        kind: 'price in',
        w: 110,
        h: 54,
        size: 20,
      },
    },
    { a: { x: 265, y: 150, w: 110 } },
    { a: { x: 490, y: 150, value: '590.0', kind: 'shirt', fill: C.sageSoft } },
    {
      b: {
        k: 'crate',
        x: 40,
        y: 260,
        value: '1200',
        kind: 'price in',
        w: 110,
        h: 54,
        size: 20,
      },
    },
    { b: { x: 490, y: 260, value: '1416.0', kind: 'shoes', fill: C.sageSoft } },
  ),
  'A machine that adds 18 percent to any price you feed in',
)

const doorbell = framesPicture(
  beats(
    {
      m: {
        k: 'crate',
        x: 220,
        y: 100,
        value: 'greet',
        kind: 'prints, returns nothing',
        w: 200,
        h: 80,
        size: 24,
        fill: C.blueSoft,
      },
    },
    { say: { k: 'bubble', x: 320, y: 60, text: 'Hello, Asha' } },
    {
      r: {
        k: 'crate',
        x: 245,
        y: 250,
        value: 'None',
        kind: 'result',
        w: 150,
        h: 60,
        size: 22,
        fill: C.redSoft,
      },
    },
  ),
  'A function that prints but hands nothing back gives None',
)

const kitchen = framesPicture(
  beats(
    {
      bill: {
        k: 'crate',
        x: 40,
        y: 60,
        value: 'bill',
        kind: 'items, tip 10%',
        w: 560,
        h: 280,
        size: 18,
        fill: C.paper,
      },
    },
    {
      sub: {
        k: 'crate',
        x: 80,
        y: 130,
        value: 'subtotal',
        kind: 'helper',
        w: 180,
        h: 80,
        size: 20,
        fill: C.blueSoft,
      },
    },
    {
      s: {
        k: 'crate',
        x: 320,
        y: 140,
        value: '400',
        kind: 'base',
        w: 110,
        h: 60,
        size: 20,
      },
    },
    {
      t: {
        k: 'crate',
        x: 320,
        y: 240,
        value: '440.0',
        kind: 'with tip',
        w: 110,
        h: 60,
        size: 20,
        fill: C.sageSoft,
      },
    },
  ),
  'One function calls a smaller helper function inside it',
)

const gate = framesPicture(
  beats(
    {
      a: {
        k: 'crate',
        x: 60,
        y: 80,
        value: 'age < 5',
        w: 140,
        h: 50,
        size: 16,
      },
      b: {
        k: 'crate',
        x: 250,
        y: 80,
        value: 'age ≥ 60',
        w: 140,
        h: 50,
        size: 16,
      },
      c: {
        k: 'crate',
        x: 440,
        y: 80,
        value: 'everyone else',
        w: 160,
        h: 50,
        size: 16,
      },
    },
    {
      k1: { k: 'token', x: 130, y: 210, r: 26, label: '3', fill: C.ochreSoft },
      a: { fill: C.sageSoft },
      o1: {
        k: 'text',
        x: 130,
        y: 280,
        text: '₹0, stop',
        mono: true,
        size: 15,
        c: C.sage,
      },
    },
    {
      k2: { k: 'token', x: 320, y: 210, r: 26, label: '65', fill: C.ochreSoft },
      b: { fill: C.sageSoft },
      o2: {
        k: 'text',
        x: 320,
        y: 280,
        text: '₹50, stop',
        mono: true,
        size: 15,
        c: C.sage,
      },
    },
    {
      k3: { k: 'token', x: 520, y: 210, r: 26, label: '30', fill: C.ochreSoft },
      c: { fill: C.sageSoft },
      o3: {
        k: 'text',
        x: 520,
        y: 280,
        text: '₹100',
        mono: true,
        size: 15,
        c: C.sage,
      },
    },
  ),
  'Ticket gates: return leaves the function at the first gate that matches',
)

export default function Functions() {
  return (
    <PictureLesson
      track="python"
      lesson="functions"
      scenes={[
        {
          title: 'A machine you name',
          say: 'A function is a machine: price goes in, return sends the answer out.',
          code: snippets.define,
          beats: [
            { line: 1, note: 'def builds the machine. Nothing runs yet.' },
            { line: 5, note: 'Feed in 500.' },
            { line: 2, note: 'Inside, add 18% tax.' },
            { line: 3, note: 'return hands back 590.0.' },
            { line: 6, note: 'Same machine, new price.' },
            { line: 7, note: 'Write it once, use it many times.' },
          ],
          picture: juicer,
          inside: inside('define'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'No return, no answer',
          say: 'Printing is not returning. Without return, a function gives back None.',
          code: snippets.none,
          beats: [
            { line: 1, note: 'greet only prints.' },
            { line: 4, note: 'It says hello on screen…' },
            { line: 5, note: '…but hands back None.' },
          ],
          picture: doorbell,
          inside: inside('none'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Functions call functions',
          say: 'Big jobs are built from small helpers.',
          code: snippets.calls,
          beats: [
            { line: 4, note: 'bill takes the items and a tip.' },
            { line: 5, note: 'It asks subtotal for help.' },
            { line: 2, note: 'subtotal returns 400.' },
            { line: 6, note: 'Add 10%: 440.0.' },
          ],
          picture: kitchen,
          inside: inside('calls'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Leave early',
          say: 'return exits right away, so the first matching rule wins.',
          code: snippets.early,
          beats: [
            { line: 1, note: 'Three ticket rules, checked in order.' },
            { line: 3, note: 'Age 3: free, and the function stops.' },
            { line: 5, note: 'Age 65: ₹50, stop.' },
            { line: 6, note: 'Age 30 passes both checks: ₹100.' },
          ],
          picture: gate,
          inside: inside('early'),
          insideLabel: 'Inside Python',
        },
      ]}
      play={{
        title: "Build little machines",
        prompt: "Real Python runs as you type. Each call runs the function’s lines again; watch the ×.",
        count: 3,
        node: functionsPlay,
      }}
      examples={[
        {
          where: 'Converting temperatures',
          code: 'def to_f(c):\n    return c * 9 / 5 + 32',
        },
        {
          where: 'Checking a password length',
          code: 'def strong(pw):\n    return len(pw) >= 8',
        },
        {
          where: 'Delivery charge',
          code: 'def delivery(total):\n    return 0 if total > 499 else 40',
        },
      ]}
      lab={{
        prompt: 'Write your own function, then call it.',
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 4,
          q: 'What does gst(1200) return?',
          options: ['1416.0', '1200', '216.0'],
          answer: 0,
        },
        1: {
          at: 1,
          q: 'greet only prints. What is result?',
          options: ['"Hello, Asha"', 'None'],
          answer: 1,
        },
        2: {
          at: 2,
          q: '₹400 plus a 10% tip is…',
          options: ['440.0', '410.0'],
          answer: 0,
        },
        3: {
          at: 1,
          q: 'What is ticket_price(65)?',
          options: ['₹50', '₹100', '₹0'],
          answer: 0,
        },
      }}
      remember={['def name(inputs): builds a machine.', 'return sends the answer out; without it you get None.', 'return also stops the function right there.']}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this print?',
          code: `def double(n):\n    print(n * 2)\n\nx = double(4)\nprint(x)`,
          options: ['8 then 8', '8 then None', 'None then 8'],
          answer: 1,
          explain: 'double prints 8 but returns nothing, so x is None.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>fahrenheit(c)</code> that converts Celsius to Fahrenheit (<code>c × 9 / 5 + 32</code>).
            </>
          ),
          starter: `def fahrenheit(c):\n    pass\n`,
          tests: [
            { expr: 'fahrenheit(0)', expect: '32.0' },
            { expr: 'fahrenheit(100)', expect: '212.0' },
            { expr: 'fahrenheit(37)', expect: '98.6' },
          ],
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>delivery_fee(total)</code>: free from ₹499 up, ₹25 from ₹199 up, ₹49 below that.
            </>
          ),
          starter: `def delivery_fee(total):\n    return 49\n`,
          tests: [
            { expr: 'delivery_fee(600)', expect: '0' },
            { expr: 'delivery_fee(499)', expect: '0' },
            { expr: 'delivery_fee(250)', expect: '25' },
            { expr: 'delivery_fee(100)', expect: '49' },
          ],
        },
      ]}
    />
  )
}
