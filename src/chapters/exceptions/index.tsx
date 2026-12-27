import { Aside, ChapterShell, Try } from '../../components/ChapterShell'
import { traced } from '../../components/python/traced'
import snapshots from './snapshots.json'
import snippets from './snippets.json'

export default function Exceptions() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'error',
        title: 'When a line can’t run',
        caption: 'int("n/a") stops the program',
        body: (
          <>
            <p>
              Some lines can fail. <code>int("n/a")</code> has no sensible answer, so Python <strong>raises an exception</strong>: it stops what it’s doing and reports a <code>ValueError</code>.
            </p>
            <p>Step through to the end. The two good prices were added, then the program stopped on the third, and the last line never ran.</p>
            <Aside>An exception’s name tells you what went wrong. ValueError means the right type with a bad value; TypeError means the wrong type; ZeroDivisionError is what it says.</Aside>
          </>
        ),
      },
      {
        key: 'try',
        title: 'Catching it with try',
        caption: 'The bad price is counted, not fatal',
        body: (
          <>
            <p>
              Wrap the risky line in <code>try</code>. If it raises a <code>ValueError</code>, Python jumps to the matching <code>except</code> block instead of stopping, then carries on with the loop.
            </p>
            <p>Now the program finishes: it adds what it can and counts what it skipped. Real data is messy, and this is how you keep going while staying honest about what was left out.</p>
            <Try>Click line 8 to land on the moment the error is caught.</Try>
          </>
        ),
      },
      {
        key: 'else',
        title: 'else and finally',
        caption: 'finally runs either way',
        body: (
          <>
            <p>
              <code>else</code> runs only when the <code>try</code> block raised nothing. <code>finally</code> runs in every case, even after a <code>return</code>, which makes it the place for clean-up.
            </p>
            <p>The figure runs the function twice: once dividing by 4, once by 0. Both calls print “checked”.</p>
          </>
        ),
      },
      {
        key: 'raise',
        title: 'Raising your own',
        caption: 'A clear message for a bad age',
        body: (
          <>
            <p>
              Your own functions can refuse bad input with <code>raise</code>. A clear message saves whoever calls the function from guessing what went wrong.
            </p>
            <p>
              <code>except ValueError as e</code> catches the exception and ties it to the name <code>e</code>, so you can read its message.
            </p>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'Keep the numbers, report the rest',
      body: (
        <p>
          The lab reads text that people typed. Add values like <code>"3.5"</code> and see what happens, then change <code>int</code> to <code>float</code>.
        </p>
      ),
    },
  )

  return (
    <ChapterShell
      id="exceptions"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'A line that can’t run raises an exception, which stops the program unless something catches it.',
        'try runs risky code; except catches a named kind of exception and lets the program continue.',
        'else runs when nothing went wrong; finally runs every time.',
        'raise lets your own code refuse bad input with a clear message.',
      ]}
      checks={[
        {
          question: (
            <>
              What does <code>int("3.5")</code> raise?
            </>
          ),
          options: [<code>TypeError</code>, <code>ValueError</code>, 'Nothing, it gives 3'],
          answer: 1,
          explain: 'It’s a string, the right type, but its value isn’t a whole number.',
        },
        {
          question: 'Which block runs whether or not an exception happened?',
          options: [<code>except</code>, <code>else</code>, <code>finally</code>],
          answer: 2,
          explain: 'finally always runs, which is why it’s used for clean-up.',
        },
      ]}
      exercises={[
        <>Ask for a number with input() and keep asking until the person types one that works.</>,
        <>
          Open a file that doesn’t exist inside <code>try</code>, and catch <code>FileNotFoundError</code> with a friendly message.
        </>,
        <>
          Make <code>set_age</code> also refuse ages over 150.
        </>,
      ]}
    />
  )
}
