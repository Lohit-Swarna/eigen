import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { Belt, C, T } from '../../components/picture/kit'
import { pyInside } from '../../components/picture/py'
import { PythonLab } from '../../components/python/TracePlayer'
import snapshots from './comprehensions.snapshots.json'
import snippets from './comprehensions.snippets.json'
import { comprehensionsPlay } from './comprehensions.play'

const inside = (k: string) => pyInside(snippets, snapshots, k)
const prices = [120, 45, 80, 310]
const gst = [142, 53, 94, 366]
const tag = (_i: number, v: number, x: number, fill: string = C.paper) => ({
  k: 'crate' as const,
  x,
  y: 150,
  value: `₹${v}`,
  w: 70,
  h: 50,
  size: 16,
  fill,
})

const stamp = framesPicture(
  beats(
    Object.fromEntries(prices.map((p, i) => [`p${i}`, tag(i, p, 20 + i * 80)])),
    ...prices.map((_, i) => ({
      [`p${i}`]: {
        x: 400 + i * 58,
        y: 150,
        value: `₹${gst[i]}`,
        fill: C.sageSoft,
        w: 54,
        size: 13,
      },
    })),
  ),
  'Price tags ride through a stamping machine that adds GST to each',
  <>
    <Belt x={10} y={205} w={620} />
    <rect x={330} y={80} width={60} height={70} fill={C.ink2} />
    <T x={360} y={70} size={13} c={C.ink3} mono>
      × 1.18
    </T>
  </>,
)

const sieve = framesPicture(
  beats(Object.fromEntries(prices.map((p, i) => [`p${i}`, tag(i, p, 60 + i * 130)])), {
    p0: { y: 60, fill: C.redSoft },
    p3: { y: 60, fill: C.redSoft },
    p1: { y: 260, fill: C.sageSoft },
    p2: { y: 260, fill: C.sageSoft },
    l: {
      k: 'text',
      x: 320,
      y: 340,
      text: 'cheap: only prices under 100 fall through',
      size: 14,
      c: C.sage,
    },
  }),
  'A sieve lets only the cheap prices through',
  <line x1={20} y1={225} x2={620} y2={225} stroke={C.ink} strokeWidth={1.4} strokeDasharray="10 8" />,
)

const names = ['asha', 'ravi', 'meera']
const cards = framesPicture(
  beats(
    Object.fromEntries(
      names.map((n, i) => [
        n,
        {
          k: 'crate' as const,
          x: 60 + i * 180,
          y: 80,
          value: n,
          w: 140,
          h: 50,
          size: 17,
        },
      ]),
    ),
    Object.fromEntries(
      names.map((n, i) => [
        `L${n}`,
        {
          k: 'crate' as const,
          x: 60 + i * 180,
          y: 170,
          value: `${n}: ${n.length}`,
          w: 140,
          h: 50,
          size: 15,
          fill: C.ochreSoft,
        },
      ]),
    ),
    {
      ini: {
        k: 'crate',
        x: 200,
        y: 270,
        value: '{A, M, R}',
        kind: 'initials, a set',
        w: 240,
        h: 50,
        size: 17,
        fill: C.blueSoft,
      },
    },
  ),
  'Name cards become a dictionary of lengths and a set of initials',
)

export default function Comprehensions() {
  return (
    <PictureLesson
      track="python"
      lesson="comprehensions"
      scenes={[
        {
          title: 'One rule for every item',
          say: 'A list comprehension builds a new list by applying one rule to each item.',
          code: snippets.list,
          beats: [
            { line: 1, note: 'Four price tags.' },
            { line: 2, note: 'Each passes the stamp: ×1.18, rounded.' },
            { line: 2, note: 'Next.' },
            { line: 2, note: 'Next.' },
            { line: 3, note: 'A new list with GST added.' },
          ],
          picture: stamp,
          inside: inside('list'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Keep only some',
          say: 'Add an if at the end to keep only the items that pass.',
          code: snippets.filter,
          beats: [
            { line: 1, note: 'The same four prices.' },
            { line: 2, note: 'Only those under 100 fall through the sieve.' },
          ],
          picture: sieve,
          inside: inside('filter'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Dicts and sets too',
          say: 'Curly brackets build a dictionary or a set the same way.',
          code: snippets.dict,
          beats: [
            { line: 1, note: 'Three names.' },
            { line: 2, note: 'Each name with its length: a dictionary.' },
            { line: 3, note: 'First letters, each once: a set.' },
          ],
          picture: cards,
          inside: inside('dict'),
          insideLabel: 'Inside Python',
        },
      ]}
      play={{
        title: "One line, whole list",
        prompt: "Real Python runs as you type. Compare the list before and after.",
        count: 3,
        node: comprehensionsPlay,
      }}
      examples={[
        { where: 'Prices in dollars', code: 'usd = [p / 83 for p in prices]' },
        {
          where: 'Unread messages only',
          code: 'unread = [m for m in inbox if not m.read]',
        },
        {
          where: 'Usernames in lower case',
          code: 'users = {u.lower() for u in signups}',
        },
      ]}
      lab={{
        prompt: 'Turn marks into grades, one line each.',
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 0,
          q: '120 × 1.18, rounded, is…',
          options: ['142', '120', '138'],
          answer: 0,
        },
        1: {
          at: 0,
          q: 'Which prices fall through, under 100?',
          options: ['45 and 80', '120 and 310'],
          answer: 0,
        },
        2: {
          at: 1,
          q: 'First letters as a set gives…',
          options: ['{A, M, R}', '[A, R, M]'],
          answer: 0,
        },
      }}
      remember={['[rule for x in items] builds a list.', 'Add if … at the end to filter.', '{k: v for …} builds a dict; {x for …} a set.']}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this give?',
          code: `[x * x for x in range(5) if x % 2 == 0]`,
          options: [<code>[0, 4, 16]</code>, <code>[1, 9]</code>, <code>[0, 1, 4, 9, 16]</code>],
          answer: 0,
          explain: 'The even x are 0, 2 and 4; their squares are 0, 4 and 16.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>long_words(text)</code> that returns the words longer than four letters, in lower case, using a comprehension.
            </>
          ),
          starter: `def long_words(text):\n    return []\n`,
          tests: [
            {
              expr: 'long_words("Python makes Data work Simple")',
              expect: '["python", "makes", "simple"]',
            },
          ],
          hint: (
            <>
              <code>[w.lower() for w in text.split() if len(w) &gt; 4]</code>
            </>
          ),
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>price_index(items)</code> that turns a list of <code>(name, price)</code> pairs into a dictionary from name to price.
            </>
          ),
          starter: `def price_index(items):\n    return {}\n`,
          tests: [
            {
              expr: 'price_index([("tea", 20), ("vada", 15)])',
              expect: '{"tea": 20, "vada": 15}',
            },
          ],
          hint: (
            <>
              <code>{'{name: price for name, price in items}'}</code>
            </>
          ),
        },
      ]}
    />
  )
}
