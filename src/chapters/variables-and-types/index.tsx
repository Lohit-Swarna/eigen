import { ChapterShell, Aside, Try, type Step } from '../../components/ChapterShell'
import { CodeBlock } from '../../components/python/highlight'
import { PythonLab, TracePlayer } from '../../components/python/TracePlayer'
import type { Trace } from '../../lib/python/types'
import snapshots from './snapshots.json'
import snippets from './snippets.json'

type Key = keyof typeof snippets
const traces = snapshots as unknown as Record<Key, Trace>
const SCENES: Key[] = ['bind', 'rebind', 'types', 'ops', 'convert', 'alias', 'immutable']

export default function VariablesAndTypes() {
  const steps: Step[] = [
    {
      title: 'A name for a value',
      caption: 'Assignment ties a name to an object',
      body: (
        <>
          <p>
            In Python, <code>age = 21</code> does two things. It creates an <strong>object</strong> in memory, here the whole number 21. Then it ties the <strong>name</strong> <code>age</code> to that object.
          </p>
          <p>The figure shows both halves. Names live on the left. Objects live on the right, each labelled with its type. The arrow is the assignment.</p>
          <Aside>It helps to think of a variable as a label you stick on a value, not a box you put a value into. The difference matters later in this lesson.</Aside>
        </>
      ),
    },
    {
      title: 'Pointing the name somewhere else',
      caption: 'Rebinding moves the arrow, it doesn’t change 72',
      body: (
        <>
          <p>
            Assign to the same name again and Python doesn’t overwrite anything. It makes a new object and moves the label. Watch the arrow from <code>score</code> jump from 72 to 85.
          </p>
          <p>
            The old object, with no name left pointing at it, fades out. Python frees memory that nothing refers to. The third line, <code>score = score + 5</code>, reads the current value first, builds 90, then moves the label again.
          </p>
          <Try>Click any line of the code in the figure to stop at that point.</Try>
        </>
      ),
    },
    {
      title: 'Every value has a type',
      caption: 'The five basic types side by side',
      body: (
        <>
          <p>Every object knows what kind of thing it is. Five basic types cover most everyday values:</p>
          <ul>
            <li>
              <code>int</code>: whole numbers, like a count of rows
            </li>
            <li>
              <code>float</code>: numbers with a decimal point, like a price
            </li>
            <li>
              <code>str</code>: text, written between quotes
            </li>
            <li>
              <code>bool</code>: <code>True</code> or <code>False</code>
            </li>
            <li>
              <code>NoneType</code>: the single value <code>None</code>, meaning “nothing here yet”
            </li>
          </ul>
          <p>
            <code>type(x)</code> asks an object what it is. Notice the type belongs to the object, not to the name: the label has no type of its own.
          </p>
        </>
      ),
    },
    {
      title: 'Types decide what operations mean',
      caption: 'Same symbols, different results',
      body: (
        <>
          <p>
            The type of a value decides what an operator does with it. <code>/</code> always gives a <code>float</code>, so 7 / 2 is 3.5. <code>//</code> divides and keeps only the whole part, giving the <code>int</code> 3.
          </p>
          <p>
            For text, <code>+</code> means “join”. So <code>"7" + "2"</code> is the string <code>"72"</code>, not the number 9. When data arrives from a file or a form, it is often text, and this is where surprises come from.
          </p>
        </>
      ),
    },
    {
      title: 'Converting, and when Python refuses',
      caption: 'int() and float() build new objects; mixing types raises an error',
      body: (
        <>
          <p>
            You convert explicitly: <code>int("42")</code> reads text as a whole number, <code>float(...)</code> makes a decimal, and <code>str(...)</code> turns anything into text. Each conversion builds a new object. The original is untouched.
          </p>
          <p>Python won’t guess for you. Joining text and a number stops the program with a <code>TypeError</code>, which is the last line of the figure. The fix is to say what you mean:</p>
          <CodeBlock code={'label = "Age: " + str(number)'} />
        </>
      ),
    },
    {
      title: 'Two names, one object',
      caption: 'also = marks copies the arrow, not the list',
      body: (
        <>
          <p>
            Here is why “label, not box” matters. <code>also = marks</code> doesn’t copy the list. It ties a second name to the <em>same</em> object. Two arrows, one list.
          </p>
          <p>
            A list is <strong>mutable</strong>: it can change in place. So <code>also.append(90)</code> changes the one shared list, and printing <code>marks</code> shows 90 too. When you want an independent copy, ask for one with <code>marks.copy()</code>.
          </p>
        </>
      ),
    },
    {
      title: 'Values that never change',
      caption: 'Methods on strings return new strings',
      body: (
        <>
          <p>
            Numbers, strings and tuples are <strong>immutable</strong>: once made, they never change. <code>word.upper()</code> doesn’t alter <code>"data"</code>. It returns a brand new string, which we name <code>loud</code>.
          </p>
          <p>That makes immutable values safe to share between names. Nothing can change them behind your back, which is why Python can let several names point to the same small number or string without risk.</p>
        </>
      ),
    },
    {
      title: 'Your turn: run your own code',
      caption: 'Your program, traced',
      body: (
        <>
          <p>The figure is now a small Python editor. Change the code and press Run. Real Python starts inside this page, runs your program one statement at a time, and draws memory after each one.</p>
          <Try>Make a second name for the list, append to it, and check which arrows change.</Try>
          <Try>
            Add <code>scores = scores + [100]</code>. Does it change the list in place, or build a new one?
          </Try>
          <Try>Trigger an error on purpose and read Python’s message.</Try>
        </>
      ),
    },
  ]

  const stage = (active: number) => {
    if (active >= SCENES.length) return <PythonLab initial={snippets.lab} />
    const key = SCENES[active]
    return <TracePlayer key={key} code={snippets[key]} trace={traces[key]} />
  }

  return (
    <ChapterShell
      id="variables-and-types"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'Assignment creates an object and ties a name to it. A variable is a label, not a box.',
        'Assigning again moves the label to a new object; objects nobody refers to are freed.',
        'Every object has a type (int, float, str, bool, NoneType and more), and the type decides what operations mean.',
        'Converting between types is explicit, with int(), float() and str(); Python raises an error rather than guess.',
        'Lists are mutable and can be shared by several names; numbers, strings and tuples are immutable.',
      ]}
      exercises={[
        <>
          Predict the output, then check it in the lab: <code>x = 5; y = x; x = x + 1; print(x, y)</code>
        </>,
        <>
          What is the type of <code>10 / 5</code>, and why isn’t it <code>int</code>?
        </>,
        <>
          A form gives you <code>"3"</code> and <code>"4"</code> as text. Write the line that adds them as numbers.
        </>,
        <>
          After <code>a = [1, 2]; b = a; b = b + [3]</code>, what is <code>a</code>? Draw the arrows before you run it.
        </>,
      ]}
    />
  )
}
