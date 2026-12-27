import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./final-project.snapshots.json";
import snippets from "./final-project.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const receipt = (
  i: number,
  day: string,
  cat: string,
  amt: number,
  fill: string = C.paper,
) => ({
  k: "crate" as const,
  x: 40 + i * 150,
  y: 70,
  value: `₹${amt}`,
  kind: `${day} · ${cat}`,
  w: 130,
  h: 70,
  size: 20,
  fill,
});

const wallet = framesPicture(
  beats(
    {
      form: {
        k: "crate",
        x: 180,
        y: 250,
        value: "Expense",
        kind: "day · category · amount",
        w: 280,
        h: 60,
        size: 20,
        fill: C.paper3,
      },
    },
    { a: receipt(0, "Mon", "food", 240, C.ochreSoft) },
    { b: receipt(1, "Mon", "travel", 60, C.blueSoft) },
    {
      c: receipt(2, "Tue", "food", 180, C.ochreSoft),
      n: { k: "bubble", x: 540, y: 170, text: "3 expenses" },
    },
  ),
  "A week of receipts, each turned into a neat Expense record",
);

const jars = framesPicture(
  beats(
    {
      a: receipt(0, "Mon", "food", 240),
      b: receipt(1, "Mon", "travel", 60),
      c: receipt(2, "Tue", "food", 180),
      d: {
        k: "crate",
        x: 490,
        y: 70,
        value: "₹450",
        kind: "Tue · books",
        w: 130,
        h: 70,
        size: 20,
        fill: C.paper,
      },
    },
    {
      a: { x: 60, y: 250, fill: C.ochreSoft },
      food: {
        k: "crate",
        x: 60,
        y: 250,
        value: "240",
        kind: "food",
        w: 130,
        h: 80,
        size: 22,
        fill: C.ochreSoft,
      },
    },
    {
      b: { x: 250, y: 250, fill: C.blueSoft },
      travel: {
        k: "crate",
        x: 250,
        y: 250,
        value: "60",
        kind: "travel",
        w: 130,
        h: 80,
        size: 22,
        fill: C.blueSoft,
      },
    },
    { c: null, food: { value: "420" } },
    {
      d: { x: 440, y: 250, fill: C.redSoft },
      books: {
        k: "crate",
        x: 440,
        y: 250,
        value: "450",
        kind: "books",
        w: 130,
        h: 80,
        size: 22,
        fill: C.redSoft,
      },
    },
    { top: { k: "tag", x: 505, y: 225, text: "biggest" } },
  ),
  "Receipts sorted into category jars, and the biggest jar found",
);

const disk = framesPicture(
  beats(
    { a: receipt(0, "Mon", "food", 240), b: receipt(1, "Tue", "books", 450) },
    {
      f: {
        k: "crate",
        x: 360,
        y: 60,
        value: "Mon,food,240 ⏎ Tue,books,450",
        kind: "expenses.csv",
        w: 260,
        h: 90,
        size: 12,
        fill: C.paper,
      },
    },
    {
      back: {
        k: "crate",
        x: 160,
        y: 240,
        value: "('Mon', 'food', 240.0) …",
        kind: "read back next week",
        w: 320,
        h: 60,
        size: 15,
        fill: C.sageSoft,
      },
    },
  ),
  "The week is saved to a file and read back later",
);

export default function FinalProject() {
  return (
    <PictureLesson
      track="python"
      lesson="final-project"
      scenes={[
        {
          title: "Receipts into records",
          say: "A dataclass turns each receipt into a tidy record.",
          code: snippets.model,
          beats: [
            {
              line: 4,
              note: "Every expense has a day, a category and an amount.",
            },
            { line: 9, note: "Monday’s lunch." },
            { line: 9, note: "Monday’s bus." },
            { line: 10, note: "Tuesday’s food. Three records." },
          ],
          picture: wallet,
          inside: inside("model"),
          insideLabel: "Inside Python",
        },
        {
          title: "Sort into jars",
          say: "A dictionary adds up each category; max finds the biggest.",
          code: snippets.summary,
          beats: [
            { line: 1, note: "Four receipts." },
            { line: 4, note: "Food: 240." },
            { line: 4, note: "Travel: 60." },
            { line: 4, note: "Food again: 420." },
            { line: 4, note: "Books: 450." },
            { line: 5, note: "Books is the biggest." },
          ],
          picture: jars,
          inside: inside("summary"),
          insideLabel: "Inside Python",
        },
        {
          title: "Keep it for next week",
          say: "Save to a CSV so the data survives after the program ends.",
          code: snippets.save,
          beats: [
            { line: 3, note: "The week’s receipts." },
            { line: 5, note: "Written to a file." },
            { line: 7, note: "Read back, amounts as numbers again." },
          ],
          picture: disk,
          inside: inside("save"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "A shared flat’s bills",
          code: 't.add("Sat", "groceries", 820)',
        },
        { where: "A monthly report", code: "print(t.by_category())" },
        { where: "Open the file in Excel", code: 't.save("december.csv")' },
      ]}
      lab={{
        prompt:
          "The whole expense tracker. Add your own week and a budget check.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 2,
          q: "How many expenses after three receipts?",
          options: ["3", "1"],
          answer: 0,
        },
        1: {
          at: 2,
          q: "Tuesday’s ₹180 joins the food jar. Food total?",
          options: ["420", "180"],
          answer: 0,
        },
        2: {
          at: 1,
          q: "Read back from the CSV, the amounts are…",
          options: [
            "Text, until float() turns them into numbers",
            "Numbers already",
          ],
          answer: 0,
        },
      }}
      remember={[
        "Model the data first (a dataclass).",
        "Summarise with a dict; save with csv.",
        "Every lesson so far fits in one small program.",
      ]}
      practice={[
        {
          kind: "python",
          prompt: (
            <>
              Write <code>by_category(expenses)</code>: given a list of{" "}
              <code>(day, category, amount)</code> tuples, return a dictionary
              of total amount per category.
            </>
          ),
          starter: `def by_category(expenses):\n    return {}\n`,
          tests: [
            {
              expr: 'by_category([("Mon", "food", 240), ("Mon", "travel", 60), ("Tue", "food", 180)])',
              expect: '{"food": 420, "travel": 60}',
            },
            { expr: "by_category([])", expect: "{}" },
          ],
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>status(expenses, budget)</code> that returns{" "}
              <code>"ok"</code> while total spending is under 80% of the budget,{" "}
              <code>"careful"</code> from 80% up to the budget, and{" "}
              <code>"over"</code> above it.
            </>
          ),
          starter: `def status(expenses, budget):\n    return "ok"\n`,
          tests: [
            { expr: 'status([("Mon", "food", 500)], 1000)', expect: '"ok"' },
            {
              expr: 'status([("Mon", "food", 800)], 1000)',
              expect: '"careful"',
            },
            {
              expr: 'status([("Mon", "food", 1000)], 1000)',
              expect: '"careful"',
              label: "exactly the budget is careful",
            },
            {
              expr: 'status([("Mon", "food", 700), ("Tue", "books", 450)], 1000)',
              expect: '"over"',
            },
          ],
        },
        {
          kind: "python",
          prompt: (
            <>
              Write a class <code>Tracker</code> with{" "}
              <code>add(day, category, amount)</code> that raises{" "}
              <code>ValueError</code> for amounts of 0 or less, and{" "}
              <code>total()</code> that returns the sum so far.
            </>
          ),
          starter: `class Tracker:\n    def __init__(self):\n        self.items = []\n`,
          tests: [
            {
              expr: '(lambda t: (t.add("Mon", "food", 240), t.add("Tue", "books", 450), t.total())[2])(Tracker())',
              expect: "690",
              label: "two expenses total 690",
            },
            { raises: 'Tracker().add("Mon", "food", -5)', error: "ValueError" },
            { raises: 'Tracker().add("Mon", "food", 0)', error: "ValueError" },
          ],
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>busiest_day(expenses)</code> that returns the day with
              the most spending.
            </>
          ),
          starter: `def busiest_day(expenses):\n    return None\n`,
          tests: [
            {
              expr: 'busiest_day([("Mon", "food", 240), ("Tue", "books", 450), ("Mon", "travel", 300)])',
              expect: '"Mon"',
            },
          ],
          hint: (
            <>
              Total per day with a dictionary, then{" "}
              <code>max(totals, key=totals.get)</code>.
            </>
          ),
        },
      ]}
    />
  );
}
