import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './loops.snapshots.json'
import snippets from './loops.snippets.json'

export default function Loops() {
  return (
    <PyLesson
      lesson="loops"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'for',
          title: 'Once for each item',
          caption: 'amount takes each order in turn',
          body: (
            <>
              <p>
                A restaurant adds up the day’s orders. A <code>for</code> loop runs its indented block once per item, with the loop name (<code>amount</code>) tied to the next item each time.
              </p>
              <p>The pattern is everywhere: start a result before the loop, update it inside, use it after.</p>
              <Try>Click line 4 and step: each pass adds one order to total.</Try>
            </>
          ),
        },
        {
          key: 'range',
          title: 'Counting with range',
          caption: 'range(1, 4) gives 1, 2, 3',
          body: (
            <>
              <p>
                <code>range(start, stop)</code> counts from start up to, but not including, stop. A third number is the step: <code>range(0, 10, 3)</code> gives 0, 3, 6, 9. With one number, <code>range(5)</code> counts 0 to 4.
              </p>
            </>
          ),
        },
        {
          key: 'while',
          title: 'Repeat until something changes',
          caption: 'Stock runs out after three days',
          body: (
            <>
              <p>
                A <code>while</code> loop repeats as long as its condition is true. Use it when you don’t know in advance how many passes you need: how many days until the stock runs out?
              </p>
              <Aside>Something inside the loop must eventually make the condition false. If not, the loop never ends. In the labs, Python stops it for you after a while.</Aside>
            </>
          ),
        },
        {
          key: 'break',
          title: 'Skip one, or stop early',
          caption: 'continue skips the 99; break stops at −5',
          body: (
            <>
              <p>
                A thermometer sends 99 when a reading is garbled, and a negative number when it fails. <code>continue</code> skips to the next item; <code>break</code> leaves the loop completely.
              </p>
            </>
          ),
        },
        {
          key: 'enumerate',
          title: 'Counting as you go',
          caption: 'enumerate gives each item its position',
          body: (
            <>
              <p>
                To number a queue, <code>enumerate</code> hands over pairs of (position, item). <code>start=1</code> counts from 1, the way people do.
              </p>
            </>
          ),
        },
      ]}
      lab={{ caption: 'A multiplication table', body: <p>The lab prints the 7 times table with aligned columns. Change the number, or nest a second loop to print tables 2 to 5.</p> }}
      takeaways={[
        'for runs its block once per item; build results by updating a variable inside the loop.',
        'range(start, stop, step) counts up to, not including, stop.',
        'while repeats while its condition is true; make sure something changes.',
        'continue skips to the next pass; break leaves the loop.',
        'enumerate gives (position, item) pairs.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              What does <code>list(range(2, 11, 4))</code> give?
            </>
          ),
          options: [<code>[2, 6, 10]</code>, <code>[2, 6]</code>, <code>[4, 8]</code>],
          answer: 0,
          explain: 'Start at 2, step 4: 2, 6, 10. 11 isn’t reached, but 10 is below it.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>total_over(amounts, limit)</code> that adds up only the amounts greater than <code>limit</code>.
            </>
          ),
          starter: `def total_over(amounts, limit):\n    total = 0\n    return total\n`,
          tests: [
            { expr: 'total_over([240, 90, 410, 50], 100)', expect: '650' },
            { expr: 'total_over([], 10)', expect: '0' },
          ],
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>days_to_double(amount, rate)</code>: each day the amount grows by <code>rate</code> percent. Return how many days until it is at least double.
            </>
          ),
          starter: `def days_to_double(amount, rate):\n    days = 0\n    return days\n`,
          tests: [
            { expr: 'days_to_double(100, 10)', expect: '8' },
            { expr: 'days_to_double(500, 50)', expect: '2' },
          ],
          hint: <>Use <code>while</code> on a copy of the amount: <code>while now &lt; 2 * amount: now = now * (1 + rate / 100); days += 1</code></>,
        },
        {
          kind: 'lines',
          prompt: 'This loop never ends. Which line should change something but doesn’t?',
          code: `count = 5\nwhile count > 0:\n    print(count)\n    count + 1\nprint("lift off")`,
          answer: 4,
          explain: 'count + 1 computes a value and throws it away, and goes the wrong way. It should be count = count - 1.',
        },
      ]}
    />
  )
}
