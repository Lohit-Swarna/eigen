import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './conditions.snapshots.json'
import snippets from './conditions.snippets.json'

export default function Conditions() {
  return (
    <PyLesson
      lesson="conditions"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'compare',
          title: 'Questions with yes-or-no answers',
          caption: 'Comparisons produce True or False',
          body: (
            <>
              <p>
                A results portal turns marks into a verdict. It starts with comparisons: <code>&gt;=</code>, <code>&lt;=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>==</code> (equal) and <code>!=</code> (not equal). Each produces a <code>bool</code>: <code>True</code> or <code>False</code>.
              </p>
              <Aside>
                One <code>=</code> ties a name to a value; two, <code>==</code>, asks whether two values are equal. Mixing them up is the most common beginner bug.
              </Aside>
            </>
          ),
        },
        {
          key: 'ifelif',
          title: 'if, elif, else',
          caption: 'The first true condition wins',
          body: (
            <>
              <p>
                <code>if</code> runs its indented block when its condition is true. <code>elif</code> (“else if”) is checked only when everything above it was false, and <code>else</code> catches whatever is left.
              </p>
              <p>Watch the arrow: with 72 marks it skips the distinction line, lands on first class, and never looks at the rest. Order matters: put the strictest test first.</p>
              <Try>Click line 2, then step: the condition on line 2 is checked and skipped.</Try>
            </>
          ),
        },
        {
          key: 'logic',
          title: 'and, or, not',
          caption: 'Combining conditions',
          body: (
            <>
              <p>
                A cinema lets in anyone 18 or over, <code>or</code> anyone with a parent. A discount needs a child <code>and</code> a ticket over ₹100. <code>not</code> flips True and False.
              </p>
              <p>
                Python stops as soon as it knows the answer: in <code>a or b</code>, if <code>a</code> is true, <code>b</code> isn’t even looked at.
              </p>
            </>
          ),
        },
        {
          key: 'truthy',
          title: 'Empty means false',
          caption: 'Empty text, empty lists and zero count as False',
          body: (
            <>
              <p>
                An <code>if</code> can test any value, not just True and False. Empty things count as false: <code>""</code>, <code>[]</code>, <code>{'{}'}</code>, <code>0</code> and <code>None</code>. Everything else counts as true, even the text <code>"0"</code>.
              </p>
              <p>
                That makes <code>if not name:</code> a neat way to fill in a default when a form field was left blank.
              </p>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Railway fare rules', body: <p>The lab applies a senior-citizen discount, a child fare and a long-distance surcharge. Try an 8-year-old on a 600 km trip.</p> }}
      takeaways={[
        'Comparisons (== != < <= > >=) produce True or False; = assigns, == compares.',
        'if / elif / else runs the first branch whose condition is true, and only that one.',
        'and needs both, or needs either, not flips; Python stops as soon as the answer is known.',
        'Empty values (“”, [], {}, 0, None) count as false in a condition.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'With marks = 80, what does this print?',
          code: `if marks >= 40:\n    print("pass")\nelif marks >= 75:\n    print("distinction")`,
          options: ['pass', 'distinction', 'pass, then distinction'],
          answer: 0,
          explain: 'The first true branch runs and the rest are skipped. The stricter test should come first.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>grade(marks)</code>: 75 and above is <code>"A"</code>, 60 to 74 is <code>"B"</code>, 40 to 59 is <code>"C"</code>, below 40 is <code>"F"</code>.
            </>
          ),
          starter: `def grade(marks):\n    return "F"\n`,
          tests: [
            { expr: 'grade(91)', expect: '"A"' },
            { expr: 'grade(75)', expect: '"A"' },
            { expr: 'grade(74)', expect: '"B"' },
            { expr: 'grade(40)', expect: '"C"' },
            { expr: 'grade(12)', expect: '"F"' },
          ],
          hint: <>Start with the highest band: <code>if marks &gt;= 75: return "A"</code>, then <code>elif</code> downwards.</>,
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>can_vote(age, citizen)</code> that returns True only for citizens aged 18 or over.
            </>
          ),
          starter: `def can_vote(age, citizen):\n    return False\n`,
          tests: [
            { expr: 'can_vote(18, True)', expect: 'True' },
            { expr: 'can_vote(17, True)', expect: 'False' },
            { expr: 'can_vote(40, False)', expect: 'False' },
          ],
        },
        {
          kind: 'lines',
          prompt: 'This should print “even” for even numbers, but it’s a syntax error. Which line?',
          code: `n = 10\nif n % 2 = 0:\n    print("even")`,
          answer: 2,
          explain: 'Comparing needs ==. A single = is assignment, which isn’t allowed inside an if.',
        },
      ]}
    />
  )
}
