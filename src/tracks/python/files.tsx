import type React from "react";
import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C, T } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./files.snapshots.json";
import snippets from "./files.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const page = (extra: React.ReactNode = null) => (
  <>
    <rect
      x={180}
      y={50}
      width={280}
      height={300}
      fill={C.paper}
      stroke={C.ink}
      strokeWidth={1.3}
    />
    <T x={320} y={40} size={13} c={C.ink3} mono>
      notes.txt
    </T>
    {extra}
  </>
);
const ln = (y: number, text: string) => ({
  k: "text" as const,
  x: 210,
  y,
  text,
  mono: true,
  size: 17,
  anchor: "start" as const,
});

const notebook = framesPicture(
  beats(
    { mode: { k: "tag", x: 24, y: 80, text: '"w" fresh page' } },
    { l1: ln(110, "Buy milk") },
    { l2: ln(150, "Pay rent") },
    { mode: { text: '"a" add on', c: C.blue } },
    { l3: ln(190, "Call home") },
    { saved: { k: "bubble", x: 320, y: 300, text: "saved" } },
  ),
  "A notebook page: w starts fresh, a adds to the end",
  page(),
);

const reading = framesPicture(
  beats(
    {
      l1: ln(110, "Buy milk"),
      l2: ln(150, "Pay rent"),
      l3: ln(190, "Call home"),
    },
    { l1: { x: 40, y: 300, size: 14 } },
    { l2: { x: 230, y: 300, size: 14 } },
    {
      l3: { x: 420, y: 300, size: 14 },
      br: {
        k: "text",
        x: 320,
        y: 360,
        text: "['Buy milk', 'Pay rent', 'Call home']",
        mono: true,
        size: 14,
        c: C.blue,
      },
    },
  ),
  "Lines lifted off the page one by one into a list",
  page(),
);

const cell = (x: number, y: number, v: string, fill: string = C.paper) => ({
  k: "crate" as const,
  x,
  y,
  value: v,
  w: 130,
  h: 44,
  size: 16,
  fill,
});
const sheet = framesPicture(
  beats(
    { h1: cell(160, 80, "item", C.paper3), h2: cell(300, 80, "qty", C.paper3) },
    {
      a1: cell(160, 134, "tea"),
      a2: cell(300, 134, "12"),
      b1: cell(160, 188, "coffee"),
      b2: cell(300, 188, "18"),
    },
    {
      file: {
        k: "text",
        x: 300,
        y: 270,
        text: "item,qty\\ntea,12\\ncoffee,18",
        mono: true,
        size: 14,
        c: C.ink3,
      },
    },
    {
      a2: { fill: C.sageSoft },
      b2: { fill: C.sageSoft },
      tot: { k: "bubble", x: 500, y: 160, text: "30" },
    },
  ),
  "A small sales sheet saved as a CSV file and added up",
);

const prefs = framesPicture(
  beats(
    {
      app: {
        k: "crate",
        x: 40,
        y: 120,
        value: "dark, 14",
        kind: "app settings",
        w: 160,
        h: 70,
        size: 18,
        fill: C.blueSoft,
      },
    },
    {
      arr: { k: "arrow", x1: 210, y1: 155, x2: 290, y2: 155 },
      f: {
        k: "crate",
        x: 300,
        y: 110,
        value: '{"theme": "dark", "font": 14}',
        kind: "settings.json",
        w: 300,
        h: 90,
        size: 13,
        fill: C.paper,
      },
    },
    {
      back: {
        k: "crate",
        x: 300,
        y: 260,
        value: "dark  True",
        kind: "loaded back, same",
        w: 300,
        h: 60,
        size: 17,
        fill: C.sageSoft,
      },
    },
  ),
  "App settings saved to a JSON file and loaded back exactly the same",
);

export default function Files() {
  return (
    <PictureLesson
      track="python"
      lesson="files"
      scenes={[
        {
          title: "Write on a page",
          say: 'open with "w" starts a fresh page; "a" adds to the end. with closes it for you.',
          code: snippets.write,
          beats: [
            { line: 1, note: '"w": a fresh, empty page.' },
            { line: 2, note: "Write a line." },
            { line: 3, note: "And another." },
            { line: 4, note: '"a": open again, keep what’s there.' },
            { line: 5, note: "Added to the end." },
            { line: 6, note: "Closed and saved." },
          ],
          picture: notebook,
          inside: inside("write"),
          insideLabel: "Inside Python",
        },
        {
          title: "Read it back",
          say: "Looping over a file gives one line at a time.",
          code: snippets.read,
          beats: [
            { line: 2, note: "Three lines on the page." },
            { line: 4, note: "Take a line, strip the line break." },
            { line: 4, note: "Next." },
            { line: 5, note: "A list of tasks." },
          ],
          picture: reading,
          inside: inside("read"),
          insideLabel: "Inside Python",
        },
        {
          title: "Spreadsheets as text",
          say: "A CSV is a table written as lines with commas. csv reads and writes it.",
          code: snippets.csv,
          beats: [
            { line: 5, note: "A header row." },
            { line: 6, note: "Two rows of data." },
            { line: 6, note: "On disk it’s just text with commas." },
            { line: 9, note: "Read each row back and add the qty: 30." },
          ],
          picture: sheet,
          inside: inside("csv"),
          insideLabel: "Inside Python",
        },
        {
          title: "Save settings",
          say: "json saves dictionaries and lists as text, and loads them back the same.",
          code: snippets.json,
          beats: [
            { line: 3, note: "An app’s settings." },
            { line: 5, note: "json.dump writes them to a file." },
            { line: 8, note: "json.load brings back an identical dict." },
          ],
          picture: prefs,
          inside: inside("json"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        { where: "A game’s high score", code: 'json.dump({"best": 4200}, f)' },
        {
          where: "A bank statement export",
          code: 'csv.DictReader(open("statement.csv"))',
        },
        {
          where: "A log file",
          code: 'open("app.log", "a").write(msg + "\\n")',
        },
      ]}
      lab={{
        prompt: "A tiny diary: add today’s line, then read everything back.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 3,
          q: 'Opened with "a", then write "Call home". Where does it go?',
          options: ["Added at the end", "The page is wiped first"],
          answer: 0,
        },
        1: {
          at: 0,
          q: "Looping over a file gives you…",
          options: ["One line at a time", "One word at a time"],
          answer: 0,
        },
        2: {
          at: 2,
          q: "Adding the qty column: tea 12, coffee 18?",
          options: ["30", "12"],
          answer: 0,
        },
        3: {
          at: 1,
          q: "Loaded back, is it equal to the original dict?",
          options: ["Yes", "No, it’s just text now"],
          answer: 0,
        },
      }}
      remember={[
        'with open(name, "w" / "a" / "r") as f:',
        "Loop over f for lines; strip the line breaks.",
        "csv for tables, json for dicts and lists.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt:
            'A file already holds three lines. You open it with "w" and write one line. How many lines does it have now?',
          options: ["4", "1", "3"],
          answer: 1,
          explain: '"w" empties the file first. Use "a" to add to the end.',
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>save_and_count(path, lines)</code> that writes each
              string in <code>lines</code> to the file on its own line, then
              reads the file back and returns how many lines it has.
            </>
          ),
          starter: `def save_and_count(path, lines):\n    return 0\n`,
          tests: [
            { expr: 'save_and_count("t.txt", ["a", "b", "c"])', expect: "3" },
            {
              expr: 'save_and_count("t.txt", ["only"])',
              expect: "1",
              label: "writing again replaces the old lines",
            },
          ],
          hint: (
            <>
              Write with <code>"w"</code> and <code>line + "\n"</code>; read
              back with <code>len(f.readlines())</code>.
            </>
          ),
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>roundtrip(data)</code> that saves a dictionary to{" "}
              <code>data.json</code> and returns what <code>json.load</code>{" "}
              gives back.
            </>
          ),
          starter: `import json\n\ndef roundtrip(data):\n    return None\n`,
          tests: [
            {
              expr: 'roundtrip({"theme": "dark", "font": 14})',
              expect: '{"theme": "dark", "font": 14}',
            },
          ],
        },
      ]}
    />
  );
}
