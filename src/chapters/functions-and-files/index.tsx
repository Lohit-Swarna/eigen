import { Aside, ChapterShell, Try } from '../../components/ChapterShell'
import { traced } from '../../components/python/traced'
import snapshots from './snapshots.json'
import snippets from './snippets.json'

export default function FunctionsAndFiles() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'def',
        title: 'A function is a named recipe',
        caption: 'Each call gets its own frame',
        body: (
          <>
            <p>
              <code>def</code> writes a recipe down and gives it a name. Nothing inside runs yet: the figure only gains a name, <code>area</code>, pointing at a function object.
            </p>
            <p>
              Calling <code>area(4, 3)</code> runs the recipe. Python opens a fresh <strong>frame</strong> for the call, ties <code>width</code> and <code>height</code> to the values you passed, runs the body, and hands back whatever follows <code>return</code>. Then the frame disappears.
            </p>
            <Try>Step through and watch the frame of area() appear for each call and vanish after it returns.</Try>
          </>
        ),
      },
      {
        key: 'defaults',
        title: 'Defaults and named arguments',
        caption: 'greeting is filled in when you leave it out',
        body: (
          <>
            <p>
              A parameter can have a <strong>default</strong>: <code>greeting="Hello"</code> is used whenever a call doesn’t say otherwise.
            </p>
            <p>
              You can also name an argument when you call, as in <code>greeting="Hi"</code>. Named arguments make a call read clearly and let you skip the ones you’re happy to leave at their defaults.
            </p>
          </>
        ),
      },
      {
        key: 'scope',
        title: 'Names inside stay inside',
        caption: 'tax lives only in the call’s frame',
        body: (
          <>
            <p>
              Names created inside a function, like <code>tax</code>, belong to that call’s frame. When the call ends they are gone, and the global frame never sees them.
            </p>
            <p>
              A function can still <em>read</em> a global name such as <code>rate</code>. Python looks in the call’s own frame first, then in the global frame.
            </p>
            <Aside>Keep functions honest by passing in what they need. A function that only uses its parameters is easier to test and reuse.</Aside>
          </>
        ),
      },
      {
        key: 'write',
        title: 'Writing a file',
        caption: 'with opens the file and closes it for you',
        body: (
          <>
            <p>
              <code>open("stock.csv", "w")</code> opens a file for writing, creating it if needed. The <code>with</code> block closes it for you at the end, even if something goes wrong inside.
            </p>
            <p>
              <code>write</code> takes text, not numbers, and adds no line breaks of its own. That’s why each line ends with <code>\n</code>. The file here is a small CSV, the plainest way to store a table.
            </p>
          </>
        ),
      },
      {
        key: 'read',
        title: 'Reading it back',
        caption: 'Everything comes back as text',
        body: (
          <>
            <p>
              Opened without <code>"w"</code>, a file is read-only. <code>readline</code> reads one line; <code>read</code> reads the rest.
            </p>
            <p>
              Notice what comes back: strings. Even the 12 and the 7 are text until you convert them with <code>int()</code>, just as with the form values in the last lesson.
            </p>
            <Try>The page runs Python in your browser, so these files live in a small private folder that disappears when you leave.</Try>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'Save a file, then load it',
      body: (
        <>
          <p>
            The lab defines two functions, <code>save</code> and <code>load</code>. Change the text, save a second file, or make <code>load</code> return the number of characters instead.
          </p>
        </>
      ),
    },
  )

  return (
    <ChapterShell
      id="functions-and-files"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'def names a block of code; calling it runs the block in a fresh frame and return hands back a result.',
        'Parameters can have defaults, and arguments can be passed by name.',
        'Names made inside a function live only in that call’s frame.',
        'open() with "w" writes a file and without it reads one; with closes the file for you.',
        'Files hold text, so numbers read from a file must be converted.',
      ]}
      checks={[
        {
          question: (
            <>
              What does <code>print(f())</code> show if <code>f</code> has no <code>return</code> line?
            </>
          ),
          options: [<code>0</code>, <code>None</code>, 'An error'],
          answer: 1,
          explain: 'A function without return hands back None.',
        },
        {
          question: 'After a function call finishes, what happens to the names created inside it?',
          options: ['They join the global frame', 'They are gone with the call’s frame', 'They stay until the program ends'],
          answer: 1,
          explain: 'Each call has its own frame, and it disappears when the call returns.',
        },
        {
          question: (
            <>
              A file contains the line <code>42</code>. What type does <code>f.readline()</code> return?
            </>
          ),
          options: [<code>int</code>, <code>str</code>, <code>float</code>],
          answer: 1,
          explain: 'Reading a file always gives text. Convert with int() to do arithmetic.',
        },
      ]}
      exercises={[
        <>
          Write <code>celsius_to_fahrenheit(c)</code> and call it for 0, 37 and 100.
        </>,
        <>Give it a second parameter with a default, so it can round its answer to a chosen number of places.</>,
        <>Write three of your exam marks to a file, one per line, then read them back and print their total.</>,
      ]}
    />
  )
}
