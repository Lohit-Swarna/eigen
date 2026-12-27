import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C, T } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./arguments-and-scope.snapshots.json";
import snippets from "./arguments-and-scope.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const slot = (
  x: number,
  label: string,
  value: string,
  fill: string = C.paper,
) => ({
  k: "crate" as const,
  x,
  y: 120,
  value,
  kind: label,
  w: 150,
  h: 60,
  size: 17,
  fill,
});

const cafe = framesPicture(
  beats(
    {
      i: slot(50, "item", "?"),
      q: slot(245, "qty", "1", C.paper3),
      s: slot(440, "size", "regular", C.paper3),
      n: {
        k: "text",
        x: 320,
        y: 90,
        text: "the order form: qty and size are pre-filled",
        size: 14,
      },
    },
    {
      i: { value: "coffee", fill: C.blueSoft },
      o: {
        k: "text",
        x: 320,
        y: 250,
        text: "1 x regular coffee",
        mono: true,
        size: 17,
      },
    },
    {
      i: { value: "tea" },
      q: { value: "2", fill: C.blueSoft },
      o: { text: "2 x regular tea" },
    },
    {
      i: { value: "juice" },
      q: { value: "1", fill: C.paper3 },
      s: { value: "large", fill: C.ochreSoft },
      o: { text: "1 x large juice" },
      by: {
        k: "text",
        x: 515,
        y: 210,
        text: 'size="large", by name',
        size: 12,
        c: C.red,
      },
    },
  ),
  "An order form with pre-filled boxes, changed only when you say so",
);

const basket = framesPicture(
  beats(
    {
      bag: { k: "rect", x: 180, y: 120, w: 280, h: 150 },
      l: {
        k: "text",
        x: 320,
        y: 110,
        text: "*prices: any number of items",
        mono: true,
        size: 14,
      },
    },
    {
      a: {
        k: "token",
        x: 240,
        y: 200,
        r: 26,
        label: "100",
        size: 12,
        fill: C.ochreSoft,
      },
      b: {
        k: "token",
        x: 320,
        y: 200,
        r: 26,
        label: "250",
        size: 12,
        fill: C.ochreSoft,
      },
      c: {
        k: "token",
        x: 400,
        y: 200,
        r: 26,
        label: "50",
        size: 12,
        fill: C.ochreSoft,
      },
    },
    { t: { k: "bubble", x: 320, y: 330, text: "400.0" } },
    {
      d: {
        k: "crate",
        x: 500,
        y: 140,
        value: "10%",
        kind: "discount=",
        w: 90,
        h: 50,
        size: 18,
        fill: C.redSoft,
      },
      t: { text: "360.0" },
    },
  ),
  "A basket that takes any number of prices, plus a named discount",
);

const room = framesPicture(
  beats(
    {
      c: {
        k: "crate",
        x: 60,
        y: 60,
        value: "0",
        kind: "count (outside)",
        w: 160,
        h: 70,
        size: 26,
        fill: C.ochreSoft,
      },
    },
    {
      c: { value: "1" },
      n: {
        k: "crate",
        x: 400,
        y: 200,
        value: '"seen"',
        kind: "local_note",
        w: 140,
        h: 56,
        size: 17,
        fill: C.blueSoft,
      },
    },
    {
      n: null,
      gone: {
        k: "text",
        x: 470,
        y: 240,
        text: "gone when visit ends",
        size: 13,
        c: C.red,
      },
    },
    {
      c: { value: "2" },
      gone: null,
      n: {
        k: "crate",
        x: 400,
        y: 200,
        value: '"seen"',
        kind: "local_note",
        w: 140,
        h: 56,
        size: 17,
        fill: C.blueSoft,
      },
    },
    { n: null, out: { k: "bubble", x: 140, y: 180, text: "2" } },
  ),
  "A visit function changes the outside counter, while its own note disappears each time",
  <>
    <rect
      x={340}
      y={150}
      width={260}
      height={180}
      fill="none"
      stroke={C.ink}
      strokeDasharray="6 5"
    />
    <T x={470} y={140} size={13} c={C.ink3} mono>
      inside visit()
    </T>
  </>,
);

const queue = framesPicture(
  beats(
    {
      a: {
        k: "crate",
        x: 60,
        y: 140,
        value: "Asha 240",
        w: 150,
        h: 56,
        size: 16,
      },
      r: {
        k: "crate",
        x: 245,
        y: 140,
        value: "Ravi 410",
        w: 150,
        h: 56,
        size: 16,
      },
      m: {
        k: "crate",
        x: 430,
        y: 140,
        value: "Meera 180",
        w: 150,
        h: 56,
        size: 16,
      },
    },
    {
      key: {
        k: "text",
        x: 320,
        y: 90,
        text: "lambda o: o[1]  → sort by the amount",
        mono: true,
        size: 15,
        c: C.blue,
      },
    },
    { r: { x: 60, fill: C.ochreSoft }, a: { x: 245 }, m: { x: 430 } },
    { top: { k: "bubble", x: 135, y: 280, text: "('Ravi', 410)" } },
  ),
  "Orders re-sorted by amount using a one-line lambda",
);

export default function ArgumentsAndScope() {
  return (
    <PictureLesson
      track="python"
      lesson="arguments-and-scope"
      scenes={[
        {
          title: "Pre-filled boxes",
          say: "Defaults fill in what you leave out; name an argument to skip ahead.",
          code: snippets.defaults,
          beats: [
            { line: 1, note: "qty and size come pre-filled." },
            { line: 4, note: "Just the item: defaults fill the rest." },
            { line: 5, note: "Give qty, keep the size." },
            { line: 6, note: "Name size to change only that." },
          ],
          picture: cafe,
          inside: inside("defaults"),
          insideLabel: "Inside Python",
        },
        {
          title: "As many as you like",
          say: "*prices collects any number of values into a tuple.",
          code: snippets.star,
          beats: [
            { line: 1, note: "A basket for any number of prices." },
            { line: 4, note: "Three prices go in." },
            { line: 2, note: "Added up: 400.0." },
            { line: 5, note: "A named discount takes 10% off." },
          ],
          picture: basket,
          inside: inside("star"),
          insideLabel: "Inside Python",
        },
        {
          title: "Inside and outside",
          say: "Names made inside a function vanish when it ends. global reaches outside.",
          code: snippets.scope,
          beats: [
            { line: 1, note: "A counter outside." },
            { line: 5, note: "visit adds 1 to it, and makes a note inside." },
            { line: 9, note: "The note is gone after the visit." },
            { line: 10, note: "Visit again: 2." },
            { line: 11, note: "Only the outside counter remains." },
          ],
          picture: room,
          inside: inside("scope"),
          insideLabel: "Inside Python",
        },
        {
          title: "A one-line function",
          say: "lambda makes a tiny function in place, often to tell sorted what to compare.",
          code: snippets.lambda,
          beats: [
            { line: 1, note: "Three orders." },
            { line: 2, note: "Compare by the second part, the amount." },
            { line: 2, note: "Biggest first." },
            { line: 3, note: "Ravi’s order is on top." },
          ],
          picture: queue,
          inside: inside("lambda"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        { where: "Sending a message", code: "send(to, text, urgent=False)" },
        { where: "print itself", code: 'print(*names, sep=", ")' },
        {
          where: "Sort songs by plays",
          code: "sorted(songs, key=lambda s: s.plays)",
        },
      ]}
      lab={{
        prompt: "A pizza order with defaults and extras. Change it and run.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 2,
          q: 'order("juice", size="large") gives…',
          options: ["1 x large juice", "2 x regular juice"],
          answer: 0,
        },
        1: {
          at: 2,
          q: "The same prices with discount=10?",
          options: ["360.0", "390.0"],
          answer: 0,
        },
        2: {
          at: 2,
          q: "Call visit() again. count becomes…",
          options: ["2", "1"],
          answer: 0,
        },
        3: {
          at: 1,
          q: "Sorted by amount, biggest first. Who’s on top?",
          options: ["Ravi", "Asha", "Meera"],
          answer: 0,
        },
      }}
      remember={[
        'size="regular" sets a default.',
        "*args collects extras; **kwargs collects named extras.",
        "Names inside a function stay inside.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: 'What does order("tea", size="large") return?',
          code: `def order(item, qty=1, size="regular"):\n    return f"{qty} x {size} {item}"`,
          options: ['"1 x large tea"', '"large x regular tea"', "An error"],
          answer: 0,
          explain: "qty keeps its default of 1; size is given by name.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>average(*nums)</code> that returns the average of any
              number of values, or 0 if none are given.
            </>
          ),
          starter: `def average(*nums):\n    return 0\n`,
          tests: [
            { expr: "average(2, 4, 9)", expect: "5.0" },
            { expr: "average(7)", expect: "7.0" },
            { expr: "average()", expect: "0" },
          ],
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>by_price(items)</code> that sorts a list of{" "}
              <code>(name, price)</code> pairs from cheapest to dearest, using a
              lambda as the key.
            </>
          ),
          starter: `def by_price(items):\n    return items\n`,
          tests: [
            {
              expr: 'by_price([("dosa", 60), ("tea", 20), ("thali", 150)])',
              expect: '[("tea", 20), ("dosa", 60), ("thali", 150)]',
            },
          ],
          hint: (
            <>
              <code>sorted(items, key=lambda p: p[1])</code>
            </>
          ),
        },
      ]}
    />
  );
}
