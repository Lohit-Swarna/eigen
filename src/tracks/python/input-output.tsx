import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./input-output.snapshots.json";
import snippets from "./input-output.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const line = (y: number, text: string, c: string = C.ink) => ({
  k: "text" as const,
  x: 90,
  y,
  text,
  mono: true,
  size: 17,
  c,
  anchor: "start" as const,
});

const screen = framesPicture(
  beats(
    { l1: line(110, "tea coffee juice") },
    { l2: line(150, "tea | coffee") },
    { l3: line(190, "loading...") },
    {
      l3: { text: "loading...done" },
      note: {
        k: "text",
        x: 320,
        y: 300,
        text: 'end="..." kept the next print on the same line',
        size: 14,
        c: C.red,
      },
    },
  ),
  "A screen shows what each print writes",
  <>
    <rect x={60} y={60} width={520} height={190} fill={C.ink} />
    <rect x={60} y={60} width={520} height={190} fill="none" stroke={C.ink} />
  </>,
);

const receipt = framesPicture(
  beats(
    {
      r: { k: "rect", x: 140, y: 40, w: 360, h: 300, fill: C.paper },
      h: {
        k: "text",
        x: 320,
        y: 80,
        text: "RECEIPT",
        mono: true,
        size: 15,
        c: C.ink3,
      },
    },
    {
      a: {
        k: "text",
        x: 165,
        y: 140,
        text: "Notebook  |   1249.50|",
        mono: true,
        size: 17,
        c: C.ink,
        anchor: "start",
      },
    },
    {
      pad1: {
        k: "text",
        x: 225,
        y: 175,
        text: "← 10 wide, left",
        size: 12,
        c: C.blue,
      },
      pad2: {
        k: "text",
        x: 405,
        y: 175,
        text: "10 wide, right →",
        size: 12,
        c: C.blue,
      },
    },
    {
      b: {
        k: "text",
        x: 165,
        y: 240,
        text: "1,249.50 12.5%",
        mono: true,
        size: 17,
        c: C.ink,
        anchor: "start",
      },
      n: {
        k: "text",
        x: 320,
        y: 290,
        text: "commas for thousands, % for shares",
        size: 13,
        c: C.red,
      },
    },
  ),
  "A receipt with neatly lined-up columns",
);

const form = framesPicture(
  beats(
    {
      box: {
        k: "crate",
        x: 60,
        y: 110,
        value: '"21"',
        kind: "what was typed: text",
        w: 160,
        h: 70,
        size: 24,
        fill: C.blueSoft,
      },
    },
    {
      arrow: { k: "arrow", x1: 230, y1: 145, x2: 290, y2: 145 },
      num: {
        k: "crate",
        x: 300,
        y: 110,
        value: "21",
        kind: "int(…): a number",
        w: 120,
        h: 70,
        size: 24,
        fill: C.sageSoft,
      },
    },
    {
      plus: {
        k: "crate",
        x: 460,
        y: 110,
        value: "22",
        kind: "+ 1",
        w: 120,
        h: 70,
        size: 24,
        fill: C.sageSoft,
      },
    },
    { out: { k: "bubble", x: 320, y: 300, text: "Next year you will be 22." } },
  ),
  "An age typed into a form arrives as text and must be turned into a number",
);

export default function InputOutput() {
  return (
    <PictureLesson
      track="python"
      lesson="input-output"
      scenes={[
        {
          title: "print writes a line",
          say: "print shows values with spaces between and a new line after. sep and end change those.",
          code: snippets.print,
          beats: [
            { line: 1, note: "Spaces between, new line after." },
            { line: 2, note: "sep changes what goes between." },
            {
              line: 3,
              note: 'end="..." changes what goes after: no new line.',
            },
            { line: 4, note: 'So "done" lands on the same line.' },
          ],
          picture: screen,
          inside: inside("print"),
          insideLabel: "Inside Python",
        },
        {
          title: "Line up a receipt",
          say: "Inside an f-string, :<10 and :>10 set a width; .2f sets two decimals.",
          code: snippets.format,
          beats: [
            { line: 1, note: "An item and its price." },
            { line: 4, note: "Name padded left, price padded right." },
            { line: 4, note: "Columns line up on every row." },
            {
              line: 5,
              note: "Commas for thousands; % turns 0.125 into 12.5%.",
            },
          ],
          picture: receipt,
          inside: inside("format"),
          insideLabel: "Inside Python",
        },
        {
          title: "Typed text is text",
          say: "input() always gives text. Turn it into a number before doing maths.",
          code: snippets.convert,
          beats: [
            { line: 1, note: 'Someone typed 21: it arrives as the text "21".' },
            { line: 2, note: "int() turns it into the number 21." },
            { line: 3, note: "Now maths works." },
            { line: 4, note: "Put it back into a sentence." },
          ],
          picture: form,
          inside: inside("convert"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "A progress message",
          code: 'print(f"Uploaded {done}/{total}")',
        },
        { where: "A price tag", code: 'f"Rs {price:,.2f}"' },
        { where: "Asking for a PIN code", code: 'pin = int(input("PIN: "))' },
      ]}
      lab={{
        prompt: "A tiny receipt. Add an item and run it.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 2,
          q: 'print("done") comes next. Where does it appear?',
          options: ["On the same line", "On a new line"],
          answer: 0,
        },
        1: {
          at: 0,
          q: "{price:>10.2f} puts the price…",
          options: ["On the right, with 2 decimals", "On the left"],
          answer: 0,
        },
        2: {
          at: 1,
          q: 'int("21") + 1 is…',
          options: ["22", '"211"', "An error"],
          answer: 0,
        },
      }}
      remember={[
        "print(a, b, sep=…, end=…) writes a line.",
        'f"{x:>10.2f}" sets width and decimals.',
        "input() gives text; int() or float() turn it into a number.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: (
            <>
              A user types <code>5</code>. What is <code>type(input())</code>?
            </>
          ),
          options: [<code>int</code>, <code>str</code>, <code>float</code>],
          answer: 1,
          explain:
            "input() always returns a string. Convert it with int() to use it as a number.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Print <code>Mon-Tue-Wed</code> using one <code>print</code> call
              with three separate values.
            </>
          ),
          starter: `print("Mon", "Tue", "Wed")\n`,
          tests: [{ stdout: "Mon-Tue-Wed", label: "prints Mon-Tue-Wed" }],
          hint: (
            <>
              Use <code>sep="-"</code>.
            </>
          ),
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>receipt_line(item, price)</code> that returns the item
              left-aligned in 10 characters, then the price right-aligned in 8
              with 2 decimals. <code>receipt_line("Tea", 20)</code> is{" "}
              <code>"Tea 20.00"</code>.
            </>
          ),
          starter: `def receipt_line(item, price):\n    return f"{item} {price}"\n`,
          tests: [
            { expr: 'receipt_line("Tea", 20)', expect: '"Tea          20.00"' },
            {
              expr: 'receipt_line("Samosa", 15.5)',
              expect: '"Samosa       15.50"',
            },
          ],
          hint: (
            <>
              <code>{'f"{item:<10}{price:>8.2f}"'}</code>
            </>
          ),
        },
      ]}
    />
  );
}
