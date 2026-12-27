import { Aside, ChapterShell, Try } from '../../components/ChapterShell'
import { traced } from '../../components/python/traced'
import snapshots from './snapshots.json'
import snippets from './snippets.json'

export default function ListsAndModules() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'methods',
        title: 'Lists, put to work',
        caption: 'sort, insert and pop change the list in place',
        body: (
          <>
            <p>
              Machine learning code handles lists constantly: rows of data, a model’s scores, predictions to check. A few methods do most of the work. <code>sort</code> puts the list in order, <code>insert</code> adds at a position, and <code>pop</code> removes an item and hands it back.
            </p>
            <p>All three change the list itself. Watch the cells in the figure rearrange while the list stays one object.</p>
          </>
        ),
      },
      {
        key: 'comp',
        title: 'Building lists in one line',
        caption: 'Two comprehensions: transform and filter',
        body: (
          <>
            <p>
              A <strong>list comprehension</strong> builds a new list from an old one in a single line. <code>[round(p * 1.18, 2) for p in prices]</code> reads almost as English: the taxed price, for each price.
            </p>
            <p>
              Add <code>if</code> at the end to keep only some items. It’s the loop-and-append pattern from Book I, written compactly, and you’ll see it everywhere in data code.
            </p>
          </>
        ),
      },
      {
        key: 'grid',
        title: 'Lists of lists',
        caption: 'A small table as nested lists',
        body: (
          <>
            <p>
              A list can hold other lists, which gives you a grid: each inner list is a row. <code>grid[1][2]</code> means row 1, then position 2 in that row.
            </p>
            <p>The figure shows the outer list pointing at two separate row lists. NumPy arrays, from Book II, store grids like this far more efficiently.</p>
          </>
        ),
      },
      {
        key: 'import',
        title: 'Modules bring in more tools',
        caption: 'import math adds one name: math',
        body: (
          <>
            <p>
              A <strong>module</strong> is a file of Python code you can reuse. <code>import math</code> loads the standard maths module and adds a single name, <code>math</code>, to your program.
            </p>
            <p>
              Everything inside is reached through that name with a dot: <code>math.pi</code>, <code>math.sqrt</code>. Keeping a module’s contents behind its name stops them clashing with your own names.
            </p>
            <Aside>
              Any <code>.py</code> file of yours is a module too. Put a function in <code>helpers.py</code> and another file can <code>import helpers</code>.
            </Aside>
          </>
        ),
      },
      {
        key: 'random',
        title: 'Randomness you can repeat',
        caption: 'seed(1) makes the same “random” picks every run',
        body: (
          <>
            <p>
              The <code>random</code> module picks, shuffles and draws numbers. Machine learning uses it to shuffle data and to split it into training and test sets.
            </p>
            <p>
              <code>random.seed(1)</code> fixes the starting point, so the program makes the same choices every time it runs. That is how results become reproducible.
            </p>
            <Try>Run the lab twice without changing anything: the same numbers come out, because of the seed.</Try>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'A thousand dice rolls',
      body: (
        <p>
          The lab rolls a die a thousand times with a comprehension and summarises the result with two modules. Change the seed, count a different face, or use <code>statistics.median</code>.
        </p>
      ),
    },
  )
  return (
    <ChapterShell
      id="lists-and-modules"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'sort, insert, append and pop change a list in place.',
        'A list comprehension builds a new list by transforming and filtering an old one.',
        'Lists can nest; grid[row][col] reads a cell.',
        'import adds a module’s name; its tools are reached with a dot.',
        'random.seed makes random results repeatable.',
      ]}
      checks={[
        {
          question: (
            <>
              What does <code>[n * 2 for n in [1, 2, 3] if n &gt; 1]</code> give?
            </>
          ),
          options: [<code>[2, 4, 6]</code>, <code>[4, 6]</code>, <code>[2, 3]</code>],
          answer: 1,
          explain: 'Only 2 and 3 pass the filter, and each is doubled.',
        },
        {
          question: (
            <>
              After <code>import math</code>, how do you call the square root function?
            </>
          ),
          options: [<code>sqrt(9)</code>, <code>math.sqrt(9)</code>, <code>import.sqrt(9)</code>],
          answer: 1,
          explain: 'import math adds only the name math; its contents are reached through it.',
        },
      ]}
      exercises={[
        <>Write a comprehension that keeps the words longer than four letters from a sentence split into words.</>,
        <>
          Use <code>random.sample</code> to pick 3 different numbers from 1 to 49, with a seed so it repeats.
        </>,
      ]}
    />
  )
}
