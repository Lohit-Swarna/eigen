import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { Terminal, type TermLine } from '../../components/python/Terminal'
import { PythonLab } from '../../components/python/TracePlayer'

const FIGS: { title: string; lines: TermLine[] }[] = [
  {
    title: 'Making a project folder its own environment',
    lines: [
      { kind: 'cmd', text: 'mkdir weather && cd weather' },
      { kind: 'cmd', text: 'python3 -m venv .venv' },
      { kind: 'note', text: 'switch it on (macOS or Linux)' },
      { kind: 'cmd', text: 'source .venv/bin/activate' },
      { kind: 'note', text: 'on Windows: .venv\\Scripts\\activate' },
      { kind: 'cmd', text: 'which python', prompt: '(.venv) $' },
      { kind: 'out', text: '…/weather/.venv/bin/python' },
    ],
  },
  {
    title: 'Installing a library with pip',
    lines: [
      { kind: 'cmd', text: 'pip install requests', prompt: '(.venv) $' },
      { kind: 'out', text: 'Collecting requests' },
      { kind: 'out', text: 'Successfully installed requests-2.x …' },
      { kind: 'cmd', text: 'pip list', prompt: '(.venv) $' },
      { kind: 'out', text: 'requests   2.x' },
      { kind: 'cmd', text: 'pip freeze > requirements.txt', prompt: '(.venv) $' },
      { kind: 'note', text: 'anyone can rebuild it with: pip install -r requirements.txt' },
    ],
  },
  {
    title: 'A notebook mixes code, results and notes',
    lines: [
      { kind: 'cmd', text: 'pip install notebook', prompt: '(.venv) $' },
      { kind: 'cmd', text: 'jupyter notebook', prompt: '(.venv) $' },
      { kind: 'out', text: 'Jupyter Server is running at: http://localhost:8888/…' },
      { kind: 'note', text: 'in a cell, press Shift+Enter to run it' },
      { kind: 'out', text: 'In [1]: temps = [31, 29, 33]' },
      { kind: 'out', text: 'In [2]: sum(temps) / len(temps)' },
      { kind: 'out', text: 'Out[2]: 31.0' },
    ],
  },
  {
    title: 'Asking Python itself',
    lines: [
      { kind: 'cmd', text: 'python3' },
      { kind: 'cmd', text: 'help(round)', prompt: '>>>' },
      { kind: 'out', text: 'round(number, ndigits=None)' },
      { kind: 'out', text: '    Round a number to a given precision in decimal digits.' },
      { kind: 'cmd', text: 'dir("text")[-6:]', prompt: '>>>' },
      { kind: 'out', text: "['swapcase', 'title', 'translate', 'upper', 'zfill', …]" },
    ],
  },
]

const lab = `# The standard library comes with Python: no pip needed.
import math
import statistics
import random

random.seed(4)
temps = []
for day in range(7):
    temps.append(random.randint(25, 35))
print(temps)
print("mean", statistics.mean(temps))
print("median", statistics.median(temps))
print("sqrt of 2", round(math.sqrt(2), 4))
`

export default function EssentialTools() {
  const steps: Step[] = [
    {
      title: 'One environment per project',
      caption: 'venv gives a folder its own Python',
      body: (
        <>
          <p>
            Projects need different libraries, sometimes different versions of the same one. A <strong>virtual environment</strong> gives each project folder its own private set, so installing something for one never breaks another.
          </p>
          <p>
            <code>python3 -m venv .venv</code> makes one, and <code>activate</code> switches it on. The <code>(.venv)</code> in the prompt is how you know it’s on.
          </p>
        </>
      ),
    },
    {
      title: 'Installing libraries with pip',
      caption: 'pip fetches libraries from the Python Package Index',
      body: (
        <>
          <p>
            <strong>pip</strong> downloads libraries from the Python Package Index and installs them into the active environment. Everything in the later books of this course, from NumPy to scikit-learn, arrives this way.
          </p>
          <p>
            <code>pip freeze &gt; requirements.txt</code> writes down exactly what you installed, so someone else can rebuild the same environment with one command.
          </p>
          <Aside>Only install packages you meant to, by their exact names. Look-alike names on the package index are a known trick.</Aside>
        </>
      ),
    },
    {
      title: 'Notebooks for exploring data',
      caption: 'Code, output and notes in one page',
      body: (
        <>
          <p>
            A <strong>Jupyter notebook</strong> is a page of cells. A cell can hold code, which you run with Shift+Enter, or notes written in plain text. Results appear right under the code that made them.
          </p>
          <p>
            That makes notebooks the usual place to explore a dataset step by step. For programs you run again and again, a plain <code>.py</code> file in an editor such as VS Code is tidier.
          </p>
        </>
      ),
    },
    {
      title: 'Help is built in',
      caption: 'help() and dir() answer from inside Python',
      body: (
        <>
          <p>
            <code>help(x)</code> prints the documentation for almost anything, and <code>dir(x)</code> lists what an object can do. They work offline and always match the version you’re running.
          </p>
          <Try>In the lab, add a line with print(dir(math)) to see everything the math module offers.</Try>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'The standard library, ready to use',
      body: (
        <p>
          Python ships with a large <strong>standard library</strong>. The lab uses three modules from it, <code>math</code>, <code>statistics</code> and <code>random</code>, with nothing to install. Change the seed or the range and run it again.
        </p>
      ),
    },
  ]
  const stage = (active: number) => (active < FIGS.length ? <Terminal key={active} title={FIGS[active].title} lines={FIGS[active].lines} /> : <PythonLab initial={lab} />)
  return (
    <ChapterShell
      id="essential-tools"
      steps={steps}
      stage={stage}
      hint="Scroll to change the figure"
      takeaways={[
        'A virtual environment keeps each project’s libraries separate.',
        'pip installs libraries into the active environment; requirements.txt records them.',
        'Jupyter notebooks mix code, results and notes, which suits exploring data.',
        'help() and dir() answer questions from inside Python.',
        'The standard library (math, statistics, random and many more) needs no installing.',
      ]}
      checks={[
        {
          question: 'Why use a virtual environment for each project?',
          options: ['It makes Python run faster', 'It keeps each project’s libraries apart', 'It is needed to run a .py file'],
          answer: 1,
          explain: 'Separate environments stop one project’s installs from breaking another.',
        },
        {
          question: (
            <>
              Which of these needs <code>pip install</code> before you can import it?
            </>
          ),
          options: [<code>math</code>, <code>statistics</code>, <code>requests</code>],
          answer: 2,
          explain: 'math and statistics are in the standard library; requests comes from the package index.',
        },
      ]}
      exercises={[
        <>Make a folder with its own environment, install one library, and write requirements.txt.</>,
        <>Start a notebook and compute the mean of five numbers in two cells.</>,
        <>
          Use <code>help(str.split)</code> to find out what its <code>maxsplit</code> argument does.
        </>,
      ]}
    />
  )
}
