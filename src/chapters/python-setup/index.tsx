import { ChapterShell, Aside, Try, type Step } from '../../components/ChapterShell'
import { CodeBlock } from '../../components/python/highlight'
import { Terminal, type TermLine } from '../../components/python/Terminal'
import { PythonLab } from '../../components/python/TracePlayer'

const program = `prices = [4.99, 12.50, 3.25]
total = sum(prices)
print("Items:", len(prices))
print("Total:", round(total, 2))`

const FIGS: { title: string; lines: TermLine[] }[] = [
  {
    title: 'shop.py and what it prints',
    lines: [
      ...program.split('\n').map((t) => ({ kind: 'out' as const, text: t })),
      { kind: 'note', text: 'running it' },
      { kind: 'cmd', text: 'python shop.py' },
      { kind: 'out', text: 'Items: 3' },
      { kind: 'out', text: 'Total: 20.74' },
    ],
  },
  {
    title: 'Checking the installation',
    lines: [
      { kind: 'note', text: 'Windows (Command Prompt or PowerShell)' },
      { kind: 'cmd', text: 'python --version', prompt: '>' },
      { kind: 'out', text: 'Python 3.x.y' },
      { kind: 'note', text: 'macOS or Linux (Terminal)' },
      { kind: 'cmd', text: 'python3 --version' },
      { kind: 'out', text: 'Python 3.x.y' },
      { kind: 'note', text: 'any 3.x version works for these lessons' },
    ],
  },
  {
    title: 'The interactive prompt',
    lines: [
      { kind: 'cmd', text: 'python3' },
      { kind: 'out', text: 'Python 3.x.y … Type "help" for more information.' },
      { kind: 'cmd', text: '2 + 3', prompt: '>>>' },
      { kind: 'out', text: '5' },
      { kind: 'cmd', text: '19.99 * 3', prompt: '>>>' },
      { kind: 'out', text: '59.97' },
      { kind: 'cmd', text: '"data" * 3', prompt: '>>>' },
      { kind: 'out', text: "'datadatadata'" },
      { kind: 'cmd', text: 'exit()', prompt: '>>>' },
    ],
  },
  {
    title: 'A script, saved and run',
    lines: [
      { kind: 'note', text: 'hello.py, saved from any text editor' },
      { kind: 'out', text: 'name = "Asha"' },
      { kind: 'out', text: 'print("Hello,", name)' },
      { kind: 'note', text: 'in the folder where hello.py lives' },
      { kind: 'cmd', text: 'python hello.py' },
      { kind: 'out', text: 'Hello, Asha' },
    ],
  },
]

export default function PythonSetup() {
  const steps: Step[] = [
    {
      title: 'A language you can read',
      caption: 'A four-line program and its output',
      body: (
        <>
          <p>Python is a programming language: you write instructions as plain text, and a program called the <strong>interpreter</strong> reads them from top to bottom and carries them out.</p>
          <p>It is the most common language in data science because it reads almost like English. Even before you learn it, you can probably guess what this does:</p>
          <CodeBlock code={program} output={'Items: 3\nTotal: 20.74'} />
        </>
      ),
    },
    {
      title: 'Installing Python',
      caption: 'Confirming that Python is installed',
      body: (
        <>
          <p>
            The standard installer comes from <strong>python.org</strong>, under Downloads. Pick the latest Python 3 release for your system.
          </p>
          <ul>
            <li>
              <strong>Windows:</strong> run the installer and tick <em>Add python.exe to PATH</em> on its first screen, so the command works from any folder.
            </li>
            <li>
              <strong>macOS:</strong> run the installer package from python.org. The command is then <code>python3</code>.
            </li>
            <li>
              <strong>Linux:</strong> Python 3 is usually already there. If not, install it with your package manager, for example <code>sudo apt install python3</code>.
            </li>
          </ul>
          <p>Then open a terminal and ask for the version, as in the figure. A version number means you’re ready.</p>
          <Aside>Many data scientists install Python through a distribution such as Anaconda, which comes with popular analysis libraries like NumPy and pandas already included. Either route works for these lessons.</Aside>
        </>
      ),
    },
    {
      title: 'Talking to Python directly',
      caption: 'The >>> prompt answers each line immediately',
      body: (
        <>
          <p>
            Type <code>python</code> (or <code>python3</code>) on its own and you get the <strong>interactive prompt</strong>, shown as <code>&gt;&gt;&gt;</code>. Each line you type is run at once and its value is printed.
          </p>
          <p>It is the quickest way to try an idea or check a calculation. Notice the last example: multiplying text by a number repeats it. Types matter, which is the subject of the next lesson.</p>
        </>
      ),
    },
    {
      title: 'Writing a script',
      caption: 'Saving code in a file and running it',
      body: (
        <>
          <p>
            For anything longer than a line or two, write your code in a file ending in <code>.py</code> and run the whole file with <code>python hello.py</code>. That file is a <strong>script</strong>.
          </p>
          <p>Any plain-text editor will do. Editors made for code, such as VS Code, or notebooks such as Jupyter, add colour, hints and a run button, but they all run the same interpreter underneath.</p>
        </>
      ),
    },
    {
      title: 'Your turn: Python in this page',
      caption: 'A real Python interpreter, running in your browser',
      body: (
        <>
          <p>Nothing to install for this one. The figure is a real Python interpreter running inside the page. Edit the program and press Run.</p>
          <Try>Add a fourth price to the list and run it again.</Try>
          <Try>
            Print the average price with <code>total / len(prices)</code>.
          </Try>
        </>
      ),
    },
  ]

  const stage = (active: number) => (active < FIGS.length ? <Terminal key={active} title={FIGS[active].title} lines={FIGS[active].lines} /> : <PythonLab initial={program + '\nprint("Average:", round(total / len(prices), 2))'} />)

  return (
    <ChapterShell
      id="python-setup"
      steps={steps}
      stage={stage}
      hint="Figures type themselves out"
      takeaways={[
        'Python code is plain text that the interpreter runs from top to bottom.',
        'Install Python 3 from python.org (or a distribution such as Anaconda), then check it with python --version or python3 --version.',
        'The >>> prompt runs one line at a time; scripts in .py files run as a whole.',
      ]}
      exercises={[
        'Install Python on your own computer and print the version number.',
        'At the >>> prompt, work out how many seconds there are in a week.',
        'Write a script that prints your name and the length of your name, using len().',
      ]}
    />
  )
}
