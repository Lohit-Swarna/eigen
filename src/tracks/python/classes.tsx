import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./classes.snapshots.json";
import snippets from "./classes.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const card = (
  x: number,
  owner: string,
  bal: string,
  fill: string = C.paper,
) => ({
  k: "crate" as const,
  x,
  y: 170,
  value: `${owner} · ₹${bal}`,
  kind: "an Account",
  w: 200,
  h: 80,
  size: 18,
  fill,
});

const stamp = framesPicture(
  beats(
    {
      tpl: {
        k: "crate",
        x: 220,
        y: 40,
        value: "Account",
        kind: "the blueprint: owner, balance",
        w: 200,
        h: 70,
        size: 22,
        fill: C.paper3,
      },
    },
    { a: card(80, "Asha", "500", C.blueSoft) },
    { r: card(360, "Ravi", "0", C.ochreSoft) },
    {
      n: {
        k: "text",
        x: 320,
        y: 320,
        text: "one blueprint, many accounts, each with its own balance",
        size: 14,
      },
    },
  ),
  "A bank account blueprint stamps out separate accounts for Asha and Ravi",
);

const wallet = framesPicture(
  beats(
    { a: card(220, "Asha", "500", C.blueSoft) },
    {
      d: {
        k: "crate",
        x: 40,
        y: 60,
        value: "+200",
        kind: "deposit",
        w: 100,
        h: 50,
        size: 18,
        fill: C.sageSoft,
      },
    },
    { d: { x: 270, y: 180, w: 100 }, a: { value: "Asha · ₹700" } },
    {
      d: null,
      p: {
        k: "crate",
        x: 500,
        y: 60,
        value: "−900",
        kind: "pay",
        w: 100,
        h: 50,
        size: 18,
        fill: C.redSoft,
      },
    },
    {
      no: { k: "bubble", x: 550, y: 160, text: "False" },
      keep: {
        k: "text",
        x: 320,
        y: 320,
        text: "not enough: the balance stays 700",
        size: 14,
        c: C.red,
      },
    },
  ),
  "Deposits and payments act on one account’s own balance",
);

const shelf = framesPicture(
  beats(
    {
      g: {
        k: "crate",
        x: 220,
        y: 40,
        value: "gst = 0.18",
        kind: "shared by every Product",
        w: 200,
        h: 60,
        size: 18,
        fill: C.ochreSoft,
      },
    },
    {
      pen: {
        k: "crate",
        x: 60,
        y: 200,
        value: "Pen ₹50",
        kind: "its own name, price",
        w: 180,
        h: 70,
        size: 18,
        fill: C.paper,
      },
    },
    {
      arr: { k: "arrow", x1: 260, y1: 100, x2: 200, y2: 195 },
      f: { k: "bubble", x: 460, y: 240, text: "59.0" },
    },
  ),
  "Every product shares one GST rate but keeps its own name and price",
);

export default function Classes() {
  return (
    <PictureLesson
      track="python"
      lesson="classes"
      scenes={[
        {
          title: "A blueprint",
          say: "A class is a blueprint. Each object made from it keeps its own data on self.",
          code: snippets.class,
          beats: [
            { line: 1, note: "The blueprint for an account." },
            { line: 6, note: "Asha’s account: ₹500." },
            { line: 7, note: "Ravi’s: the default ₹0." },
            { line: 8, note: "Separate balances." },
          ],
          picture: stamp,
          inside: inside("class"),
          insideLabel: "Inside Python",
        },
        {
          title: "Things it can do",
          say: "Methods are functions that belong to the object and change its own data.",
          code: snippets.methods,
          beats: [
            { line: 15, note: "An account with ₹500." },
            { line: 16, note: "deposit(200)…" },
            { line: 7, note: "…adds to this account’s balance: ₹700." },
            { line: 17, note: "pay(900)…" },
            { line: 11, note: "…is too much: False, nothing taken." },
          ],
          picture: wallet,
          inside: inside("methods"),
          insideLabel: "Inside Python",
        },
        {
          title: "Shared and personal",
          say: "A value on the class is shared by all; a value on self belongs to one.",
          code: snippets.attrs,
          beats: [
            { line: 2, note: "One GST rate for every product." },
            { line: 11, note: "A pen with its own name and price." },
            { line: 12, note: "It uses the shared rate: ₹59." },
          ],
          picture: shelf,
          inside: inside("attrs"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "A player in a game",
          code: "class Player:\n    def jump(self): ...",
        },
        { where: "An order in a shop", code: "order.add(item); order.total()" },
        {
          where: "Python’s own lists",
          code: 'names.append("Asha")  # a method',
        },
      ]}
      lab={{
        prompt: "A library book you can borrow and return. Try it.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 1,
          q: 'Account("Ravi") with no balance gives…',
          options: ["₹0, the default", "An error"],
          answer: 0,
        },
        1: {
          at: 3,
          q: "pay(900) with ₹700 in the account?",
          options: ["False, nothing taken", "The balance goes to −200"],
          answer: 0,
        },
        2: {
          at: 1,
          q: "A ₹50 pen with the shared 18% GST?",
          options: ["59.0", "68.0"],
          answer: 0,
        },
      }}
      remember={[
        "class is a blueprint; Name(...) makes an object.",
        "__init__ sets each object’s own data on self.",
        "Methods are functions that act on self.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt:
            "Two Account objects are made. You deposit into one. What happens to the other’s balance?",
          options: ["It changes too", "It stays the same", "It becomes 0"],
          answer: 1,
          explain: "Each object has its own fields.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write a class <code>Counter</code> with a <code>count</code> field
              starting at 0, a method <code>click()</code> that adds 1, and{" "}
              <code>reset()</code> that sets it back to 0.
            </>
          ),
          starter: `class Counter:\n    def __init__(self):\n        pass\n`,
          tests: [
            {
              expr: "(lambda c: (c.click(), c.click(), c.count)[2])(Counter())",
              expect: "2",
              label: "two clicks count 2",
            },
            {
              expr: "(lambda c: (c.click(), c.reset(), c.count)[2])(Counter())",
              expect: "0",
              label: "reset sets it back to 0",
            },
          ],
        },
        {
          kind: "lines",
          prompt:
            "Calling acct.deposit(100) crashes. Which line has the mistake?",
          code: `class Account:\n    def __init__(self, balance):\n        self.balance = balance\n\n    def deposit(amount):\n        self.balance += amount`,
          answer: 5,
          explain:
            "Methods take self as their first parameter: def deposit(self, amount).",
        },
      ]}
    />
  );
}
