import { Aside } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './type-hints-and-dataclasses.snapshots.json'
import snippets from './type-hints-and-dataclasses.snippets.json'

export default function TypeHintsAndDataclasses() {
  return (
    <PyLesson
      lesson="type-hints-and-dataclasses"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'hints',
          title: 'Saying what types you expect',
          caption: 'Hints document; Python doesn’t enforce them',
          body: (
            <>
              <p>
                On a team, the next person to read your function needs to know what goes in and what comes out. <strong>Type hints</strong> say it: <code>prices: list[float]</code>, <code>tip: float = 0.0</code>, and <code>-&gt; float</code> for the result.
              </p>
              <p>
                Python itself ignores them when running. Editors and checkers such as <strong>mypy</strong> read them and warn you before the code runs, for example when you pass text where a number is expected.
              </p>
            </>
          ),
        },
        {
          key: 'dataclass',
          title: 'Dataclasses: records without the boilerplate',
          caption: 'Fields listed once; __init__ and printing written for you',
          body: (
            <>
              <p>
                A food app passes orders around everywhere. <code>@dataclass</code> turns a list of typed fields into a full class: Python writes <code>__init__</code>, a readable printout and <code>==</code> for you. You add only the methods that matter, like <code>amount()</code>.
              </p>
            </>
          ),
        },
        {
          key: 'compare',
          title: 'Equal by value, and frozen',
          caption: 'Two points with the same values are equal',
          body: (
            <>
              <p>
                Dataclasses compare by their fields, so two separately made points with the same coordinates are <code>==</code>. <code>frozen=True</code> forbids changes after creation, which suits values that should never change, like a location.
              </p>
              <Aside>
                For a list as a default, write <code>field(default_factory=list)</code>, as the lab does, so each object gets its own list rather than sharing one.
              </Aside>
            </>
          ),
        },
      ]}
      lab={{ caption: 'A typed cart', body: <p>The lab’s Cart is a dataclass with typed fields and methods. Add a method that returns the most expensive item.</p> }}
      takeaways={[
        'Type hints (x: int, -> str) document what a function expects and returns; tools check them, Python doesn’t.',
        '@dataclass writes __init__, a readable repr and == from a list of fields.',
        'Dataclasses compare by value; frozen=True makes them unchangeable.',
        'Use field(default_factory=list) for list or dict defaults.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'A function is hinted def f(n: int) -> int. What happens if you call f("5") in plain Python?',
          options: ['Python refuses to run it', 'It runs; hints aren’t enforced at run time', 'Python converts "5" to 5'],
          answer: 1,
          explain: 'Hints are for people and tools such as mypy; the interpreter doesn’t check them.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write a dataclass <code>Item</code> with fields <code>name: str</code>, <code>price: float</code> and <code>qty: int = 1</code>, and a method <code>total()</code> returning price × qty.
            </>
          ),
          starter: `from dataclasses import dataclass\n\n`,
          tests: [
            { expr: 'Item("pen", 50.0, 3).total()', expect: '150.0' },
            { expr: 'Item("ink", 120.0).total()', expect: '120.0', label: 'qty defaults to 1' },
            { expr: 'Item("pen", 50.0) == Item("pen", 50.0)', expect: 'True', label: 'equal by value' },
          ],
        },
      ]}
    />
  )
}
