import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import { CodeBlock } from '../../components/python/highlight'
import snapshots from './final-project.snapshots.json'
import snippets from './final-project.snippets.json'

export default function FinalProject() {
  return (
    <PyLesson
      lesson="final-project"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'model',
          title: 'The plan: an expense tracker',
          caption: 'One dataclass for one expense',
          body: (
            <>
              <p>
                You’re a student with a monthly allowance, and it keeps running out by the 20th. The project: a small expense tracker that records spending, shows where the money goes, warns when you pass your budget, and saves everything to a file.
              </p>
              <p>
                Start with the data. One expense is a day, a category and an amount, so it’s a <strong>dataclass</strong> (from the type hints lesson).
              </p>
            </>
          ),
        },
        {
          key: 'summary',
          title: 'Where does the money go?',
          caption: 'Totals per category, and the biggest',
          body: (
            <>
              <p>
                Totals per category are the counting pattern from the dictionaries lesson: <code>get(cat, 0) + amount</code>. <code>max(…, key=by_cat.get)</code> finds the biggest category, here books.
              </p>
            </>
          ),
        },
        {
          key: 'save',
          title: 'Remembering between runs',
          caption: 'Write to CSV, read it back',
          body: (
            <>
              <p>
                The tracker must survive being closed, so it saves to a CSV file (from the files lesson). Reading it back, amounts arrive as text and are converted with <code>float()</code>.
              </p>
              <Aside>CSV also opens in Excel or Google Sheets, so you can make charts of your spending there.</Aside>
            </>
          ),
        },
        {
          title: 'Putting it together',
          caption: 'A Tracker class: add, total, by_category, save',
          figure: (
            <div style={{ overflow: 'auto', height: '100%' }}>
              <CodeBlock code={snippets.lab} />
            </div>
          ),
          body: (
            <>
              <p>The last scene is the whole program. Notice which lesson each part comes from:</p>
              <ul>
                <li>a dataclass for one expense, a class for the tracker</li>
                <li>
                  <code>raise ValueError</code> refusing a negative amount (errors)
                </li>
                <li>a generator expression to total the amounts (generators)</li>
                <li>the counting dictionary (dictionaries) and the CSV file (files)</li>
              </ul>
              <Try>Then do the practice problems below: each builds one piece, tested like real code.</Try>
            </>
          ),
        },
      ]}
      lab={{ title: 'The whole tracker', caption: 'Run it, then make it yours', body: <p>Add your own week of spending and set your budget. Then extend it: a method that returns the most expensive day, or one that warns when any category passes 40% of the budget.</p> }}
      takeaways={[
        'Start a project from the data: one dataclass per kind of record.',
        'Build small functions and methods that each do one job, then combine them.',
        'Refuse bad input early with clear errors; save to a file so the data survives.',
        'Every piece came from an earlier lesson: that’s what the track has been building towards.',
      ]}
      practice={[
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>by_category(expenses)</code>: given a list of <code>(day, category, amount)</code> tuples, return a dictionary of total amount per category.
            </>
          ),
          starter: `def by_category(expenses):\n    return {}\n`,
          tests: [
            { expr: 'by_category([("Mon", "food", 240), ("Mon", "travel", 60), ("Tue", "food", 180)])', expect: '{"food": 420, "travel": 60}' },
            { expr: 'by_category([])', expect: '{}' },
          ],
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>status(expenses, budget)</code> that returns <code>"ok"</code> while total spending is under 80% of the budget, <code>"careful"</code> from 80% up to the budget, and <code>"over"</code> above it.
            </>
          ),
          starter: `def status(expenses, budget):\n    return "ok"\n`,
          tests: [
            { expr: 'status([("Mon", "food", 500)], 1000)', expect: '"ok"' },
            { expr: 'status([("Mon", "food", 800)], 1000)', expect: '"careful"' },
            { expr: 'status([("Mon", "food", 1000)], 1000)', expect: '"careful"', label: 'exactly the budget is careful' },
            { expr: 'status([("Mon", "food", 700), ("Tue", "books", 450)], 1000)', expect: '"over"' },
          ],
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write a class <code>Tracker</code> with <code>add(day, category, amount)</code> that raises <code>ValueError</code> for amounts of 0 or less, and <code>total()</code> that returns the sum so far.
            </>
          ),
          starter: `class Tracker:\n    def __init__(self):\n        self.items = []\n`,
          tests: [
            { expr: '(lambda t: (t.add("Mon", "food", 240), t.add("Tue", "books", 450), t.total())[2])(Tracker())', expect: '690', label: 'two expenses total 690' },
            { raises: 'Tracker().add("Mon", "food", -5)', error: 'ValueError' },
            { raises: 'Tracker().add("Mon", "food", 0)', error: 'ValueError' },
          ],
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>busiest_day(expenses)</code> that returns the day with the most spending.
            </>
          ),
          starter: `def busiest_day(expenses):\n    return None\n`,
          tests: [{ expr: 'busiest_day([("Mon", "food", 240), ("Tue", "books", 450), ("Mon", "travel", 300)])', expect: '"Mon"' }],
          hint: <>Total per day with a dictionary, then <code>max(totals, key=totals.get)</code>.</>,
        },
      ]}
    />
  )
}
