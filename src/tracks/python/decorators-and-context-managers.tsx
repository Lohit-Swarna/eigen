import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./decorators-and-context-managers.snapshots.json";
import snippets from "./decorators-and-context-managers.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);

const hand = framesPicture(
  beats(
    {
      f: {
        k: "crate",
        x: 60,
        y: 120,
        value: "shout",
        kind: "a function",
        w: 140,
        h: 70,
        size: 22,
        fill: C.ochreSoft,
      },
      ap: {
        k: "crate",
        x: 340,
        y: 100,
        value: "apply",
        kind: "takes a function",
        w: 220,
        h: 110,
        size: 22,
        fill: C.paper,
      },
    },
    { f: { x: 380, y: 130, w: 140 } },
    {
      v: {
        k: "crate",
        x: 60,
        y: 260,
        value: '"sale"',
        w: 120,
        h: 54,
        size: 18,
      },
    },
    { v: { x: 400, y: 260, value: '"SALE!"', fill: C.sageSoft, w: 120 } },
  ),
  "A function is passed into another function like any other value",
);

const gift = framesPicture(
  beats(
    {
      f: {
        k: "crate",
        x: 240,
        y: 150,
        value: "add_gst",
        kind: "the original",
        w: 160,
        h: 70,
        size: 20,
        fill: C.ochreSoft,
      },
    },
    {
      w: { k: "rect", x: 180, y: 90, w: 280, h: 190, dash: "7 5" },
      wl: {
        k: "text",
        x: 320,
        y: 80,
        text: "@logged wraps it",
        mono: true,
        size: 15,
        c: C.blue,
      },
    },
    { i: { k: "crate", x: 40, y: 160, value: "500", w: 90, h: 50, size: 18 } },
    {
      i: null,
      o: {
        k: "crate",
        x: 510,
        y: 160,
        value: "590.0",
        w: 100,
        h: 50,
        size: 18,
        fill: C.sageSoft,
      },
      log: {
        k: "text",
        x: 320,
        y: 330,
        text: "add_gst(500,) -> 590.0",
        mono: true,
        size: 16,
        c: C.blue,
      },
    },
  ),
  "A wrapper goes around a function and adds logging without changing it",
);

const door = framesPicture(
  beats(
    {
      f: {
        k: "crate",
        x: 220,
        y: 120,
        value: "order.txt",
        kind: "open",
        w: 200,
        h: 80,
        size: 20,
        fill: C.sageSoft,
      },
    },
    {
      w: {
        k: "text",
        x: 320,
        y: 240,
        text: 'write "2 dosa"',
        mono: true,
        size: 16,
      },
    },
    {
      f: { fill: C.paper3, kind: "closed for you" },
      c: { k: "bubble", x: 320, y: 320, text: "True" },
    },
  ),
  "with opens a file and closes it automatically when the block ends",
);

const sec = framesPicture(
  beats(
    {
      t: { k: "text", x: 320, y: 90, text: "== Bill ==", mono: true, size: 20 },
    },
    {
      b: {
        k: "text",
        x: 320,
        y: 170,
        text: "dosa 60",
        mono: true,
        size: 20,
        c: C.blue,
      },
    },
    {
      e: { k: "text", x: 320, y: 250, text: "== end ==", mono: true, size: 20 },
    },
    {
      n: {
        k: "text",
        x: 320,
        y: 330,
        text: "before yield → your block → after yield",
        size: 14,
        c: C.ink3,
      },
    },
  ),
  "A homemade with-block prints a header before and a footer after",
);

export default function DecoratorsAndContextManagers() {
  return (
    <PictureLesson
      track="python"
      lesson="decorators-and-context-managers"
      scenes={[
        {
          title: "Hand over a function",
          say: "Functions are values: you can pass one to another function.",
          code: snippets.funcs,
          beats: [
            { line: 4, note: "apply takes any function f." },
            { line: 7, note: "Hand it shout." },
            { line: 7, note: "And a word." },
            { line: 8, note: "apply calls shout on it." },
          ],
          picture: hand,
          inside: inside("funcs"),
          insideLabel: "Inside Python",
        },
        {
          title: "Gift-wrap a function",
          say: "A decorator wraps a function to add something before or after it runs.",
          code: snippets.decorator,
          beats: [
            { line: 9, note: "A plain GST function." },
            { line: 8, note: "@logged wraps it." },
            { line: 12, note: "Call it with 500." },
            { line: 4, note: "The wrapper runs it and logs the result." },
          ],
          picture: gift,
          inside: inside("decorator"),
          insideLabel: "Inside Python",
        },
        {
          title: "A door that shuts itself",
          say: "with sets something up and always cleans up after.",
          code: snippets.context,
          beats: [
            { line: 1, note: "Open the file." },
            { line: 2, note: "Write." },
            { line: 3, note: "The block ended, so it’s closed." },
          ],
          picture: door,
          inside: inside("context"),
          insideLabel: "Inside Python",
        },
        {
          title: "Make your own",
          say: "With @contextmanager, code before yield runs first and code after runs last.",
          code: snippets.own,
          beats: [
            { line: 5, note: "Before yield: the header." },
            { line: 10, note: "Your block runs." },
            { line: 7, note: "After yield: the footer." },
            { line: 9, note: "Setup, your code, cleanup." },
          ],
          picture: sec,
          inside: inside("own"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        { where: "Timing slow code", code: "@timed\ndef load(): ..." },
        { where: "Web routes", code: '@app.get("/menu")\ndef menu(): ...' },
        {
          where: "A database transaction",
          code: "with db.transaction():\n    ...",
        },
      ]}
      lab={{
        prompt: "Count how many times a function is called.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 2,
          q: 'apply(shout, "sale") returns…',
          options: ['"SALE!"', '"sale"'],
          answer: 0,
        },
        1: {
          at: 2,
          q: "add_gst(500) is wrapped by @logged. What extra happens?",
          options: ["A log line prints", "Nothing"],
          answer: 0,
        },
        2: {
          at: 1,
          q: "After the with block ends, is the file closed?",
          options: ["Yes", "No"],
          answer: 0,
        },
        3: {
          at: 0,
          q: "What prints second?",
          options: ["dosa 60", "== end =="],
          answer: 0,
        },
      }}
      remember={[
        "Functions can be passed around like values.",
        "@decorator wraps a function with extra steps.",
        "with sets up, then always cleans up.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: (
            <>
              What is <code>@timer</code> above <code>def report():</code> the
              same as?
            </>
          ),
          options: [
            <code>report = timer(report)</code>,
            <code>timer = report(timer)</code>,
            <>
              <code>report()</code> then <code>timer()</code>
            </>,
          ],
          answer: 0,
          explain:
            "The decorator receives the function and its result replaces the name.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write a decorator <code>twice</code> that makes the decorated
              function run two times and return a list of both results.
            </>
          ),
          starter: `def twice(func):\n    def wrapper(*args):\n        pass\n    return wrapper\n\n@twice\ndef roll(n):\n    return n * 2\n`,
          tests: [{ expr: "roll(5)", expect: "[10, 10]" }],
          hint: (
            <>
              <code>return [func(*args), func(*args)]</code>
            </>
          ),
        },
        {
          kind: "python",
          prompt: (
            <>
              Write a decorator <code>rupees</code> that turns a function’s
              numeric result into text like <code>"Rs 590.00"</code>.
            </>
          ),
          starter: `def rupees(func):\n    return func\n\n@rupees\ndef with_gst(price):\n    return price * 1.18\n`,
          tests: [{ expr: "with_gst(500)", expect: '"Rs 590.00"' }],
          hint: (
            <>
              Inside the wrapper:{" "}
              <code>{'return f"Rs {func(*args):.2f}"'}</code>
            </>
          ),
        },
      ]}
    />
  );
}
