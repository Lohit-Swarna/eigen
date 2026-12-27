import { Aside, ChapterShell, Try } from '../../components/ChapterShell'
import { traced } from '../../components/python/traced'
import snapshots from './snapshots.json'
import snippets from './snippets.json'

export default function RecordsAndClasses() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'dicts',
        title: 'Records as dictionaries',
        caption: 'A list of dictionaries, one per person',
        body: (
          <>
            <p>
              Data science code juggles <strong>records</strong>: one person, one sale, one sensor reading. The quickest way to hold one is a dictionary, and a list of them makes a table.
            </p>
            <p>It works, but nothing stops a typo like <code>"aeg"</code> from creating a broken record. As programs grow, structure starts to pay.</p>
          </>
        ),
      },
      {
        key: 'dataclass',
        title: 'Records with a shape',
        caption: 'A dataclass: named fields, written once',
        body: (
          <>
            <p>
              A <strong>dataclass</strong> declares the fields once, with their types. Python writes the <code>__init__</code> for you, and printing a record shows its fields.
            </p>
            <p>The figure draws each Person as an object with two fields, the same picture as the classes lesson in Book I.</p>
          </>
        ),
      },
      {
        key: 'dataset',
        title: 'A class for a whole table',
        caption: 'Methods that work on columns',
        body: (
          <>
            <p>
              Object-oriented programming shines when data and the operations on it belong together. A <code>Dataset</code> class holds rows and offers methods such as <code>column</code> and <code>mean</code>.
            </p>
            <p>Watch the frames stack: <code>mean()</code> calls <code>column()</code>, which builds a list and hands it back.</p>
            <Aside>This is a tiny version of what pandas’ DataFrame is: a table object with many methods.</Aside>
          </>
        ),
      },
      {
        key: 'special',
        title: 'Making a class feel built in',
        caption: 'len() works because of __len__',
        body: (
          <>
            <p>
              Methods with double underscores let your objects join in with Python’s own syntax. Define <code>__len__</code> and <code>len(d)</code> works.
            </p>
            <p>
              <code>where</code> returns a <em>new</em> Dataset instead of changing the old one, so you can chain filters without losing the original. The figure shows both datasets side by side.
            </p>
            <Try>The test passed to where is a lambda, a small function written in one line.</Try>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'Add a method and use it',
      body: (
        <p>
          The lab’s Dataset has a <code>biggest</code> method. Add <code>smallest</code>, or a <code>__len__</code>, and call it.
        </p>
      ),
    },
  )
  return (
    <ChapterShell
      id="records-and-classes"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'Dictionaries are the quickest records; a list of them is a table.',
        'Dataclasses give records named, typed fields and write __init__ for you.',
        'A class can hold a whole table with methods that work on it, like a small DataFrame.',
        'Special methods such as __len__ let your objects work with Python’s built-in functions.',
      ]}
      checks={[
        {
          question: (
            <>
              What does defining <code>__len__</code> on a class let you do?
            </>
          ),
          options: [<>Call <code>len(obj)</code></>, 'Make the object faster', 'Store more rows'],
          answer: 0,
          explain: 'Python’s len() calls the object’s __len__ method.',
        },
        {
          question: 'Why might where() return a new Dataset instead of changing the old one?',
          options: ['It uses less memory', 'The original stays intact, so filters can be chained safely', 'Python requires it'],
          answer: 1,
          explain: 'Returning a new object keeps the original data available and makes chaining safe.',
        },
      ]}
      exercises={[<>Write a dataclass for a book (title, author, year) and a function that returns the books published after a given year.</>]}
    />
  )
}
