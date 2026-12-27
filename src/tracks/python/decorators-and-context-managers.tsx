import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './decorators-and-context-managers.snapshots.json'
import snippets from './decorators-and-context-managers.snippets.json'

export default function DecoratorsAndContextManagers() {
  return (
    <PyLesson
      lesson="decorators-and-context-managers"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'funcs',
          title: 'Functions are values too',
          caption: 'apply receives shout as an argument',
          body: (
            <>
              <p>
                In Python a function is an object like any other: you can pass it to another function, return it, or store it. <code>apply(shout, "sale")</code> hands the function itself over, and <code>apply</code> calls it.
              </p>
            </>
          ),
        },
        {
          key: 'decorator',
          title: 'Decorators wrap a function',
          caption: '@logged reports every call',
          body: (
            <>
              <p>
                A payments team wants every calculation logged, without editing each function. A <strong>decorator</strong> is a function that takes a function and returns a wrapped one. <code>@logged</code> above <code>add_gst</code> means <code>add_gst = logged(add_gst)</code>.
              </p>
              <p>
                The wrapper runs the original, prints a line, and returns the result unchanged. Web frameworks use the same trick: <code>@app.route("/")</code>.
              </p>
              <Try>Step into the call and watch wrapper() call add_gst() inside it.</Try>
            </>
          ),
        },
        {
          key: 'context',
          title: 'with: set up, then always clean up',
          caption: 'The file is closed after the block',
          body: (
            <>
              <p>
                <code>with</code> uses a <strong>context manager</strong>: something that sets up at the start of the block and tidies up at the end, even if the block raises an error. For files, the tidy-up is closing, so <code>f.closed</code> is True afterwards.
              </p>
            </>
          ),
        },
        {
          key: 'own',
          title: 'Writing your own',
          caption: 'Code before yield runs at the start, after it at the end',
          body: (
            <>
              <p>
                <code>@contextmanager</code> turns a generator into a context manager: code before <code>yield</code> runs when the block begins, code after it when the block ends. Handy for timers, headings, or temporary settings.
              </p>
              <Aside>Decorators and context managers are about structure, not new abilities. Reach for them when the same before-and-after code keeps repeating.</Aside>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Counting calls', body: <p>The lab’s decorator counts how often a function is called. Make it also remember the last argument.</p> }}
      takeaways={[
        'Functions are objects: they can be passed, returned and stored.',
        'A decorator takes a function and returns a wrapped one; @d above def f means f = d(f).',
        'with runs a context manager’s set-up and guaranteed clean-up around a block.',
        '@contextmanager builds one from a generator: before yield is set-up, after is clean-up.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              What is <code>@timer</code> above <code>def report():</code> the same as?
            </>
          ),
          options: [<code>report = timer(report)</code>, <code>timer = report(timer)</code>, <><code>report()</code> then <code>timer()</code></>],
          answer: 0,
          explain: 'The decorator receives the function and its result replaces the name.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write a decorator <code>twice</code> that makes the decorated function run two times and return a list of both results.
            </>
          ),
          starter: `def twice(func):\n    def wrapper(*args):\n        pass\n    return wrapper\n\n@twice\ndef roll(n):\n    return n * 2\n`,
          tests: [{ expr: 'roll(5)', expect: '[10, 10]' }],
          hint: <><code>return [func(*args), func(*args)]</code></>,
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write a decorator <code>rupees</code> that turns a function’s numeric result into text like <code>"Rs 590.00"</code>.
            </>
          ),
          starter: `def rupees(func):\n    return func\n\n@rupees\ndef with_gst(price):\n    return price * 1.18\n`,
          tests: [{ expr: 'with_gst(500)', expect: '"Rs 590.00"' }],
          hint: <>Inside the wrapper: <code>{'return f"Rs {func(*args):.2f}"'}</code></>,
        },
      ]}
    />
  )
}
