import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import { Terminal } from '../../components/python/Terminal'
import snapshots from './input-output.snapshots.json'
import snippets from './input-output.snippets.json'

export default function InputOutput() {
  return (
    <PyLesson
      lesson="input-output"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'print',
          title: 'print, with options',
          caption: 'sep between values, end after them',
          body: (
            <>
              <p>
                A canteen’s billing screen is just text, printed neatly. <code>print</code> puts a space between values and a new line at the end. <code>sep=</code> changes the separator; <code>end=</code> changes what comes after.
              </p>
            </>
          ),
        },
        {
          key: 'format',
          title: 'f-strings that line things up',
          caption: 'Width, alignment, decimals, commas and percentages',
          body: (
            <>
              <p>Inside an f-string, a colon after the value sets its format:</p>
              <ul>
                <li>
                  <code>{'{item:<10}'}</code>: at least 10 characters, aligned left (<code>&gt;</code> for right)
                </li>
                <li>
                  <code>{'{price:>10.2f}'}</code>: right-aligned, two decimal places
                </li>
                <li>
                  <code>{'{price:,.2f}'}</code>: with thousands separators
                </li>
                <li>
                  <code>{'{share:.1%}'}</code>: as a percentage with one decimal
                </li>
              </ul>
              <p>This is how receipts and reports line up their columns.</p>
            </>
          ),
        },
        {
          title: 'Asking the user with input()',
          caption: 'input() always returns text',
          figure: (
            <Terminal
              title="age.py, run in a terminal"
              lines={[
                { kind: 'out', text: 'typed = input("How old are you? ")' },
                { kind: 'out', text: 'age = int(typed)' },
                { kind: 'out', text: 'print(f"Next year you will be {age + 1}.")' },
                { kind: 'cmd', text: 'python3 age.py' },
                { kind: 'out', text: 'How old are you? 21' },
                { kind: 'out', text: 'Next year you will be 22.' },
              ]}
            />
          ),
          body: (
            <>
              <p>
                In a terminal program, <code>input("question")</code> shows the question, waits for the user to type and press Enter, and returns what they typed, <em>always as text</em>.
              </p>
              <p>
                So <code>input()</code> is almost always followed by a conversion: <code>int()</code> for a whole number, <code>float()</code> for a decimal.
              </p>
              <Aside>The page’s labs don’t use input(), because there’s no terminal to type into. The next scene traces the same steps with the typed text written in.</Aside>
            </>
          ),
        },
        {
          key: 'convert',
          title: 'From typed text to a number',
          caption: 'The same program, traced',
          body: (
            <>
              <p>
                Here the typed answer is written in as <code>"21"</code>, a string. <code>int()</code> makes it the number 21, which can be added to. Forget the conversion and <code>"21" + 1</code> raises a TypeError.
              </p>
              <Try>Step through and compare the types of typed and age in the figure.</Try>
            </>
          ),
        },
      ]}
      lab={{ caption: 'A receipt with aligned columns', body: <p>The lab prints a small receipt with aligned columns. Add an item, then change the widths and see how the layout responds.</p> }}
      takeaways={[
        'print separates values with sep (a space by default) and ends with end (a new line by default).',
        'f-string formats: width and alignment (<, >), decimals (.2f), thousands (,), percentages (%).',
        'input() shows a question and returns the typed text as a string.',
        'Convert input with int() or float() before doing arithmetic.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              A user types <code>5</code>. What is <code>type(input())</code>?
            </>
          ),
          options: [<code>int</code>, <code>str</code>, <code>float</code>],
          answer: 1,
          explain: 'input() always returns a string. Convert it with int() to use it as a number.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Print <code>Mon-Tue-Wed</code> using one <code>print</code> call with three separate values.
            </>
          ),
          starter: `print("Mon", "Tue", "Wed")\n`,
          tests: [{ stdout: 'Mon-Tue-Wed', label: 'prints Mon-Tue-Wed' }],
          hint: <>Use <code>sep="-"</code>.</>,
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>receipt_line(item, price)</code> that returns the item left-aligned in 10 characters, then the price right-aligned in 8 with 2 decimals. <code>receipt_line("Tea", 20)</code> is <code>"Tea          20.00"</code>.
            </>
          ),
          starter: `def receipt_line(item, price):\n    return f"{item} {price}"\n`,
          tests: [
            { expr: 'receipt_line("Tea", 20)', expect: '"Tea          20.00"' },
            { expr: 'receipt_line("Samosa", 15.5)', expect: '"Samosa       15.50"' },
          ],
          hint: <><code>{'f"{item:<10}{price:>8.2f}"'}</code></>,
        },
      ]}
    />
  )
}
