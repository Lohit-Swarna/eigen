import { Aside, ChapterShell, Try } from '../../components/ChapterShell'
import { traced } from '../../components/python/traced'
import snapshots from './snapshots.json'
import snippets from './snippets.json'

export default function DataStructures() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'list',
        title: 'A list keeps things in order',
        caption: 'One list, changed in place',
        body: (
          <>
            <p>
              A <strong>list</strong> holds several values in a row, written between square brackets. Each slot has a position, counted from 0, so <code>scores[0]</code> is the first item.
            </p>
            <p>
              Lists can change. <code>append</code> adds to the end and <code>scores[0] = 75</code> replaces the first slot. Watch the figure: the list stays the same object, and only its cells change. Small values like these numbers are drawn inside their cells.
            </p>
            <Aside>
              Negative positions count from the end, so <code>scores[-1]</code> is the last item whatever the list’s length.
            </Aside>
          </>
        ),
      },
      {
        key: 'slice',
        title: 'Slices make a new list',
        caption: 'letters[1:4] copies three items',
        body: (
          <>
            <p>
              <code>letters[1:4]</code> takes the items from position 1 up to, but not including, position 4. The result is a <em>new</em> list.
            </p>
            <p>
              That is why changing <code>middle[0]</code> leaves <code>letters</code> alone. Compare this with the last lesson, where two names shared one list and a change through one showed through the other.
            </p>
            <Try>Click the last line to see both lists side by side.</Try>
          </>
        ),
      },
      {
        key: 'tuple',
        title: 'A tuple is a fixed record',
        caption: 'Unpacking a tuple into two names',
        body: (
          <>
            <p>
              A <strong>tuple</strong> looks like a list in round brackets, but it can’t change once made. Use one for a record whose parts belong together, like the two coordinates of a point.
            </p>
            <p>
              <code>x, y = point</code> is called unpacking. Python takes the tuple apart and ties one name to each part, in order.
            </p>
          </>
        ),
      },
      {
        key: 'dict',
        title: 'A dictionary looks things up by name',
        caption: 'Keys on the left of each pair, values on the right',
        body: (
          <>
            <p>
              A <strong>dictionary</strong> stores pairs. Each <em>key</em> leads to a <em>value</em>, so <code>ages["Ravi"]</code> finds 23 without searching through positions.
            </p>
            <p>
              Assigning to a new key adds a pair. Assigning to a key that already exists replaces its value, which is what happens to Asha on line 4. Keys are unique: there is only ever one <code>"Asha"</code>.
            </p>
          </>
        ),
      },
      {
        key: 'set',
        title: 'A set keeps one of each',
        caption: 'Adding 1 again changes nothing',
        body: (
          <>
            <p>
              A <strong>set</strong> is a collection with no duplicates and no positions. Adding a value that is already there does nothing, which makes sets the quickest way to ask “have I seen this before?”
            </p>
            <p>
              <code>4 in seen</code> answers that question with <code>True</code> or <code>False</code>. A set has no order you can rely on, so there is no <code>seen[0]</code>.
            </p>
          </>
        ),
      },
      {
        key: 'nested',
        title: 'Structures inside structures',
        caption: 'A list of dictionaries, like rows of a table',
        body: (
          <>
            <p>
              Real data is usually nested. A list of dictionaries is a small table: each dictionary is a row, and its keys are the column names.
            </p>
            <p>
              <code>rows[1]["score"]</code> reads from the outside in: the second row, then its score. The list doesn’t hold copies of the dictionaries, it points at them, so the change shows up through <code>ravi</code> too.
            </p>
            <Aside>This shape, a list of records, is exactly what a data analysis library turns into a table later in the book.</Aside>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'Edit the gradebook and run it',
      body: (
        <>
          <p>
            The lab holds a dictionary whose values are lists. Change a grade, add a student or try <code>sum(grades["Asha"])</code>, then press Run and step through what happened.
          </p>
          <Try>Python loads in the page the first time you press Run. After that it’s instant.</Try>
        </>
      ),
    },
  )

  return (
    <ChapterShell
      id="data-structures"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'A list is an ordered, changeable row of values; positions start at 0 and negative positions count from the end.',
        'A slice like a[1:4] builds a new list from part of an old one.',
        'A tuple is an ordered record that can’t change; unpacking ties a name to each part.',
        'A dictionary maps unique keys to values, so you look things up by name instead of position.',
        'A set holds each value once and answers membership questions quickly.',
        'Structures nest: a list of dictionaries is a small table.',
      ]}
      checks={[
        {
          question: (
            <>
              After <code>a = [1, 2, 3]</code> and <code>b = a[0:2]</code>, you run <code>b[0] = 9</code>. What is <code>a</code>?
            </>
          ),
          options: [<code>[9, 2, 3]</code>, <code>[1, 2, 3]</code>, <code>[9, 2]</code>],
          answer: 1,
          explain: 'A slice is a new list, so changing b leaves a as it was.',
        },
        {
          question: 'You need to count how many different visitors came to a site. Which structure fits best?',
          options: ['A list', 'A tuple', 'A set'],
          answer: 2,
          explain: 'A set keeps one of each value, so its length is the number of different visitors.',
        },
        {
          question: (
            <>
              What does <code>{'{"a": 1, "a": 2}'}</code> hold?
            </>
          ),
          options: ['Two pairs', <>One pair, <code>"a": 2</code></>, 'An error'],
          answer: 1,
          explain: 'Keys are unique. The second value for the same key replaces the first.',
        },
      ]}
      exercises={[
        <>
          Make a list of five temperatures and print the highest with <code>max</code> and the last with a negative position.
        </>,
        <>
          Turn <code>["red", "blue", "red", "green"]</code> into a set. How many items are left, and why?
        </>,
        <>Build a dictionary from three of your friends’ names to their birth months, then add a fourth friend.</>,
        <>
          In the lab, write the list-of-dictionaries table from scene 6 and add a third row with <code>append</code>.
        </>,
      ]}
    />
  )
}
