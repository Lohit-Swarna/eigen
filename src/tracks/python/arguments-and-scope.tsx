import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './arguments-and-scope.snapshots.json'
import snippets from './arguments-and-scope.snippets.json'

export default function ArgumentsAndScope() {
  return (
    <PyLesson
      lesson="arguments-and-scope"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'defaults',
          title: 'Defaults and names',
          caption: 'Leave out what the usual order already says',
          body: (
            <>
              <p>
                A café takes most orders as “one regular”. Parameters with <strong>defaults</strong>, <code>qty=1, size="regular"</code>, are filled in when the caller leaves them out. Passing <code>size="large"</code> by name skips straight to the one you want to change.
              </p>
            </>
          ),
        },
        {
          key: 'star',
          title: 'Any number of arguments: *args',
          caption: 'prices collects every positional value',
          body: (
            <>
              <p>
                <code>*prices</code> gathers any number of values into a tuple, so <code>total(100, 250, 50)</code> works for any length of order. Parameters after it, like <code>discount</code>, must be passed by name.
              </p>
            </>
          ),
        },
        {
          key: 'kwargs',
          title: 'Any named arguments: **kwargs',
          caption: 'details collects the named extras into a dict',
          body: (
            <>
              <p>
                <code>**details</code> gathers any named arguments into a dictionary. It suits functions that pass options along, or build something from whatever fields the caller has.
              </p>
            </>
          ),
        },
        {
          key: 'scope',
          title: 'Where names live',
          caption: 'local_note dies with the call; count is global',
          body: (
            <>
              <p>
                Names created inside a function are <strong>local</strong>: they exist only in that call’s frame. To change a variable outside, a function must say <code>global</code>.
              </p>
              <Aside>Prefer passing values in and returning results out. Functions that quietly change globals are hard to test and easy to break.</Aside>
            </>
          ),
        },
        {
          key: 'lambda',
          title: 'Small functions without a name',
          caption: 'Sort orders by their amount',
          body: (
            <>
              <p>
                <code>lambda o: o[1]</code> is a one-line function with no name, handy when another function needs a little rule, like which part of each order to sort by.
              </p>
              <Try>Change the key to sort orders by name instead.</Try>
            </>
          ),
        },
      ]}
      lab={{ caption: 'A pizza order', body: <p>The lab mixes a default, *toppings and a named option. Order a small pizza with three toppings.</p> }}
      takeaways={[
        'Defaults fill in parameters the caller leaves out; named arguments can be given in any order.',
        '*args gathers extra positional values into a tuple; **kwargs gathers extra named ones into a dict.',
        'Names made inside a function are local to its call; global lets it change an outer name (use sparingly).',
        'lambda writes a small unnamed function, often as a sort key.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does order("tea", size="large") return?',
          code: `def order(item, qty=1, size="regular"):\n    return f"{qty} x {size} {item}"`,
          options: ['"1 x large tea"', '"large x regular tea"', 'An error'],
          answer: 0,
          explain: 'qty keeps its default of 1; size is given by name.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>average(*nums)</code> that returns the average of any number of values, or 0 if none are given.
            </>
          ),
          starter: `def average(*nums):\n    return 0\n`,
          tests: [
            { expr: 'average(2, 4, 9)', expect: '5.0' },
            { expr: 'average(7)', expect: '7.0' },
            { expr: 'average()', expect: '0' },
          ],
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>by_price(items)</code> that sorts a list of <code>(name, price)</code> pairs from cheapest to dearest, using a lambda as the key.
            </>
          ),
          starter: `def by_price(items):\n    return items\n`,
          tests: [{ expr: 'by_price([("dosa", 60), ("tea", 20), ("thali", 150)])', expect: '[("tea", 20), ("dosa", 60), ("thali", 150)]' }],
          hint: <><code>sorted(items, key=lambda p: p[1])</code></>,
        },
      ]}
    />
  )
}
