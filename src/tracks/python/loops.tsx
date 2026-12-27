import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { Belt, C, Person, T, Till } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./loops.snapshots.json";
import snippets from "./loops.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const order = (n: number, x: number) => ({
  k: "token" as const,
  x,
  y: 236,
  r: 26,
  label: String(n),
  fill: C.ochreSoft,
  size: 14,
});

const cashier = framesPicture(
  beats(
    {
      a: order(240, 60),
      b: order(410, 130),
      c: order(380, 200),
      cap: { k: "text", x: 130, y: 300, text: "orders", mono: true, size: 13 },
    },
    {
      total: {
        k: "text",
        x: 517,
        y: 158,
        text: "0",
        size: 26,
        c: C.paper,
        mono: true,
      },
    },
    { a: { x: 330 }, amt: { k: "tag", x: 300, y: 180, text: "amount" } },
    { a: { x: 517, y: 236 }, total: { text: "240" } },
    { b: { x: 330 } },
    { b: { x: 517 }, a: null, total: { text: "650" } },
    { c: { x: 330 } },
    { c: { x: 517 }, b: null, total: { text: "1030" } },
    { c: null, amt: null, out: { k: "bubble", x: 517, y: 70, text: "1030" } },
  ),
  "Three orders ride a belt to the till one at a time; the total grows with each",
  <>
    <Belt x={30} y={264} w={560} />
    <Till x={442} y={114} label="total" />
  </>,
);

const tables = framesPicture(
  beats(
    {},
    {
      t1: {
        k: "crate",
        x: 60,
        y: 120,
        value: "1",
        kind: "table",
        w: 90,
        h: 70,
      },
      s1: { k: "bubble", x: 105, y: 80, text: "ready" },
    },
    {
      t2: {
        k: "crate",
        x: 190,
        y: 120,
        value: "2",
        kind: "table",
        w: 90,
        h: 70,
      },
      s1: null,
      s2: { k: "bubble", x: 235, y: 80, text: "ready" },
    },
    {
      t3: {
        k: "crate",
        x: 320,
        y: 120,
        value: "3",
        kind: "table",
        w: 90,
        h: 70,
      },
      s2: null,
      s3: { k: "bubble", x: 365, y: 80, text: "ready" },
    },
    {
      s3: null,
      note: {
        k: "text",
        x: 440,
        y: 160,
        text: "range(1, 4) stops before 4",
        anchor: "start",
        size: 14,
      },
    },
    {
      ruler: {
        k: "text",
        x: 320,
        y: 300,
        text: "0  1  2  3  4  5  6  7  8  9",
        mono: true,
        size: 18,
      },
      pick: {
        k: "text",
        x: 320,
        y: 340,
        text: "range(0, 10, 3) → [0, 3, 6, 9]",
        mono: true,
        size: 15,
        c: C.red,
      },
    },
  ),
  "Tables numbered 1 to 3 become ready one after another",
);

const sack = (stock: number) => ({
  k: "rect" as const,
  x: 90,
  y: 330 - stock * 22,
  w: 110,
  h: stock * 22,
  fill: C.ochreSoft,
  stroke: C.ink,
});
const rice = framesPicture(
  beats(
    {
      s: sack(10),
      sv: {
        k: "text",
        x: 145,
        y: 92,
        text: "stock 10",
        mono: true,
        size: 15,
        c: C.ink,
      },
    },
    {
      day: {
        k: "text",
        x: 400,
        y: 120,
        text: "day 0",
        mono: true,
        size: 22,
        c: C.ink,
      },
    },
    {
      ask: {
        k: "text",
        x: 400,
        y: 190,
        text: "stock > 0 ? yes",
        mono: true,
        size: 16,
        c: C.sage,
      },
    },
    { s: sack(6), sv: { text: "stock 6" }, day: { text: "day 1" } },
    { s: sack(2), sv: { text: "stock 2" }, day: { text: "day 2" } },
    { s: { h: 0, y: 330 }, sv: { text: "stock -2" }, day: { text: "day 3" } },
    { ask: { text: "stock > 0 ? no, stop", c: C.red } },
    { out: { k: "bubble", x: 400, y: 280, text: "empty after 3 days" } },
  ),
  "A rice sack empties four kilos a day; the loop stops when it is empty",
  <>
    <line x1={70} y1={330} x2={220} y2={330} stroke={C.ink} strokeWidth={1.4} />
    <T x={145} y={354} size={12} c={C.ink3} mono>
      the kitchen’s rice
    </T>
  </>,
);

const r = (v: number, i: number) => ({
  k: "token" as const,
  x: 50 + i * 58,
  y: 150,
  r: 22,
  label: String(v),
  fill: v === 99 ? C.redSoft : v < 0 ? C.blueSoft : C.paper,
  size: 13,
});
const sensor = framesPicture(
  beats(
    {
      box: { k: "rect", x: 430, y: 230, w: 180, h: 90, fill: C.sageSoft },
      bl: { k: "text", x: 520, y: 345, text: "kept", mono: true, size: 13 },
      r0: r(31, 0),
      r1: r(32, 1),
      r2: r(99, 2),
      r3: r(30, 3),
      r4: r(-5, 4),
      r5: r(29, 5),
    },
    { r0: { x: 460, y: 275 } },
    { r1: { x: 505, y: 275 } },
    {
      r2: { y: 70 },
      why: {
        k: "text",
        x: 166,
        y: 38,
        text: "99 is a glitch: continue skips it",
        size: 14,
        c: C.red,
      },
    },
    { r3: { x: 550, y: 275 }, why: null },
    {
      r4: { y: 250 },
      stop: {
        k: "text",
        x: 282,
        y: 300,
        text: "below zero: break stops the loop",
        size: 14,
        c: C.blue,
      },
    },
    { out: { k: "bubble", x: 520, y: 200, text: "[31, 32, 30]" } },
  ),
  "Sensor readings: a glitch is skipped, a broken reading stops everything",
  <line x1={20} y1={180} x2={400} y2={180} stroke={C.rule} strokeWidth={1} />,
);

const q = ["Asha", "Ravi", "Meera"];
const queue = framesPicture(
  beats(
    Object.fromEntries(
      q.map((n, i) => [
        n,
        {
          k: "art" as const,
          x: 140 + i * 160,
          y: 230,
          node: <Person x={0} y={0} label={n} />,
        },
      ]),
    ),
    {
      t1: {
        k: "crate",
        x: 112,
        y: 100,
        value: "1",
        w: 56,
        h: 52,
        size: 24,
        fill: C.redSoft,
      },
    },
    {
      t2: {
        k: "crate",
        x: 272,
        y: 100,
        value: "2",
        w: 56,
        h: 52,
        size: 24,
        fill: C.redSoft,
      },
    },
    {
      t3: {
        k: "crate",
        x: 432,
        y: 100,
        value: "3",
        w: 56,
        h: 52,
        size: 24,
        fill: C.redSoft,
      },
    },
  ),
  "Three people in a queue each get a numbered ticket",
);

export default function Loops() {
  return (
    <PictureLesson
      track="python"
      lesson="loops"
      scenes={[
        {
          title: "Once for each order",
          say: "A for loop handles items one at a time, like a cashier ringing up each order.",
          code: snippets.for,
          beats: [
            { line: 1, note: "Three orders wait on the belt." },
            { line: 2, note: "The till starts at 0." },
            {
              line: 3,
              note: "The first order arrives; the tag amount points at it.",
            },
            { line: 4, note: "Add it: total is 240." },
            { line: 3, note: "Next order." },
            { line: 4, note: "Total 650." },
            { line: 3, note: "Last order." },
            { line: 4, note: "Total 1030." },
            {
              line: 5,
              note: "No orders left, so the loop ends and prints the total.",
            },
          ],
          picture: cashier,
          inside: inside("for"),
          insideLabel: "Inside Python",
        },
        {
          title: "Counting with range",
          say: "range gives you numbers to loop over: start, stop before the end, and an optional step.",
          code: snippets.range,
          beats: [
            { line: 1, note: "range(1, 4) gives 1, 2, 3." },
            { line: 2, note: "Table 1 is ready." },
            { line: 2, note: "Table 2." },
            { line: 2, note: "Table 3." },
            { line: 1, note: "It stops before 4." },
            { line: 3, note: "A step of 3 picks every third number." },
          ],
          picture: tables,
          inside: inside("range"),
          insideLabel: "Inside Python",
        },
        {
          title: "Repeat while it’s true",
          say: "A while loop keeps going as long as a question is answered yes.",
          code: snippets.while,
          beats: [
            { line: 1, note: "10 kilos of rice." },
            { line: 2, note: "Day 0." },
            { line: 3, note: "Is there rice left? Yes, so cook." },
            { line: 4, note: "Use 4 kilos, one more day." },
            { line: 4, note: "Again: 2 kilos left." },
            { line: 5, note: "Again: the sack is empty." },
            { line: 3, note: "Is there rice left? No, so the loop stops." },
            { line: 6, note: "It ran for 3 days." },
          ],
          picture: rice,
          inside: inside("while"),
          insideLabel: "Inside Python",
        },
        {
          title: "Skip one, or stop",
          say: "continue skips to the next item; break leaves the loop for good.",
          code: snippets.break,
          beats: [
            { line: 1, note: "A day of sensor readings." },
            { line: 8, note: "31 is fine: keep it." },
            { line: 8, note: "32: keep." },
            {
              line: 5,
              note: "99 is a glitch: continue jumps to the next reading.",
            },
            { line: 8, note: "30: keep." },
            {
              line: 7,
              note: "−5 means the sensor broke: break ends the loop. 29 is never seen.",
            },
            { line: 9, note: "Three readings kept." },
          ],
          picture: sensor,
          inside: inside("break"),
          insideLabel: "Inside Python",
        },
        {
          title: "Number as you go",
          say: "enumerate hands you each item with its position, like tickets in a queue.",
          code: snippets.enumerate,
          beats: [
            { line: 1, note: "Three people in the queue." },
            { line: 3, note: "Asha gets ticket 1." },
            { line: 3, note: "Ravi gets ticket 2." },
            { line: 3, note: "Meera gets ticket 3." },
          ],
          picture: queue,
          inside: inside("enumerate"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "Sending a message to every friend",
          code: 'for friend in friends:\n    send(friend, "Happy Diwali!")',
        },
        {
          where: "Retrying until the Wi-Fi connects",
          code: "while not connected():\n    try_again()",
        },
        {
          where: "A countdown timer",
          code: "for s in range(10, 0, -1):\n    print(s)",
        },
      ]}
      lab={{
        prompt: "A multiplication table. Change the number and run it.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 4,
          q: "The second order is ₹410. What’s the total now?",
          options: ["₹410", "₹650", "₹240"],
          answer: 1,
        },
        1: {
          at: 3,
          q: "Does range(1, 4) also give 4?",
          options: ["Yes", "No, it stops before 4"],
          answer: 1,
        },
        2: {
          at: 5,
          q: "The sack is empty. Does the loop run again?",
          options: ["Yes", "No"],
          answer: 1,
        },
        3: {
          at: 2,
          q: "Next reading is 99, a glitch. continue does what?",
          options: ["Stops the loop", "Skips just this reading", "Keeps 99"],
          answer: 1,
        },
        4: {
          at: 1,
          q: "Ravi is next. What’s his ticket?",
          options: ["1", "2", "0"],
          answer: 1,
        },
      }}
      remember={[
        "for goes through items one at a time.",
        "while repeats as long as something is true.",
        "continue skips one; break stops the loop.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: (
            <>
              What does <code>list(range(2, 11, 4))</code> give?
            </>
          ),
          options: [
            <code>[2, 6, 10]</code>,
            <code>[2, 6]</code>,
            <code>[4, 8]</code>,
          ],
          answer: 0,
          explain:
            "Start at 2, step 4: 2, 6, 10. 11 isn’t reached, but 10 is below it.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>total_over(amounts, limit)</code> that adds up only
              the amounts greater than <code>limit</code>.
            </>
          ),
          starter: `def total_over(amounts, limit):\n    total = 0\n    return total\n`,
          tests: [
            { expr: "total_over([240, 90, 410, 50], 100)", expect: "650" },
            { expr: "total_over([], 10)", expect: "0" },
          ],
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>days_to_double(amount, rate)</code>: each day the
              amount grows by <code>rate</code> percent. Return how many days
              until it is at least double.
            </>
          ),
          starter: `def days_to_double(amount, rate):\n    days = 0\n    return days\n`,
          tests: [
            { expr: "days_to_double(100, 10)", expect: "8" },
            { expr: "days_to_double(500, 50)", expect: "2" },
          ],
          hint: (
            <>
              Use <code>while</code> on a copy of the amount:{" "}
              <code>
                while now &lt; 2 * amount: now = now * (1 + rate / 100); days +=
                1
              </code>
            </>
          ),
        },
        {
          kind: "lines",
          prompt:
            "This loop never ends. Which line should change something but doesn’t?",
          code: `count = 5\nwhile count > 0:\n    print(count)\n    count + 1\nprint("lift off")`,
          answer: 4,
          explain:
            "count + 1 computes a value and throws it away, and goes the wrong way. It should be count = count - 1.",
        },
      ]}
    />
  );
}
