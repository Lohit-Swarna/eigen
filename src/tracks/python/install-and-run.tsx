import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import { Terminal, type TermLine } from '../../components/python/Terminal'
import snapshots from './install-and-run.snapshots.json'
import snippets from './install-and-run.snippets.json'

const T = (title: string, lines: TermLine[]) => <Terminal title={title} lines={lines} />

export default function InstallAndRun() {
  return (
    <PyLesson
      lesson="install-and-run"
      snippets={snippets}
      snapshots={snapshots}
      hint="Scroll, then run"
      scenes={[
        {
          title: 'Is Python already here?',
          caption: 'Asking the computer which Python it has',
          figure: T('Checking for Python', [
            { kind: 'note', text: 'Windows: open Command Prompt or PowerShell' },
            { kind: 'cmd', text: 'python --version', prompt: '>' },
            { kind: 'out', text: 'Python 3.13.1' },
            { kind: 'note', text: 'macOS or Linux: open Terminal' },
            { kind: 'cmd', text: 'python3 --version' },
            { kind: 'out', text: 'Python 3.12.3' },
            { kind: 'note', text: 'any Python 3 version works for this track' },
          ]),
          body: (
            <>
              <p>
                A college lab is setting up thirty laptops for a Python course. The first job on each one: find out whether Python is already installed. Python is a program like any other, and you talk to it through the <strong>terminal</strong>, a window where you type commands.
              </p>
              <p>
                On Windows the command is <code>python</code>; on macOS and Linux it is usually <code>python3</code>. If it answers with a version starting with 3, you’re ready.
              </p>
            </>
          ),
        },
        {
          title: 'Installing it',
          caption: 'The one checkbox that matters on Windows',
          figure: T('Installing Python 3', [
            { kind: 'note', text: 'Windows: download the installer from python.org/downloads' },
            { kind: 'note', text: 'tick “Add python.exe to PATH”, then Install Now' },
            { kind: 'note', text: 'macOS: the python.org installer, or with Homebrew:' },
            { kind: 'cmd', text: 'brew install python' },
            { kind: 'note', text: 'Ubuntu or Debian Linux:' },
            { kind: 'cmd', text: 'sudo apt install python3 python3-pip python3-venv' },
            { kind: 'note', text: 'then close the terminal, open a new one, and check again' },
          ]),
          body: (
            <>
              <p>
                If Python isn’t there, get it from the official site, <strong>python.org</strong>. On Windows, tick <em>Add python.exe to PATH</em> in the first screen of the installer. Without it, the terminal can’t find Python and says <code>'python' is not recognized</code>.
              </p>
              <p>On a Mac, the python.org installer works, as does Homebrew. Most Linux systems have Python already; the package manager adds the extras.</p>
              <Aside>Open a new terminal after installing. A terminal that was already open won’t know about the new program yet.</Aside>
            </>
          ),
        },
        {
          title: 'Talking to Python directly',
          caption: 'The >>> prompt answers each line at once',
          figure: T('The interactive prompt', [
            { kind: 'cmd', text: 'python3' },
            { kind: 'out', text: 'Python 3.13.1 … Type "help" for more information.' },
            { kind: 'cmd', text: '7 * 24', prompt: '>>>' },
            { kind: 'out', text: '168' },
            { kind: 'cmd', text: '"chai" * 3', prompt: '>>>' },
            { kind: 'out', text: "'chaichaichai'" },
            { kind: 'cmd', text: 'exit()', prompt: '>>>' },
          ]),
          body: (
            <>
              <p>
                Type <code>python3</code> on its own and you get Python’s <strong>interactive prompt</strong>, <code>&gt;&gt;&gt;</code>. Each line you type is run straight away and its result is shown. It’s the quickest way to try an idea.
              </p>
              <p>
                <code>exit()</code> or Ctrl+D (Ctrl+Z then Enter on Windows) takes you back to the terminal.
              </p>
            </>
          ),
        },
        {
          title: 'Programs live in .py files',
          caption: 'Save the code, then run the file',
          figure: T('Running a file', [
            { kind: 'note', text: 'hello.py, written in any editor (VS Code is a good free one)' },
            { kind: 'out', text: 'name = "Asha"' },
            { kind: 'out', text: 'print("Hello,", name)' },
            { kind: 'note', text: 'in the same folder:' },
            { kind: 'cmd', text: 'python3 hello.py' },
            { kind: 'out', text: 'Hello, Asha' },
          ]),
          body: (
            <>
              <p>
                Anything longer than a few lines goes in a file ending in <code>.py</code>. Write it in an editor, save it, and run it with <code>python3 hello.py</code> from the folder it’s in. Python runs the lines from top to bottom, then stops.
              </p>
              <Try>Every lesson in this track also runs Python right here in the page, so you can practise without installing anything.</Try>
            </>
          ),
        },
        {
          key: 'hello',
          title: 'Your first program, step by step',
          caption: 'Two names, three lines, one output',
          body: (
            <>
              <p>
                This is the same program, traced. The figure shows what Python remembers after each line: <code>name</code> on the left, the text it refers to on the right. <code>print</code> writes its values on one line, separated by spaces.
              </p>
              <p>The next lesson is all about that left-hand column: variables.</p>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Real Python, in the page', body: <p>Change the name and the city, add a line of your own, and press Run. The first run loads Python into the page, which takes a few seconds.</p> }}
      takeaways={[
        'Check for Python in a terminal with python --version (Windows) or python3 --version (macOS, Linux).',
        'Install from python.org; on Windows tick “Add python.exe to PATH”.',
        'The >>> prompt runs one line at a time; .py files hold whole programs, run with python3 file.py.',
        'print writes values to the screen, separated by spaces.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'On a Windows laptop, the terminal says “python is not recognized as an internal or external command”. What is the most likely cause?',
          options: ['The computer is too old', 'Python isn’t installed, or wasn’t added to PATH', 'The code has a bug'],
          answer: 1,
          explain: 'The terminal can’t find a program named python. Install it, or re-run the installer and tick Add python.exe to PATH.',
        },
        {
          kind: 'choose',
          prompt: (
            <>
              What does the <code>&gt;&gt;&gt;</code> prompt mean?
            </>
          ),
          options: ['Python is waiting for a line to run', 'The program has finished with an error', 'You need to install a package'],
          answer: 0,
          explain: 'It is Python’s interactive prompt, ready for the next line.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write a program that prints exactly two lines: <code>Hello, Manifold</code> and then <code>Ready to learn</code>.
            </>
          ),
          starter: `print("Hello, Manifold")\n`,
          tests: [{ stdout: 'Hello, Manifold\nReady to learn', label: 'prints both lines, in order' }],
          hint: <>Each call to print writes one line.</>,
        },
      ]}
    />
  )
}
