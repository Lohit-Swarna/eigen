import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { Belt, C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./errors.snapshots.json";
import snippets from "./errors.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const ps = ["120", "45", "n/a", "80"];
const item = (i: number) => ({
  k: "crate" as const,
  x: 30 + i * 80,
  y: 140,
  value: `"${ps[i]}"`,
  w: 70,
  h: 50,
  size: 14,
});
const start = Object.fromEntries(ps.map((_, i) => [`p${i}`, item(i)]));

const crash = framesPicture(
  beats(
    {
      ...start,
      tot: {
        k: "crate",
        x: 470,
        y: 50,
        value: "0",
        kind: "total",
        w: 120,
        h: 60,
        size: 22,
        fill: C.ochreSoft,
      },
    },
    { p0: null, tot: { value: "120" } },
    { p1: null, tot: { value: "165" } },
    {
      p2: { fill: C.redSoft, y: 120 },
      boom: { k: "bubble", x: 230, y: 80, text: "ValueError!" },
    },
    {
      stop: {
        k: "text",
        x: 320,
        y: 320,
        text: "the whole program stops; 80 is never added",
        size: 15,
        c: C.red,
      },
    },
  ),
  "A belt of prices jams on n/a and the whole line stops",
  <Belt x={10} y={195} w={620} />,
);

const net = framesPicture(
  beats(
    {
      ...start,
      tot: {
        k: "crate",
        x: 470,
        y: 50,
        value: "0",
        kind: "total",
        w: 120,
        h: 60,
        size: 22,
        fill: C.ochreSoft,
      },
      bin: {
        k: "crate",
        x: 470,
        y: 270,
        value: "[]",
        kind: "bad",
        w: 120,
        h: 60,
        size: 18,
        fill: C.redSoft,
      },
    },
    { p0: null, tot: { value: "120" } },
    { p1: null, tot: { value: "165" } },
    {
      p2: { x: 495, y: 275, fill: C.redSoft },
      bin: { value: "" },
      catch: {
        k: "text",
        x: 320,
        y: 320,
        text: "except caught it: set aside, keep going",
        size: 14,
        c: C.sage,
      },
    },
    { p3: null, tot: { value: "245" } },
  ),
  "The same belt, but a bad price is set aside and the rest keep moving",
  <Belt x={10} y={195} w={460} />,
);

const doors = framesPicture(
  beats(
    {
      z: {
        k: "crate",
        x: 40,
        y: 80,
        value: "ZeroDivisionError",
        kind: "→ None",
        w: 260,
        h: 60,
        size: 15,
        fill: C.paper,
      },
      t: {
        k: "crate",
        x: 340,
        y: 80,
        value: "TypeError",
        kind: '→ "numbers only"',
        w: 260,
        h: 60,
        size: 15,
        fill: C.paper,
      },
    },
    {
      a: {
        k: "crate",
        x: 240,
        y: 230,
        value: "10 / 4 = 2.5",
        w: 160,
        h: 56,
        size: 16,
        fill: C.sageSoft,
      },
    },
    {
      a: null,
      b: {
        k: "crate",
        x: 100,
        y: 230,
        value: "1 / 0",
        w: 140,
        h: 56,
        size: 16,
        fill: C.redSoft,
      },
      z: { fill: C.redSoft },
    },
    {
      b: null,
      z: { fill: C.paper },
      c: {
        k: "crate",
        x: 400,
        y: 230,
        value: '"1" / 2',
        w: 140,
        h: 56,
        size: 16,
        fill: C.redSoft,
      },
      t: { fill: C.redSoft },
    },
  ),
  "Each kind of error goes to its own door",
);

const atm = framesPicture(
  beats(
    {
      bal: {
        k: "crate",
        x: 60,
        y: 110,
        value: "₹500",
        kind: "balance",
        w: 150,
        h: 70,
        size: 22,
      },
    },
    {
      ask: {
        k: "crate",
        x: 260,
        y: 110,
        value: "₹800",
        kind: "withdraw",
        w: 150,
        h: 70,
        size: 22,
        fill: C.ochreSoft,
      },
    },
    {
      ask: { fill: C.redSoft },
      no: { k: "bubble", x: 500, y: 100, text: "insufficient balance" },
    },
    {
      msg: {
        k: "text",
        x: 320,
        y: 300,
        text: "raise stops the function and reports why",
        size: 14,
        c: C.red,
      },
    },
  ),
  "A cash machine refuses a withdrawal bigger than the balance",
);

export default function Errors() {
  return (
    <PictureLesson
      track="python"
      lesson="errors"
      scenes={[
        {
          title: "One bad item stops the line",
          say: "When Python hits something it can’t do, it raises an error and stops.",
          code: snippets.crash,
          beats: [
            { line: 1, note: "Prices from a form. One says n/a." },
            { line: 4, note: "120 added." },
            { line: 4, note: "45 added." },
            { line: 4, note: 'int("n/a") is impossible: ValueError.' },
            { line: 5, note: "Nothing after it runs." },
          ],
          picture: crash,
          inside: inside("crash"),
          insideLabel: "Inside Python",
        },
        {
          title: "Catch it and carry on",
          say: "try runs the risky bit; except catches the error so the rest can continue.",
          code: snippets.try,
          beats: [
            { line: 1, note: "Same prices." },
            { line: 6, note: "Try: 120." },
            { line: 6, note: "Try: 45." },
            { line: 8, note: "n/a fails, so it goes in the bad pile." },
            { line: 9, note: "80 is added. Total 245." },
          ],
          picture: net,
          inside: inside("try"),
          insideLabel: "Inside Python",
        },
        {
          title: "A door for each problem",
          say: "Name the error type to handle each kind its own way.",
          code: snippets.kinds,
          beats: [
            { line: 4, note: "Two doors, one per error." },
            { line: 3, note: "10 / 4 works fine." },
            { line: 5, note: "Dividing by zero goes through the first door." },
            { line: 7, note: "Text divided by a number: the second." },
          ],
          picture: doors,
          inside: inside("kinds"),
          insideLabel: "Inside Python",
        },
        {
          title: "Refuse on purpose",
          say: "raise lets your own code stop with a clear reason.",
          code: snippets.raise,
          beats: [
            { line: 7, note: "₹500 in the account." },
            { line: 2, note: "Asked for ₹800." },
            { line: 3, note: "raise refuses, with a message." },
            { line: 10, note: "The caller catches it and reads the reason." },
          ],
          picture: atm,
          inside: inside("raise"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "A file that might be missing",
          code: 'try:\n    open("data.csv")\nexcept FileNotFoundError:\n    ...',
        },
        { where: "A shaky network call", code: "except TimeoutError: retry()" },
        {
          where: "Checking an age",
          code: 'if age < 0:\n    raise ValueError("age?")',
        },
      ]}
      lab={{
        prompt: "Ask until the answer is a number. Change the answers and run.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 2,
          q: 'Next is int("n/a"). What happens?',
          options: [
            "It becomes 0",
            "Python stops with an error",
            "It’s skipped",
          ],
          answer: 1,
        },
        1: {
          at: 2,
          q: 'Now int("n/a") is inside try. What happens?',
          options: ["The program stops", "It’s caught and set aside"],
          answer: 1,
        },
        2: {
          at: 1,
          q: "1 / 0 goes through which door?",
          options: ["ZeroDivisionError", "TypeError"],
          answer: 0,
        },
        3: {
          at: 1,
          q: "Withdraw ₹800 from ₹500?",
          options: ["The balance goes to −300", "raise refuses it"],
          answer: 1,
        },
      }}
      remember={[
        "An error stops the program unless caught.",
        "try: risky  except SomeError: plan B",
        'raise SomeError("why") refuses on purpose.',
      ]}
      practice={[
        {
          kind: "choose",
          prompt: (
            <>
              Which exception does <code>{'{"a": 1}["b"]'}</code> raise?
            </>
          ),
          options: [
            <code>IndexError</code>,
            <code>KeyError</code>,
            <code>ValueError</code>,
          ],
          answer: 1,
          explain: "Looking up a missing key in a dictionary raises KeyError.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>to_number(text)</code> that returns the text as a
              float, or <code>None</code> if it isn’t a number.
            </>
          ),
          starter: `def to_number(text):\n    return float(text)\n`,
          tests: [
            { expr: 'to_number("3.5")', expect: "3.5" },
            { expr: 'to_number("abc")', expect: "None" },
            { expr: 'to_number("")', expect: "None" },
          ],
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>set_age(age)</code> that returns the age, but raises{" "}
              <code>ValueError</code> if it is below 0 or above 150.
            </>
          ),
          starter: `def set_age(age):\n    return age\n`,
          tests: [
            { expr: "set_age(30)", expect: "30" },
            { raises: "set_age(-1)", error: "ValueError" },
            { raises: "set_age(151)", error: "ValueError" },
          ],
        },
      ]}
    />
  );
}
