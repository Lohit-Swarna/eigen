import { Aside, Try } from '../../components/ChapterShell'
import { TrackShell } from '../../components/TrackShell'
import { traced } from '../../components/python/traced'
import snapshots from './counting-with-dicts.snapshots.json'
import snippets from './counting-with-dicts.snippets.json'

export default function CountingWithDicts() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'count',
        title: 'Counting ballots by hand',
        caption: 'One pass, one dictionary, a running count',
        body: (
          <>
            <p>A school class elects its monitor on paper slips. The teacher reads each slip aloud and adds a stroke beside the name. A dictionary does exactly that: names as keys, counts as values.</p>
            <p>
              <code>tally.get(v, 0)</code> asks for the current count, or 0 if the name hasn’t appeared yet. Add one and store it back. Watch the counts climb in the figure.
            </p>
            <Try>Click line 4 to step one ballot at a time.</Try>
          </>
        ),
      },
      {
        key: 'counter',
        title: 'The library version',
        caption: 'Counter does the counting in one call',
        body: (
          <>
            <p>
              Counting is so common that the standard library has a tool for it. <code>Counter</code> is a dictionary that counts whatever you give it, and <code>most_common(2)</code> returns the top two as (name, count) pairs.
            </p>
            <Aside>Writing the loop once by hand, as in the last scene, is what makes the library version make sense.</Aside>
          </>
        ),
      },
      {
        key: 'rank',
        title: 'Ranking and shares',
        caption: 'Sort keys by their values',
        body: (
          <>
            <p>
              To announce the result, rank the names. <code>sorted(tally, key=tally.get, reverse=True)</code> sorts the keys, but compares them by their counts, largest first.
            </p>
            <p>
              <code>tally.values()</code> gives just the counts, so their sum is the number of ballots, and the winner’s share is a simple percentage.
            </p>
          </>
        ),
      },
      {
        key: 'nested',
        title: 'A tally per classroom',
        caption: 'A dictionary of dictionaries',
        body: (
          <>
            <p>
              With two classrooms voting, keep one tally per room: a dictionary whose values are dictionaries. <code>setdefault(room, {'{}'})</code> returns the room’s tally, creating an empty one the first time.
            </p>
            <p>The figure shows the outer dictionary pointing at one inner tally per room.</p>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'The three most common words in a review',
      body: <p>The lab counts the words in a restaurant review. Paste in a longer review of your own and find its most common words. Then make it ignore small words such as “the” and “a”.</p>,
    },
  )
  return (
    <TrackShell
      track="python"
      lesson="counting-with-dicts"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'A dictionary maps keys to values; counting uses names as keys and counts as values.',
        'd.get(key, 0) reads a value with a fallback, which makes counting a single line.',
        'collections.Counter counts for you and finds the most common items.',
        'sorted(d, key=d.get, reverse=True) ranks keys by their values.',
        'Dictionaries can hold dictionaries, one inner tally per group.',
      ]}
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
            { expr: 'winner(["Ravi", "Asha", "Ravi", "Asha"])', expect: '"Asha"', label: 'a tie goes to the alphabetically first name' },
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
            { expr: 'shares({"Asha": 3, "Ravi": 1})', expect: '{"Asha": 75, "Ravi": 25}' },
            { expr: 'shares({"A": 1, "B": 1, "C": 1})', expect: '{"A": 33, "B": 33, "C": 33}' },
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
