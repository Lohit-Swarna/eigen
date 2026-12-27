import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./iterators-and-generators.snapshots.json";
import snippets from "./iterators-and-generators.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);

const queue = framesPicture(
  beats(
    {
      a: {
        k: "token",
        x: 300,
        y: 180,
        r: 32,
        label: "Asha",
        size: 12,
        fill: C.paper,
      },
      r: {
        k: "token",
        x: 380,
        y: 180,
        r: 32,
        label: "Ravi",
        size: 12,
        fill: C.paper,
      },
      desk: {
        k: "crate",
        x: 60,
        y: 150,
        value: "next",
        kind: "counter",
        w: 120,
        h: 60,
        size: 20,
        fill: C.ochreSoft,
      },
    },
    { hand: { k: "tag", x: 300, y: 110, text: "it: up next" } },
    { a: { x: 120, y: 290, fill: C.sageSoft }, hand: { x: 380 } },
    {
      r: { x: 220, y: 290, fill: C.sageSoft },
      hand: { text: "queue empty", x: 460 },
    },
  ),
  "People leave a queue one at a time each time next() is called",
);

const tokenM = framesPicture(
  beats(
    {
      m: {
        k: "crate",
        x: 220,
        y: 70,
        value: "tokens(7)",
        kind: "paused, makes one at a time",
        w: 200,
        h: 80,
        size: 22,
        fill: C.blueSoft,
      },
    },
    {
      t1: {
        k: "crate",
        x: 120,
        y: 240,
        value: "A007",
        w: 110,
        h: 54,
        size: 20,
        fill: C.paper,
      },
    },
    {
      t2: {
        k: "crate",
        x: 265,
        y: 240,
        value: "A008",
        w: 110,
        h: 54,
        size: 20,
        fill: C.paper,
      },
    },
    {
      t3: {
        k: "crate",
        x: 410,
        y: 240,
        value: "A009",
        w: 110,
        h: 54,
        size: 20,
        fill: C.paper,
      },
    },
    {
      n: {
        k: "text",
        x: 320,
        y: 350,
        text: "it never runs out, and never makes more than asked",
        size: 14,
        c: C.blue,
      },
    },
  ),
  "A token machine at a bank prints the next number only when asked",
);

const ords = [120, 950, 300, 1200];
const sieve = framesPicture(
  beats(
    Object.fromEntries(
      ords.map((o, i) => [
        `o${i}`,
        {
          k: "crate" as const,
          x: 40 + i * 100,
          y: 60,
          value: `₹${o}`,
          w: 86,
          h: 50,
          size: 16,
        },
      ]),
    ),
    { o0: { fill: C.paper3 } },
    { o1: { x: 470, y: 250, fill: C.sageSoft } },
    { o2: { fill: C.paper3 } },
    {
      o3: { x: 560 - 4, y: 310, fill: C.sageSoft },
      out: {
        k: "text",
        x: 240,
        y: 300,
        text: "[950, 1200]",
        mono: true,
        size: 18,
        c: C.sage,
      },
    },
  ),
  "Orders checked one by one; only the big ones are handed out",
);

const pump = framesPicture(
  beats(
    {
      g: {
        k: "crate",
        x: 60,
        y: 140,
        value: "n * n",
        kind: "makes 1, 4, 9, 16, 25 as needed",
        w: 180,
        h: 80,
        size: 22,
        fill: C.ochreSoft,
      },
      s: {
        k: "crate",
        x: 420,
        y: 140,
        value: "0",
        kind: "sum",
        w: 140,
        h: 80,
        size: 26,
        fill: C.paper,
      },
    },
    { s: { value: "1" } },
    { s: { value: "5" } },
    { s: { value: "14" } },
    {
      s: { value: "55", fill: C.sageSoft },
      n: {
        k: "text",
        x: 320,
        y: 320,
        text: "no list was ever built: each number used, then dropped",
        size: 14,
      },
    },
  ),
  "Squares flow straight into a running sum without being stored",
);

export default function IteratorsAndGenerators() {
  return (
    <PictureLesson
      track="python"
      lesson="iterators-and-generators"
      scenes={[
        {
          title: "Next, please",
          say: "An iterator remembers its place and hands over one item per next().",
          code: snippets.iter,
          beats: [
            { line: 1, note: "A queue at a counter." },
            { line: 2, note: "iter() starts keeping your place." },
            { line: 3, note: "next: Asha." },
            { line: 4, note: "next: Ravi." },
          ],
          picture: queue,
          inside: inside("iter"),
          insideLabel: "Inside Python",
        },
        {
          title: "A token machine",
          say: "yield hands out one value and pauses until you ask again.",
          code: snippets.gen,
          beats: [
            { line: 7, note: "Make the machine. Nothing printed yet." },
            { line: 4, note: "next: A007, then pause." },
            { line: 4, note: "Wake, add 1: A008." },
            { line: 4, note: "A009." },
            { line: 3, note: "while True is fine: it only runs when asked." },
          ],
          picture: tokenM,
          inside: inside("gen"),
          insideLabel: "Inside Python",
        },
        {
          title: "Pass on the ones that fit",
          say: "A generator can check items one by one and yield only the matches.",
          code: snippets.lazy,
          beats: [
            { line: 6, note: "Four orders, limit ₹500." },
            { line: 3, note: "120: too small." },
            { line: 4, note: "950: yield it." },
            { line: 3, note: "300: too small." },
            { line: 7, note: "1200: yield it. Done." },
          ],
          picture: sieve,
          inside: inside("lazy"),
          insideLabel: "Inside Python",
        },
        {
          title: "Round brackets, no list",
          say: "A generator expression is a comprehension in ( ): values flow, nothing is stored.",
          code: snippets.expr,
          beats: [
            { line: 1, note: "Squares, made on demand." },
            { line: 2, note: "sum pulls 1." },
            { line: 2, note: "+4." },
            { line: 2, note: "+9." },
            { line: 3, note: "+16 +25 = 55." },
          ],
          picture: pump,
          inside: inside("expr"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "Reading a huge log file",
          code: 'for line in open("app.log"): ...',
        },
        { where: "Order numbers", code: "ids = count(1001)\nnext(ids)" },
        { where: "Adding up a big file", code: "sum(int(l) for l in f)" },
      ]}
      lab={{
        prompt: "A generator that reads a long log one line at a time.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 2,
          q: "next(it) once more gives…",
          options: ["Ravi", "Asha"],
          answer: 0,
        },
        1: {
          at: 2,
          q: "One more next(machine)?",
          options: ["A009", "A007"],
          answer: 0,
        },
        2: {
          at: 1,
          q: "950 is over 500. What happens to it?",
          options: ["It’s yielded", "It’s skipped"],
          answer: 0,
        },
        3: {
          at: 2,
          q: "The sum is 5; the next square is 9. Sum now?",
          options: ["14", "9"],
          answer: 0,
        },
      }}
      remember={[
        "next(it) takes the next item.",
        "yield hands out one value and pauses.",
        "( … for … ) makes values without storing them.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: "What does this print?",
          code: `def count():\n    yield 1\n    yield 2\n\ng = count()\nprint(list(g), list(g))`,
          options: ["[1, 2] [1, 2]", "[1, 2] []", "An error"],
          answer: 1,
          explain:
            "The first list() uses the generator up; the second gets nothing.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write a generator <code>evens(limit)</code> that yields the even
              numbers from 0 up to and including <code>limit</code>.
            </>
          ),
          starter: `def evens(limit):\n    pass\n`,
          tests: [
            { expr: "list(evens(8))", expect: "[0, 2, 4, 6, 8]" },
            { expr: "list(evens(1))", expect: "[0]" },
            {
              expr: "type(evens(4)).__name__",
              expect: '"generator"',
              label: "it is a generator",
            },
          ],
          hint: (
            <>
              <code>for n in range(0, limit + 1, 2): yield n</code>
            </>
          ),
        },
        {
          kind: "python",
          prompt: (
            <>
              Write a generator <code>chunks(items, size)</code> that yields
              lists of <code>size</code> items at a time (the last may be
              shorter).
            </>
          ),
          starter: `def chunks(items, size):\n    pass\n`,
          tests: [
            {
              expr: "list(chunks([1, 2, 3, 4, 5], 2))",
              expect: "[[1, 2], [3, 4], [5]]",
            },
          ],
          hint: (
            <>
              <code>
                for i in range(0, len(items), size): yield items[i:i + size]
              </code>
            </>
          ),
        },
      ]}
    />
  );
}
