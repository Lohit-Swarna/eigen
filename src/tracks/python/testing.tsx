import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import { Terminal } from '../../components/python/Terminal'
import snapshots from './testing.snapshots.json'
import snippets from './testing.snippets.json'

export default function Testing() {
  return (
    <PyLesson
      lesson="testing"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'assert',
          title: 'Checks that run themselves',
          caption: 'assert is silent when the statement is true',
          body: (
            <>
              <p>
                A shop’s discount code runs on every sale, so a mistake costs real money. <code>assert</code> states something that must be true. If it is, nothing happens; if not, Python stops with an <code>AssertionError</code>.
              </p>
              <p>A few asserts next to a function are the smallest possible test suite.</p>
            </>
          ),
        },
        {
          key: 'fail',
          title: 'A test finds a bug',
          caption: 'The empty list crashes average()',
          body: (
            <>
              <p>
                Tests are most useful at the edges. An average of no values divides by zero, and the second check finds it: the program stops on line 5 with <code>ZeroDivisionError</code>.
              </p>
              <p>Better to find that here than in front of a customer.</p>
            </>
          ),
        },
        {
          key: 'fixed',
          title: 'Fix it, and keep the test',
          caption: 'Both checks pass now',
          body: (
            <>
              <p>
                The fix handles the empty list first. The test stays, so if anyone breaks this case later, it fails straight away. That’s a <strong>regression test</strong>.
              </p>
            </>
          ),
        },
        {
          title: 'Tests in a real project: pytest',
          caption: 'Test files and one command',
          figure: (
            <Terminal
              title="test_prices.py and pytest"
              lines={[
                { kind: 'note', text: 'test_prices.py' },
                { kind: 'out', text: 'from prices import discount' },
                { kind: 'out', text: 'def test_ten_percent():' },
                { kind: 'out', text: '    assert discount(200, 10) == 180' },
                { kind: 'cmd', text: 'pip install pytest', prompt: '(.venv) $' },
                { kind: 'cmd', text: 'pytest', prompt: '(.venv) $' },
                { kind: 'out', text: 'test_prices.py .                     [100%]' },
                { kind: 'out', text: '1 passed in 0.01s' },
              ]}
            />
          ),
          body: (
            <>
              <p>
                In real projects, tests live in files named <code>test_*.py</code>, as functions named <code>test_*</code>. The <strong>pytest</strong> tool finds and runs them all, and shows exactly which assert failed and why.
              </p>
              <Aside>Write a test whenever you fix a bug: first make it fail, then fix the code until it passes.</Aside>
              <Try>Every Practice problem in this track is graded by tests just like these.</Try>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Tests for a PIN code checker', body: <p>The lab tests a six-digit PIN code check. Add a test for a PIN with a space in it. Does it pass?</p> }}
      takeaways={[
        'assert checks that a statement is true and stops the program if it isn’t.',
        'Test the edges: empty inputs, zero, the biggest and smallest values.',
        'Keep tests after a fix so the bug can’t quietly return.',
        'pytest runs test_* functions from test_*.py files and reports failures in detail.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              What happens when <code>assert 2 + 2 == 5</code> runs?
            </>
          ),
          options: ['Nothing', 'An AssertionError stops the program', 'It prints False'],
          answer: 1,
          explain: 'A false assert raises AssertionError.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Fix <code>initials(name)</code> so these tests pass: <code>"Asha Rao"</code> gives <code>"AR"</code>, a single name gives one letter, and an empty name gives <code>""</code>.
            </>
          ),
          starter: `def initials(name):\n    parts = name.split()\n    return parts[0][0] + parts[1][0]\n`,
          tests: [
            { expr: 'initials("Asha Rao")', expect: '"AR"' },
            { expr: 'initials("Meera")', expect: '"M"' },
            { expr: 'initials("")', expect: '""', label: 'an empty name gives ""' },
            { expr: 'initials("ravi kumar singh")', expect: '"RKS"' },
          ],
          hint: <><code>"".join(p[0].upper() for p in name.split())</code></>,
        },
      ]}
    />
  )
}
