import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './iterators-and-generators.snapshots.json'
import snippets from './iterators-and-generators.snippets.json'

export default function IteratorsAndGenerators() {
  return (
    <PyLesson
      lesson="iterators-and-generators"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'iter',
          title: 'What a for loop really does',
          caption: 'iter() makes a cursor; next() moves it on',
          body: (
            <>
              <p>
                A bank’s token display calls one customer at a time. Under every <code>for</code> loop is the same idea: <code>iter(queue)</code> makes an <strong>iterator</strong>, a cursor over the items, and <code>next()</code> hands over the next one. When there are none left, the loop stops.
              </p>
            </>
          ),
        },
        {
          key: 'gen',
          title: 'A generator makes values on demand',
          caption: 'yield hands out a token and pauses',
          body: (
            <>
              <p>
                A function with <code>yield</code> is a <strong>generator</strong>. Calling it doesn’t run it; it gives you a machine. Each <code>next()</code> runs it until the next <code>yield</code>, hands that value out, and pauses right there, remembering <code>n</code>.
              </p>
              <p>This one never ends, and that’s fine: it only makes a token when someone asks.</p>
              <Try>Step through and watch the frame of tokens() appear and pause three times.</Try>
            </>
          ),
        },
        {
          key: 'lazy',
          title: 'Filtering without building a list',
          caption: 'Values flow out one at a time',
          body: (
            <>
              <p>
                <code>big_orders</code> yields matching orders one by one. Nothing is stored in between, so the same code works on a list of four orders or a file of forty million.
              </p>
              <Aside>
                A generator can be used once. After <code>list(found)</code> has taken everything, it is empty.
              </Aside>
            </>
          ),
        },
        {
          key: 'expr',
          title: 'Generator expressions',
          caption: 'Round brackets instead of square ones',
          body: (
            <>
              <p>
                <code>(n * n for n in range(1, 6))</code> looks like a list comprehension in round brackets. It makes values only as <code>sum</code> asks for them, so no list of squares is ever built.
              </p>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Finding errors in a log', body: <p>The lab yields only the error lines of a log. Make it also yield the line number of each error.</p> }}
      takeaways={[
        'A for loop uses an iterator: iter() makes one, next() takes the next item.',
        'A function with yield is a generator: it hands out values one at a time and pauses between them.',
        'Generators keep nothing in memory between values, so they work on huge or endless data.',
        '(x for x in …) is a generator expression; a generator can be used up only once.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this print?',
          code: `def count():\n    yield 1\n    yield 2\n\ng = count()\nprint(list(g), list(g))`,
          options: ['[1, 2] [1, 2]', '[1, 2] []', 'An error'],
          answer: 1,
          explain: 'The first list() uses the generator up; the second gets nothing.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write a generator <code>evens(limit)</code> that yields the even numbers from 0 up to and including <code>limit</code>.
            </>
          ),
          starter: `def evens(limit):\n    pass\n`,
          tests: [
            { expr: 'list(evens(8))', expect: '[0, 2, 4, 6, 8]' },
            { expr: 'list(evens(1))', expect: '[0]' },
            { expr: 'type(evens(4)).__name__', expect: '"generator"', label: 'it is a generator' },
          ],
          hint: <><code>for n in range(0, limit + 1, 2): yield n</code></>,
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write a generator <code>chunks(items, size)</code> that yields lists of <code>size</code> items at a time (the last may be shorter).
            </>
          ),
          starter: `def chunks(items, size):\n    pass\n`,
          tests: [{ expr: 'list(chunks([1, 2, 3, 4, 5], 2))', expect: '[[1, 2], [3, 4], [5]]' }],
          hint: <><code>for i in range(0, len(items), size): yield items[i:i + size]</code></>,
        },
      ]}
    />
  )
}
