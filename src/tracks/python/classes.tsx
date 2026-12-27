import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './classes.snapshots.json'
import snippets from './classes.snippets.json'

export default function Classes() {
  return (
    <PyLesson
      lesson="classes"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'class',
          title: 'A blueprint for accounts',
          caption: 'Two Account objects, each with its own fields',
          body: (
            <>
              <p>
                A wallet app has millions of accounts, all shaped alike: an owner and a balance. A <strong>class</strong> describes that shape once; each <strong>object</strong> made from it holds its own values.
              </p>
              <p>
                <code>Account("Asha", 500)</code> creates an object and runs <code>__init__</code> on it, with <code>self</code> standing for the new object. <code>self.balance = balance</code> stores a field on it.
              </p>
            </>
          ),
        },
        {
          key: 'methods',
          title: 'Methods: what an account can do',
          caption: 'deposit and pay change the balance; a refused payment doesn’t',
          body: (
            <>
              <p>
                Functions written inside a class are <strong>methods</strong>. <code>acct.pay(900)</code> passes <code>acct</code> in as <code>self</code>, so the method can check and change that account’s balance.
              </p>
              <p>The rule “don’t pay more than you have” lives in one place, next to the balance it protects.</p>
              <Try>Step into pay and watch it return False before touching the balance.</Try>
            </>
          ),
        },
        {
          key: 'attrs',
          title: 'Shared by all: class attributes',
          caption: 'gst belongs to the class, price to each product',
          body: (
            <>
              <p>
                A value written directly in the class body, like <code>gst = 0.18</code>, is shared by every object. Values set on <code>self</code> belong to one object. Change the rate in one place and every product follows.
              </p>
              <Aside>Use classes when data and the rules about it belong together. For a single calculation, a plain function is simpler.</Aside>
            </>
          ),
        },
      ]}
      lab={{ caption: 'A library book', body: <p>The lab’s Book can be borrowed only once at a time. Add a <code>give_back</code> method and borrow it again.</p> }}
      takeaways={[
        'A class describes a kind of thing; objects made from it hold their own fields.',
        '__init__ runs when an object is made; self is the object being set up.',
        'Methods are functions in a class; obj.method(x) passes obj as self.',
        'Class attributes are shared by all objects; self.x belongs to one.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'Two Account objects are made. You deposit into one. What happens to the other’s balance?',
          options: ['It changes too', 'It stays the same', 'It becomes 0'],
          answer: 1,
          explain: 'Each object has its own fields.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write a class <code>Counter</code> with a <code>count</code> field starting at 0, a method <code>click()</code> that adds 1, and <code>reset()</code> that sets it back to 0.
            </>
          ),
          starter: `class Counter:\n    def __init__(self):\n        pass\n`,
          tests: [
            { expr: '(lambda c: (c.click(), c.click(), c.count)[2])(Counter())', expect: '2', label: 'two clicks count 2' },
            { expr: '(lambda c: (c.click(), c.reset(), c.count)[2])(Counter())', expect: '0', label: 'reset sets it back to 0' },
          ],
        },
        {
          kind: 'lines',
          prompt: 'Calling acct.deposit(100) crashes. Which line has the mistake?',
          code: `class Account:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def deposit(amount):\n        self.balance += amount`,
          answer: 5,
          explain: 'Methods take self as their first parameter: def deposit(self, amount).',
        },
      ]}
    />
  )
}
