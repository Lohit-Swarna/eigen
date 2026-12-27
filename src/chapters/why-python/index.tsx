import { Aside, ChapterShell, Try } from '../../components/ChapterShell'
import { CodeBlock } from '../../components/python/highlight'
import { traced } from '../../components/python/traced'
import snapshots from './snapshots.json'
import snippets from './snippets.json'

export default function WhyPython() {
  const { steps, stage } = traced(
    snippets,
    snapshots,
    [
      {
        key: 'readable',
        title: 'Code that reads like the idea',
        caption: 'Average and best, one line each',
        body: (
          <>
            <p>
              The book makes the case for Python as the language of data science. One reason you’ve felt already: the code reads close to the idea. An average is the sum divided by the count, and that’s what the line says.
            </p>
            <p>Data work is mostly trying things and reading the results, so a language you can read at a glance saves time on every step.</p>
          </>
        ),
      },
      {
        key: 'csv',
        title: 'Batteries included',
        caption: 'The standard library reads a CSV',
        body: (
          <>
            <p>
              Python comes with a large standard library. The <code>csv</code> module turns lines of text into dictionaries, one per row, with no installing. A comprehension then picks the hot cities.
            </p>
            <Try>Step to line 6 and look at rows: three dictionaries, each with a city and a temperature as text.</Try>
          </>
        ),
      },
      {
        key: 'automate',
        title: 'From analysis to automation',
        caption: 'Write a report file, then read it back',
        body: (
          <>
            <p>
              The same language that analyses data can also do the chores around it: write reports, rename files, fetch data from the web, run every morning on a schedule. One language for the whole job means fewer hand-offs.
            </p>
          </>
        ),
      },
    ],
    {
      title: 'Your turn',
      caption: 'Median salary of a team, standard library only',
      body: (
        <>
          <p>The lab summarises a small CSV with nothing to install. Change the team, or compute the mean as well.</p>
          <p>The biggest reason for Python is its ecosystem. With pandas, the whole lab shrinks to this:</p>
          <CodeBlock code={`import pandas as pd\n\ndf = pd.read_csv("staff.csv")\nprint(df.groupby("dept")["salary"].median())`} />
          <Aside>Python isn’t the fastest language. Its data libraries do the heavy work in fast compiled code underneath, so you get readable code without paying much in speed.</Aside>
        </>
      ),
    },
  )
  return (
    <ChapterShell
      id="why-python"
      steps={steps}
      stage={stage}
      hint="Click a line to step"
      takeaways={[
        'Python code reads close to the idea, which suits the try-and-look rhythm of data work.',
        'Its standard library handles files, CSV, statistics and more with nothing to install.',
        'One language covers analysis and the automation around it.',
        'Its ecosystem (NumPy, pandas, scikit-learn and others) does heavy work in fast compiled code.',
      ]}
      checks={[
        {
          question: 'Why can Python data libraries be fast even though Python itself isn’t?',
          options: ['They skip error checks', 'The heavy work runs in compiled code underneath', 'They use less data'],
          answer: 1,
          explain: 'Libraries like NumPy hand the loops to fast compiled code.',
        },
      ]}
      exercises={[<>Write a script that reads a CSV of your expenses and prints the total per category, using only the csv module.</>]}
    />
  )
}
