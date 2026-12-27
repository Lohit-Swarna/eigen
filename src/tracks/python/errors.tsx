import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './errors.snapshots.json'
import snippets from './errors.snippets.json'

export default function Errors() {
  return (
    <PyLesson
      lesson="errors"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'crash',
          title: 'A program meets bad data',
          caption: 'int("n/a") stops everything',
          body: (
            <>
              <p>
                A price list scraped from a website has “n/a” where a price is missing. <code>int("n/a")</code> can’t work, so Python <strong>raises an exception</strong>, a <code>ValueError</code>, and the program stops on that line. The total is never printed.
              </p>
              <Aside>Read the last line of an error first: it names the exception and says what went wrong. The lines above say where.</Aside>
            </>
          ),
        },
        {
          key: 'try',
          title: 'Catching it',
          caption: 'Bad prices are set aside, not fatal',
          body: (
            <>
              <p>
                Put the risky line in a <code>try</code> block. If it raises a <code>ValueError</code>, Python jumps to <code>except ValueError</code> instead of stopping, and the loop carries on. The program finishes, and it reports what it skipped.
              </p>
              <Try>Click line 8 to land on the moment the error is caught.</Try>
            </>
          ),
        },
        {
          key: 'kinds',
          title: 'Different errors, different handling',
          caption: 'ZeroDivisionError and TypeError',
          body: (
            <>
              <p>
                Catch the specific kinds you expect, each with its own response. A bare <code>except:</code> catches everything, including your own typos, and hides real bugs.
              </p>
              <p>Common ones: ValueError (right type, bad value), TypeError (wrong type), KeyError (missing dictionary key), IndexError (position out of range), FileNotFoundError.</p>
            </>
          ),
        },
        {
          key: 'raise',
          title: 'Raising your own',
          caption: 'Refusing a withdrawal with a clear message',
          body: (
            <>
              <p>
                Your functions can refuse bad requests with <code>raise ValueError("…")</code>. The caller catches it with <code>except ValueError as e</code> and can read the message with <code>str(e)</code>.
              </p>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Keep asking until it’s a number', body: <p>The lab tries each typed answer until one is a number. Add more answers, or a check that the age is between 1 and 120.</p> }}
      takeaways={[
        'An exception stops the program at the line that failed, unless something catches it.',
        'try / except catches a named kind of exception so the program can carry on.',
        'Catch specific exceptions; a bare except hides real bugs.',
        'raise lets your own code refuse bad input with a clear message.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              Which exception does <code>{'{"a": 1}["b"]'}</code> raise?
            </>
          ),
          options: [<code>IndexError</code>, <code>KeyError</code>, <code>ValueError</code>],
          answer: 1,
          explain: 'Looking up a missing key in a dictionary raises KeyError.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>to_number(text)</code> that returns the text as a float, or <code>None</code> if it isn’t a number.
            </>
          ),
          starter: `def to_number(text):\n    return float(text)\n`,
          tests: [
            { expr: 'to_number("3.5")', expect: '3.5' },
            { expr: 'to_number("abc")', expect: 'None' },
            { expr: 'to_number("")', expect: 'None' },
          ],
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>set_age(age)</code> that returns the age, but raises <code>ValueError</code> if it is below 0 or above 150.
            </>
          ),
          starter: `def set_age(age):\n    return age\n`,
          tests: [
            { expr: 'set_age(30)', expect: '30' },
            { raises: 'set_age(-1)', error: 'ValueError' },
            { raises: 'set_age(151)', error: 'ValueError' },
          ],
        },
      ]}
    />
  )
}
