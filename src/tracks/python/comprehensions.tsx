import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './comprehensions.snapshots.json'
import snippets from './comprehensions.snippets.json'

export default function Comprehensions() {
  return (
    <PyLesson
      lesson="comprehensions"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'list',
          title: 'A loop in one line',
          caption: 'Every price, with GST',
          body: (
            <>
              <p>
                A shop wants every price with 18% GST added. The loop-and-append pattern takes four lines; a <strong>list comprehension</strong> says it in one: <code>[round(p * 1.18) for p in prices]</code>, read as “round of p times 1.18, for each p in prices”.
              </p>
            </>
          ),
        },
        {
          key: 'filter',
          title: 'Filtering, and choosing',
          caption: 'if at the end filters; if-else at the front chooses',
          body: (
            <>
              <p>
                An <code>if</code> at the end keeps only some items: <code>[p for p in prices if p &lt; 100]</code>.
              </p>
              <p>
                An <code>if … else</code> at the front picks between two values for every item: <code>["cheap" if p &lt; 100 else "dear" for p in prices]</code>. Same words, different place, different job.
              </p>
            </>
          ),
        },
        {
          key: 'dict',
          title: 'Dictionary and set comprehensions',
          caption: 'Curly brackets build dicts and sets',
          body: (
            <>
              <p>
                With curly brackets and a colon, a comprehension builds a dictionary: <code>{'{n: len(n) for n in names}'}</code>. Without the colon, a set.
              </p>
            </>
          ),
        },
        {
          key: 'nested',
          title: 'Two loops in one',
          caption: 'Building a grid, then flattening it',
          body: (
            <>
              <p>
                Comprehensions can nest. The flattening one reads left to right like two loops: for each row, for each x in that row, keep x.
              </p>
              <Aside>When a comprehension needs more than two loops or a long condition, write the plain loop instead. Clear beats clever.</Aside>
              <Try>Step through the grid: the outer comprehension builds one row per pass.</Try>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Marks to grades', body: <p>The lab finds who passed and gives everyone a grade, one line each. Add a list of the names with an A.</p> }}
      takeaways={[
        '[expr for x in items] builds a list by transforming each item.',
        'An if at the end filters; an if-else at the front chooses a value per item.',
        '{k: v for …} builds a dictionary; {x for …} builds a set.',
        'Prefer a plain loop when a comprehension stops being easy to read.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this give?',
          code: `[x * x for x in range(5) if x % 2 == 0]`,
          options: [<code>[0, 4, 16]</code>, <code>[1, 9]</code>, <code>[0, 1, 4, 9, 16]</code>],
          answer: 0,
          explain: 'The even x are 0, 2 and 4; their squares are 0, 4 and 16.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>long_words(text)</code> that returns the words longer than four letters, in lower case, using a comprehension.
            </>
          ),
          starter: `def long_words(text):\n    return []\n`,
          tests: [{ expr: 'long_words("Python makes Data work Simple")', expect: '["python", "makes", "simple"]' }],
          hint: <><code>[w.lower() for w in text.split() if len(w) &gt; 4]</code></>,
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>price_index(items)</code> that turns a list of <code>(name, price)</code> pairs into a dictionary from name to price.
            </>
          ),
          starter: `def price_index(items):\n    return {}\n`,
          tests: [{ expr: 'price_index([("tea", 20), ("vada", 15)])', expect: '{"tea": 20, "vada": 15}' }],
          hint: <><code>{'{name: price for name, price in items}'}</code></>,
        },
      ]}
    />
  )
}
