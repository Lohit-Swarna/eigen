import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './numbers.snapshots.json'
import snippets from './numbers.snippets.json'

export default function Numbers() {
  return (
    <PyLesson
      lesson="numbers"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'ops',
          title: 'The seven operators',
          caption: '17 and 5, every way',
          body: (
            <>
              <p>A school canteen does arithmetic all day: totals, change, how many full trays. Python’s operators:</p>
              <ul>
                <li>
                  <code>+ - *</code>: add, subtract, multiply
                </li>
                <li>
                  <code>/</code>: divide, always giving a float (17 / 5 is 3.4)
                </li>
                <li>
                  <code>//</code>: divide and drop the remainder (17 // 5 is 3)
                </li>
                <li>
                  <code>%</code>: the remainder (17 % 5 is 2)
                </li>
                <li>
                  <code>**</code>: power (2 ** 10 is 1024)
                </li>
              </ul>
            </>
          ),
        },
        {
          key: 'float',
          title: 'Why 0.1 + 0.2 isn’t 0.3',
          caption: 'Floats are very close, not exact',
          body: (
            <>
              <p>
                Computers store decimals in binary, and 0.1 has no exact binary form, just as ⅓ has no exact decimal form. So <code>0.1 + 0.2</code> is 0.30000000000000004, and comparing it with <code>==</code> fails.
              </p>
              <p>Round before comparing, or check that the difference is tiny.</p>
              <Aside>
                For money, many programs count in whole paise or use the <code>decimal</code> module, so sums come out exact.
              </Aside>
            </>
          ),
        },
        {
          key: 'convert',
          title: 'Turning text into numbers',
          caption: 'int(), round() and the difference',
          body: (
            <>
              <p>
                Prices typed into a form arrive as text. <code>int("249")</code> converts to a whole number; <code>float()</code> to a decimal.
              </p>
              <p>
                Going the other way, <code>round()</code> rounds to the nearest whole number, while <code>int()</code> just cuts off the decimal part. 293.82 rounds to 294 but truncates to 293.
              </p>
            </>
          ),
        },
        {
          key: 'bill',
          title: 'Splitting a restaurant bill',
          caption: 'Total, tip and share, in order',
          body: (
            <>
              <p>
                Three friends split a ₹1,840 dinner with a 10% tip. Python follows the usual order: brackets first, then <code>**</code>, then <code>* / // %</code>, then <code>+ -</code>. The brackets around <code>total + tip</code> make sure the tip is added before dividing.
              </p>
              <Try>Remove the brackets in your head: what would each person pay then?</Try>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Minutes into hours and minutes', body: <p>The lab turns a journey of 437 minutes into hours and minutes using <code>//</code> and <code>%</code>. Try a journey of a day and a half.</p> }}
      takeaways={[
        '/ always gives a float; // drops the remainder; % gives the remainder; ** is power.',
        'Floats are approximate: round before comparing, or compare with a small tolerance.',
        'int() and float() convert text to numbers; round() rounds, int() truncates.',
        'Brackets first, then **, then * / // %, then + −.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              What is <code>23 // 4</code> and <code>23 % 4</code>?
            </>
          ),
          options: ['5.75 and 0', '5 and 3', '6 and 1'],
          answer: 1,
          explain: '4 goes into 23 five whole times, with 3 left over.',
        },
        {
          kind: 'choose',
          prompt: (
            <>
              What does <code>print(0.1 + 0.2 == 0.3)</code> print?
            </>
          ),
          options: ['True', 'False', 'An error'],
          answer: 1,
          explain: 'The sum is 0.30000000000000004, so the comparison is False.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>split_bill(total, people, tip_percent)</code> that returns each person’s share including the tip, rounded to 2 decimal places.
            </>
          ),
          starter: `def split_bill(total, people, tip_percent):\n    return 0\n`,
          tests: [
            { expr: 'split_bill(1840, 3, 10)', expect: '674.67' },
            { expr: 'split_bill(1000, 4, 0)', expect: '250.0' },
            { expr: 'split_bill(999, 2, 5)', expect: '524.48' },
          ],
          hint: <><code>round((total + total * tip_percent / 100) / people, 2)</code></>,
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>trays(plates)</code>: a tray holds 12 plates. Return how many trays you need, counting a part-full tray as one.
            </>
          ),
          starter: `def trays(plates):\n    return 0\n`,
          tests: [
            { expr: 'trays(24)', expect: '2' },
            { expr: 'trays(25)', expect: '3' },
            { expr: 'trays(0)', expect: '0' },
          ],
          hint: <>Full trays are <code>plates // 12</code>; add one more if <code>plates % 12</code> isn’t 0.</>,
        },
      ]}
    />
  )
}
