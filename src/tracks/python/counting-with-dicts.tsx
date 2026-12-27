import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C, T } from '../../components/picture/kit'
import { pyInside } from '../../components/picture/py'
import { PythonLab } from '../../components/python/TracePlayer'
import snapshots from './counting-with-dicts.snapshots.json'
import snippets from './counting-with-dicts.snippets.json'
import { countingWithDictsPlay } from './counting-with-dicts.play'

const inside = (k: string) => pyInside(snippets, snapshots, k)
const votes = ['Asha', 'Ravi', 'Asha', 'Meera', 'Asha', 'Ravi']
const slip = (i: number) => ({
  k: 'crate' as const,
  x: 20 + i * 64,
  y: 40,
  value: votes[i].slice(0, 2),
  w: 54,
  h: 40,
  size: 14,
  fill: C.paper,
})
const locker = (name: string, x: number, n: number) => ({
  k: 'crate' as const,
  x,
  y: 200,
  value: String(n),
  kind: name,
  w: 120,
  h: 90,
  size: 30,
  fill: C.ochreSoft,
})
const lx: Record<string, number> = { Asha: 90, Ravi: 260, Meera: 430 }
const tallyFrames = (() => {
  const counts: Record<string, number> = {}
  const patches: Record<string, unknown>[] = []
  votes.forEach((v, i) => {
    counts[v] = (counts[v] ?? 0) + 1
    patches.push({
      [`s${i}`]: { x: lx[v] + 33, y: 230 },
      [`L${v}`]: locker(v, lx[v], counts[v]),
    })
    patches.push({ [`s${i}`]: null })
  })
  return beats(Object.fromEntries(votes.map((_, i) => [`s${i}`, slip(i)])), ...(patches as Parameters<typeof beats>[1][]))
})()
const tally = framesPicture(
  tallyFrames,
  'Ballot slips drop into labelled lockers that count them',
  <T x={320} y={340} size={13} c={C.ink3} mono>
    a dictionary: a label → a value
  </T>,
)

const podium = framesPicture(
  beats(
    {
      a: {
        k: 'crate',
        x: 60,
        y: 120,
        value: '3',
        kind: 'Asha',
        w: 110,
        h: 80,
        size: 26,
      },
      r: {
        k: 'crate',
        x: 260,
        y: 120,
        value: '2',
        kind: 'Ravi',
        w: 110,
        h: 80,
        size: 26,
      },
      m: {
        k: 'crate',
        x: 460,
        y: 120,
        value: '1',
        kind: 'Meera',
        w: 110,
        h: 80,
        size: 26,
      },
    },
    {
      a: { y: 60, fill: C.ochreSoft },
      r: { y: 140 },
      m: { y: 200 },
      rank: {
        k: 'text',
        x: 320,
        y: 340,
        text: 'sorted by votes: Asha, Ravi, Meera',
        mono: true,
        size: 15,
      },
    },
    { share: { k: 'bubble', x: 115, y: 30, text: '50% of the vote' } },
  ),
  'Candidates rise onto a podium by their number of votes',
)

const rooms = framesPicture(
  beats(
    {
      ra: { k: 'rect', x: 40, y: 60, w: 260, h: 260, fill: C.blueSoft },
      rat: { k: 'text', x: 170, y: 90, text: 'room 10A', mono: true, size: 15 },
      rb: { k: 'rect', x: 340, y: 60, w: 260, h: 260, fill: C.sageSoft },
      rbt: { k: 'text', x: 470, y: 90, text: 'room 10B', mono: true, size: 15 },
    },
    {
      a1: {
        k: 'crate',
        x: 70,
        y: 120,
        value: 'Asha: 1',
        w: 200,
        h: 50,
        size: 16,
      },
    },
    {
      d1: {
        k: 'crate',
        x: 370,
        y: 120,
        value: 'Dev: 1',
        w: 200,
        h: 50,
        size: 16,
      },
    },
    {
      r1: {
        k: 'crate',
        x: 70,
        y: 190,
        value: 'Ravi: 1',
        w: 200,
        h: 50,
        size: 16,
      },
    },
    { a1: { value: 'Asha: 2', fill: C.ochreSoft } },
  ),
  'A tally inside each classroom: a dictionary of dictionaries',
)

export default function CountingWithDicts() {
  return (
    <PictureLesson
      track="python"
      lesson="counting-with-dicts"
      scenes={[
        {
          title: 'Labelled lockers',
          say: 'A dictionary stores values under labels. Counting is: find the locker, add one.',
          code: snippets.count,
          beats: [
            { line: 1, note: 'Six ballot slips.' },
            ...votes.flatMap((v) => [
              { line: 4, note: `${v}: get the count (0 if new) and add 1.` },
              { line: 3, note: 'Next slip.' },
            ]),
            { line: 5, note: 'Asha 3, Ravi 2, Meera 1.' },
          ].slice(0, tallyFrames.length),
          picture: tally,
          inside: inside('count'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'Rank the winners',
          say: 'sorted with key=tally.get orders names by their counts.',
          code: snippets.rank,
          beats: [
            { line: 1, note: 'The final tally.' },
            { line: 2, note: 'Sort the names by their votes, highest first.' },
            { line: 4, note: 'The winner’s share of all votes.' },
          ],
          picture: podium,
          inside: inside('rank'),
          insideLabel: 'Inside Python',
        },
        {
          title: 'A tally per room',
          say: 'A dictionary can hold other dictionaries: one tally for each classroom.',
          code: snippets.nested,
          beats: [
            { line: 2, note: 'One box per room.' },
            { line: 5, note: '10A: a vote for Asha.' },
            { line: 5, note: '10B: a vote for Dev.' },
            { line: 5, note: '10A: a vote for Ravi.' },
            { line: 5, note: '10A: Asha again.' },
          ],
          picture: rooms,
          inside: inside('nested'),
          insideLabel: 'Inside Python',
        },
      ]}
      play={{
        title: "Count the votes",
        prompt: "Real Python runs as you type. The dictionary is drawn as name → count rows.",
        count: 3,
        node: countingWithDictsPlay,
      }}
      examples={[
        {
          where: 'A phone’s contacts',
          code: 'contacts = {"Mom": "98450 12345"}',
        },
        {
          where: 'Word counts in a review',
          code: 'Counter(review.split()).most_common(3)',
        },
        {
          where: 'Prices on a menu',
          code: 'menu = {"dosa": 60, "idli": 40}\nmenu["dosa"]',
        },
      ]}
      lab={{
        prompt: 'Count the words in a review and show the top three.',
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 4,
          q: 'The next slip is Asha’s. Her locker says 1. Then?',
          options: ['2', '1', 'A second Asha locker'],
          answer: 0,
        },
        1: {
          at: 0,
          q: 'Sorted by votes, highest first: who leads?',
          options: ['Asha, with 3', 'Meera, with 1'],
          answer: 0,
        },
        2: {
          at: 3,
          q: 'Another vote for Asha in 10A. What changes?',
          options: ['10A’s Asha goes to 2', 'A new Asha box appears'],
          answer: 0,
        },
      }}
      remember={['A dict stores value under a label: d[label].', 'd.get(k, 0) + 1 counts things.', 'Counter does the counting for you.']}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this print?',
          code: `tally = {"Asha": 3}\nprint(tally.get("Dev", 0) + 1)`,
          options: ['An error, because Dev isn’t there', <code>1</code>, <code>4</code>],
          answer: 1,
          explain: 'get returns the fallback 0 for a missing key, and 0 + 1 is 1.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>winner(votes)</code> that returns the name with the most votes. If two names tie, return the one that comes first alphabetically.
            </>
          ),
          starter: `def winner(votes):\n    tally = {}\n    # count the votes, then pick the winner\n    return None\n`,
          tests: [
            { expr: 'winner(["Asha", "Ravi", "Asha"])', expect: '"Asha"' },
            {
              expr: 'winner(["Ravi", "Asha", "Ravi", "Asha"])',
              expect: '"Asha"',
              label: 'a tie goes to the alphabetically first name',
            },
            { expr: 'winner(["Meera"])', expect: '"Meera"' },
          ],
          hint: (
            <>
              After counting, <code>sorted(tally, key=lambda n: (-tally[n], n))[0]</code> sorts by most votes, then by name.
            </>
          ),
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>shares(tally)</code> that returns a new dictionary of each name’s percentage of all votes, rounded to a whole number.
            </>
          ),
          starter: `def shares(tally):\n    return {}\n`,
          tests: [
            {
              expr: 'shares({"Asha": 3, "Ravi": 1})',
              expect: '{"Asha": 75, "Ravi": 25}',
            },
            {
              expr: 'shares({"A": 1, "B": 1, "C": 1})',
              expect: '{"A": 33, "B": 33, "C": 33}',
            },
          ],
          hint: (
            <>
              Total first with <code>sum(tally.values())</code>, then <code>round(100 * count / total)</code> for each name.
            </>
          ),
        },
        {
          kind: 'lines',
          prompt: 'This crashes on the first ballot. Which line is the problem?',
          code: `votes = ["Asha", "Ravi"]\ntally = {}\nfor v in votes:\n    tally[v] = tally[v] + 1\nprint(tally)`,
          answer: 4,
          explain: 'tally[v] raises KeyError for a name not seen yet. tally.get(v, 0) avoids it.',
        },
      ]}
    />
  )
}
