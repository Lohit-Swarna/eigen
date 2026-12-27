import { Aside, ChapterShell, Try } from '../../components/ChapterShell'
import { traced } from '../../components/python/traced'
import snapshots from './snapshots.json'
import snippets from './snippets.json'

export default function ConditionalsAndLoops() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'ifelse',
        title: 'Choosing a path',
        caption: 'Only one branch runs',
        body: (
          <>
            <p>
              <code>if</code> checks a condition. When it’s true, the indented lines under it run; when it’s false, Python moves to the next <code>elif</code>, and finally to <code>else</code>.
            </p>
            <p>
              Step through and watch the arrow in the code: it lands on the first true branch and skips the others. With 31 degrees, the walk and the jacket never happen.
            </p>
            <Aside>Indentation is part of Python’s grammar. The four spaces are how Python knows which lines belong to which branch.</Aside>
          </>
        ),
      },
      {
        key: 'logic',
        title: 'Combining conditions',
        caption: 'and needs both, or needs one',
        body: (
          <>
            <p>
              Comparisons like <code>age &gt;= 18</code> produce <code>True</code> or <code>False</code>. <code>and</code> is true only when both sides are; <code>or</code> is true when either side is; <code>not</code> flips a value.
            </p>
            <p>A ticket-holder over 18 gets in. Here the ticket is missing, so the door stays shut and we should ask why.</p>
          </>
        ),
      },
      {
        key: 'for',
        title: 'Doing something for each item',
        caption: 'p takes each price in turn',
        body: (
          <>
            <p>
              A <code>for</code> loop walks through a collection. Each time round, the loop name, here <code>p</code>, is tied to the next item and the indented body runs.
            </p>
            <p>
              Watch <code>total</code> grow by one price per pass. Adding up, counting and finding a maximum all follow this same pattern: start a result before the loop, update it inside.
            </p>
            <Try>Click line 4 and step forward to watch one pass at a time.</Try>
          </>
        ),
      },
      {
        key: 'range',
        title: 'Counting with range',
        caption: 'range(1, 5) gives 1, 2, 3, 4',
        body: (
          <>
            <p>
              <code>range(1, 5)</code> produces the numbers from 1 up to, but not including, 5. It’s the usual way to repeat something a set number of times.
            </p>
            <p>Here each pass appends a square to the list, so the list on the right grows one cell at a time.</p>
          </>
        ),
      },
      {
        key: 'while',
        title: 'Repeating until something changes',
        caption: 'The loop stops once the balance passes 1300',
        body: (
          <>
            <p>
              A <code>while</code> loop repeats as long as its condition stays true. Use it when you don’t know in advance how many passes you need: how many years of 10% growth until 1000 becomes 1300?
            </p>
            <p>The body must change something the condition depends on. If it didn’t, the loop would never end.</p>
          </>
        ),
      },
      {
        key: 'break',
        title: 'Leaving a loop early',
        caption: 'break stops at the first bad reading',
        body: (
          <>
            <p>
              <code>break</code> leaves the loop at once. Here a negative reading means the sensor failed, so we keep only the readings before it.
            </p>
            <p>
              Its partner <code>continue</code> skips the rest of one pass and moves on to the next item. Try swapping <code>break</code> for <code>continue</code> in the lab and see which readings survive.
            </p>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'Count the passing marks',
      body: (
        <p>
          The lab combines a loop and a condition. Change the pass mark, add marks, or collect the failing marks into their own list.
        </p>
      ),
    },
  )

  return (
    <ChapterShell
      id="conditionals-and-loops"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'if, elif and else run the first branch whose condition is true and skip the rest.',
        'and, or and not combine True and False values.',
        'A for loop runs its body once per item; range() makes a run of numbers to loop over.',
        'A while loop repeats until its condition becomes false, so its body must change that condition.',
        'break leaves a loop early; continue skips to the next pass.',
      ]}
      checks={[
        {
          question: (
            <>
              With <code>x = 15</code>, which branch runs in <code>if x &gt; 10: … elif x &gt; 5: … else: …</code>?
            </>
          ),
          options: ['The if branch', 'The elif branch', 'Both the if and elif branches'],
          answer: 0,
          explain: 'Only the first true branch runs, even though x > 5 is also true.',
        },
        {
          question: (
            <>
              How many times does <code>for i in range(3)</code> run its body?
            </>
          ),
          options: ['2', '3', '4'],
          answer: 1,
          explain: 'range(3) gives 0, 1 and 2: three numbers, starting at 0.',
        },
        {
          question: (
            <>
              What is <code>True and not False</code>?
            </>
          ),
          options: [<code>True</code>, <code>False</code>],
          answer: 0,
          explain: 'not False is True, and True and True is True.',
        },
      ]}
      exercises={[
        <>Write a loop that prints the even numbers from 2 to 20.</>,
        <>Given a list of prices, find the largest without using max().</>,
        <>Use a while loop to find how many times you can halve 1000 before it drops below 1.</>,
      ]}
    />
  )
}
