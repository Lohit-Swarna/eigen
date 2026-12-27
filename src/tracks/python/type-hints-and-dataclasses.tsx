import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./type-hints-and-dataclasses.snapshots.json";
import snippets from "./type-hints-and-dataclasses.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);

const labels = framesPicture(
  beats(
    {
      p: {
        k: "crate",
        x: 40,
        y: 120,
        value: "[240.0, 160.0]",
        kind: "list[float]",
        w: 200,
        h: 60,
        size: 16,
      },
      t: {
        k: "crate",
        x: 40,
        y: 230,
        value: "0.25",
        kind: "float",
        w: 200,
        h: 60,
        size: 18,
      },
    },
    {
      f: {
        k: "crate",
        x: 300,
        y: 160,
        value: "total",
        kind: "returns -> float",
        w: 140,
        h: 80,
        size: 20,
        fill: C.ochreSoft,
      },
    },
    {
      b: {
        k: "crate",
        x: 480,
        y: 170,
        value: "500.0",
        kind: "bill: float",
        w: 130,
        h: 60,
        size: 20,
        fill: C.sageSoft,
      },
    },
    {
      n: {
        k: "text",
        x: 320,
        y: 360,
        text: "labels for people and editors; Python doesn’t enforce them",
        size: 14,
        c: C.ink3,
      },
    },
  ),
  "Every value is labelled with what kind it should be",
);

const slip = framesPicture(
  beats(
    {
      form: {
        k: "crate",
        x: 180,
        y: 50,
        value: "Order",
        kind: "item: str · qty: int · price: float",
        w: 280,
        h: 70,
        size: 22,
        fill: C.paper3,
      },
    },
    {
      o: {
        k: "crate",
        x: 180,
        y: 180,
        value: "Order(item='dosa', qty=2, price=60.0)",
        kind: "printed for free",
        w: 280,
        h: 60,
        size: 12,
        fill: C.blueSoft,
      },
    },
    { a: { k: "bubble", x: 320, y: 320, text: "amount: 120.0" } },
  ),
  "An order slip template fills in a neat order with no setup code",
);

const pins = framesPicture(
  beats(
    {
      a: {
        k: "crate",
        x: 80,
        y: 120,
        value: "12.97, 77.59",
        kind: "a",
        w: 200,
        h: 70,
        size: 18,
      },
    },
    {
      b: {
        k: "crate",
        x: 360,
        y: 120,
        value: "12.97, 77.59",
        kind: "b",
        w: 200,
        h: 70,
        size: 18,
      },
    },
    {
      eq: {
        k: "text",
        x: 320,
        y: 160,
        text: "==",
        mono: true,
        size: 22,
        c: C.sage,
      },
      r: { k: "bubble", x: 320, y: 280, text: "True: same values, same point" },
    },
    { lock: { k: "tag", x: 320, y: 70, text: "frozen: can’t be changed" } },
  ),
  "Two map pins with the same coordinates count as equal",
);

export default function TypeHintsAndDataclasses() {
  return (
    <PictureLesson
      track="python"
      lesson="type-hints-and-dataclasses"
      scenes={[
        {
          title: "Label the boxes",
          say: "Type hints say what kind of value goes where. They’re notes, not rules.",
          code: snippets.hints,
          beats: [
            { line: 1, note: "Prices are a list of floats; tip is a float." },
            { line: 1, note: "It promises to return a float." },
            { line: 4, note: "bill is a float: 500.0." },
            {
              line: 5,
              note: "Editors use the labels to catch mistakes early.",
            },
          ],
          picture: labels,
          inside: inside("hints"),
          insideLabel: "Inside Python",
        },
        {
          title: "A ready-made form",
          say: "@dataclass writes __init__ and a neat print for you from the labelled fields.",
          code: snippets.dataclass,
          beats: [
            { line: 4, note: "List the fields with their types." },
            { line: 12, note: "Make an order. No __init__ written." },
            { line: 13, note: "Prints itself neatly, and methods still work." },
          ],
          picture: slip,
          inside: inside("dataclass"),
          insideLabel: "Inside Python",
        },
        {
          title: "Same values, same thing",
          say: "Dataclasses compare by value. frozen=True makes them unchangeable.",
          code: snippets.compare,
          beats: [
            { line: 8, note: "One pin." },
            { line: 9, note: "Another with the same numbers." },
            { line: 10, note: "Equal." },
            { line: 3, note: "Frozen, so a pin can’t move by accident." },
          ],
          picture: pins,
          inside: inside("compare"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "A contact card",
          code: "@dataclass\nclass Contact:\n    name: str\n    phone: str",
        },
        { where: "An API response", code: "def fetch(id: int) -> dict: ..." },
        { where: "Optional values", code: "note: str | None = None" },
      ]}
      lab={{
        prompt: "A typed order book. Add an order.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 1,
          q: "(240 + 160) × 1.25 is…",
          options: ["500.0", "400.0"],
          answer: 0,
        },
        1: {
          at: 1,
          q: "o.amount() for 2 dosa at 60?",
          options: ["120.0", "62.0"],
          answer: 0,
        },
        2: {
          at: 1,
          q: "Two points with the same numbers: a == b?",
          options: ["True", "False"],
          answer: 0,
        },
      }}
      remember={[
        "name: type labels a value; -> type labels a return.",
        "@dataclass builds __init__, print and == for you.",
        "frozen=True means it can’t change.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt:
            'A function is hinted def f(n: int) -> int. What happens if you call f("5") in plain Python?',
          options: [
            "Python refuses to run it",
            "It runs; hints aren’t enforced at run time",
            'Python converts "5" to 5',
          ],
          answer: 1,
          explain:
            "Hints are for people and tools such as mypy; the interpreter doesn’t check them.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write a dataclass <code>Item</code> with fields{" "}
              <code>name: str</code>, <code>price: float</code> and{" "}
              <code>qty: int = 1</code>, and a method <code>total()</code>{" "}
              returning price × qty.
            </>
          ),
          starter: `from dataclasses import dataclass\n\n`,
          tests: [
            { expr: 'Item("pen", 50.0, 3).total()', expect: "150.0" },
            {
              expr: 'Item("ink", 120.0).total()',
              expect: "120.0",
              label: "qty defaults to 1",
            },
            {
              expr: 'Item("pen", 50.0) == Item("pen", 50.0)',
              expect: "True",
              label: "equal by value",
            },
          ],
        },
      ]}
    />
  );
}
