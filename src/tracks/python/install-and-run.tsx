import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import { Terminal, type TermLine } from "../../components/python/Terminal";
import snapshots from "./install-and-run.snapshots.json";
import snippets from "./install-and-run.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
/** A terminal that types itself out, one more line per step. */
const typing =
  (title: string, lines: TermLine[], upTo: number[]) => (b: number) => (
    <Terminal title={title} lines={lines.slice(0, upTo[b])} />
  );

const check: TermLine[] = [
  { kind: "note", text: "Windows: Command Prompt or PowerShell" },
  { kind: "cmd", text: "python --version", prompt: ">" },
  { kind: "out", text: "Python 3.13.1" },
  { kind: "note", text: "macOS or Linux: Terminal" },
  { kind: "cmd", text: "python3 --version" },
  { kind: "out", text: "Python 3.12.3" },
];
const install: TermLine[] = [
  { kind: "note", text: "Windows: installer from python.org/downloads" },
  { kind: "note", text: "☑ Add python.exe to PATH  → Install Now" },
  { kind: "note", text: "macOS, with Homebrew:" },
  { kind: "cmd", text: "brew install python" },
  { kind: "note", text: "Ubuntu or Debian:" },
  { kind: "cmd", text: "sudo apt install python3 python3-pip python3-venv" },
  { kind: "note", text: "then open a NEW terminal and check again" },
];
const repl: TermLine[] = [
  { kind: "cmd", text: "python3" },
  { kind: "cmd", text: "7 * 24", prompt: ">>>" },
  { kind: "out", text: "168" },
  { kind: "cmd", text: '"chai" * 3', prompt: ">>>" },
  { kind: "out", text: "'chaichaichai'" },
  { kind: "cmd", text: "exit()", prompt: ">>>" },
];

const recipe = framesPicture(
  beats(
    {
      f: {
        k: "crate",
        x: 60,
        y: 70,
        value: "hello.py",
        kind: "a saved file: the recipe",
        w: 200,
        h: 220,
        size: 22,
        fill: C.paper,
      },
    },
    {
      l1: {
        k: "text",
        x: 80,
        y: 140,
        text: 'name = "Asha"',
        mono: true,
        size: 14,
        anchor: "start",
      },
    },
    {
      l2: {
        k: "text",
        x: 80,
        y: 175,
        text: 'print("Hello,", name)',
        mono: true,
        size: 13,
        anchor: "start",
      },
    },
    {
      arr: { k: "arrow", x1: 280, y1: 180, x2: 360, y2: 180 },
      run: {
        k: "crate",
        x: 370,
        y: 140,
        value: "python3 hello.py",
        kind: "run it",
        w: 230,
        h: 70,
        size: 16,
        fill: C.ink2,
      },
    },
    { out: { k: "bubble", x: 485, y: 290, text: "Hello, Asha" } },
  ),
  "A program is a recipe saved in a .py file, then run",
);

export default function InstallAndRun() {
  return (
    <PictureLesson
      track="python"
      lesson="install-and-run"
      scenes={[
        {
          title: "Is Python already here?",
          say: "Ask the terminal. Any version starting with 3 is ready.",
          beats: [
            { note: "Open the terminal." },
            { note: "On Windows, type python --version." },
            { note: "Python 3: you’re set." },
            { note: "On a Mac or Linux, it’s python3." },
            { note: "Same answer: a 3.x version." },
          ],
          picture: typing("Checking for Python", check, [1, 2, 3, 5, 6]),
        },
        {
          title: "Installing it",
          say: "Get it from python.org. On Windows, tick the PATH box.",
          beats: [
            { note: "Windows: download the installer." },
            { note: "The one box that matters." },
            { note: "Mac: one Homebrew line." },
            { note: "Linux: one apt line." },
            { note: "A fresh terminal finds the new Python." },
          ],
          picture: typing("Installing Python 3", install, [1, 2, 4, 6, 7]),
        },
        {
          title: "A calculator that talks back",
          say: "python3 on its own opens the >>> prompt: type a line, get the answer.",
          beats: [
            { note: "Start Python." },
            { note: "Hours in a week?" },
            { note: "168." },
            { note: "Text can be repeated too." },
            { note: "exit() to leave." },
          ],
          picture: typing("The >>> prompt", repl, [1, 2, 3, 5, 6]),
        },
        {
          title: "Programs are saved recipes",
          say: "Longer code goes in a .py file. Python runs it top to bottom.",
          code: snippets.hello,
          beats: [
            { line: 1, note: "Open an editor and make hello.py." },
            { line: 1, note: "Line 1 remembers a name." },
            { line: 2, note: "Line 2 prints it." },
            { line: 3, note: "Save, then run the file." },
            { line: 3, note: "It prints, then stops." },
          ],
          picture: recipe,
          inside: inside("hello"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        { where: "Checking your setup", code: "python3 --version" },
        { where: "A quick sum", code: ">>> 1499 * 3" },
        { where: "Running a script", code: "python3 report.py" },
      ]}
      lab={{
        prompt:
          "Your first program. Change the name and the city, then press Run.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 1,
          q: "If Python is installed, what answers?",
          options: ["A version, like Python 3.13", "Nothing at all"],
          answer: 0,
        },
        1: {
          at: 0,
          q: "Which box matters on Windows?",
          options: ["Add python.exe to PATH", "Install for all users"],
          answer: 0,
        },
        2: { at: 1, q: "7 * 24 is…", options: ["168", "724"], answer: 0 },
        3: {
          at: 3,
          q: "python3 hello.py prints…",
          options: ["Hello, Asha", 'name = "Asha"'],
          answer: 0,
        },
      }}
      remember={[
        "python --version (Windows) or python3 --version checks.",
        "Install from python.org; tick “Add to PATH” on Windows.",
        ">>> runs one line; python3 file.py runs a whole file.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt:
            "On a Windows laptop, the terminal says “python is not recognized as an internal or external command”. What is the most likely cause?",
          options: [
            "The computer is too old",
            "Python isn’t installed, or wasn’t added to PATH",
            "The code has a bug",
          ],
          answer: 1,
          explain:
            "The terminal can’t find a program named python. Install it, or re-run the installer and tick Add python.exe to PATH.",
        },
        {
          kind: "choose",
          prompt: (
            <>
              What does the <code>&gt;&gt;&gt;</code> prompt mean?
            </>
          ),
          options: [
            "Python is waiting for a line to run",
            "The program has finished with an error",
            "You need to install a package",
          ],
          answer: 0,
          explain:
            "It is Python’s interactive prompt, ready for the next line.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write a program that prints exactly two lines:{" "}
              <code>Hello, Eigen</code> and then <code>Ready to learn</code>.
            </>
          ),
          starter: `print("Hello, Eigen")\n`,
          tests: [
            {
              stdout: "Hello, Eigen\nReady to learn",
              label: "prints both lines, in order",
            },
          ],
          hint: <>Each call to print writes one line.</>,
        },
      ]}
    />
  );
}
