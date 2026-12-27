import { PictureLesson } from "../../components/picture/PictureLesson";
import {
  At,
  Bubble,
  Bus,
  C,
  Crate,
  Floor,
  Stage,
  T,
  Tag,
} from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./variables.snapshots.json";
import snippets from "./variables.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);

function Seats(b: number) {
  return (
    <Stage label="A name tag moves from the crate holding 40 to a new crate holding 37">
      <Bus x={190} y={272} filled={b >= 2 ? 3 : 0} />
      <Floor y={362} label="the bus" />
      <At o={b >= 3 ? 0.25 : 1}>
        <Crate x={130} y={90} value="40" kind="int" />
      </At>
      <At o={b >= 2 ? 1 : 0} x={b >= 2 ? 0 : -60}>
        <Crate x={390} y={90} value="37" kind="int" fill={C.sageSoft} />
        <T x={570} y={140} size={13} c={C.ink3} mono>
          40 − 3
        </T>
      </At>
      <At x={b >= 3 ? 260 : 0}>
        <Tag x={142} y={40} text="seats" />
      </At>
      <At o={b === 1 ? 1 : 0}>
        <Bubble x={190} y={230} text="40" />
      </At>
      <At o={b >= 4 ? 1 : 0}>
        <Bubble x={450} y={230} text="37" />
      </At>
    </Stage>
  );
}

const kinds: [string, string, string, string][] = [
  ["city", '"Pune"', "str · text", C.blueSoft],
  ["temp", "31.5", "float · decimal", C.ochreSoft],
  ["raining", "False", "bool · yes/no", C.sageSoft],
];

function Kinds(b: number) {
  return (
    <Stage label="Three crates of different kinds: text, a decimal and true-or-false">
      {kinds.map(([name, v, k, fill], i) => (
        <At key={name} o={b >= i ? 1 : 0} y={b >= i ? 0 : 20}>
          <Crate
            x={40 + i * 200}
            y={130}
            value={
              b >= 3 && i === 0 ? '"Shimla"' : b >= 3 && i === 1 ? "12.0" : v
            }
            kind={k}
            w={160}
            fill={fill}
            size={24}
          />
          <Tag x={58 + i * 200} y={80} text={name} />
        </At>
      ))}
      <At o={b >= 3 ? 1 : 0}>
        <T x={320} y={300} size={15} c={C.ink2}>
          Two names, two new values, in one line
        </T>
      </At>
      <At o={b >= 4 ? 1 : 0}>
        <Bubble x={320} y={350} text="Shimla 12.0 False" />
      </At>
    </Stage>
  );
}

function Cups(b: number) {
  const swapped = b >= 2;
  return (
    <Stage label="Two cups, tea and coffee; their name tags cross over in one move">
      <Crate x={110} y={150} value="tea" kind="str" w={150} />
      <Crate x={380} y={150} value="coffee" kind="str" w={150} />
      <At x={swapped ? 270 : 0} y={swapped ? -8 : 0}>
        <Tag x={130} y={96} text="left" c={C.red} />
      </At>
      <At x={swapped ? -270 : 0} y={swapped ? 8 : 0}>
        <Tag x={400} y={96} text="right" c={C.blue} />
      </At>
      <At o={b === 1 ? 1 : 0}>
        <T x={320} y={70} size={15} c={C.ink2}>
          Python reads both values first…
        </T>
      </At>
      <At o={b >= 2 ? 1 : 0}>
        <T x={320} y={70} size={15} c={C.ink2}>
          …then moves both tags at once
        </T>
      </At>
      <At o={b >= 3 ? 1 : 0}>
        <Bubble x={320} y={330} text="coffee tea" />
      </At>
    </Stage>
  );
}

function Shared(b: number) {
  const items = (n: number) => [1, 2, 3, 4].slice(0, n).join(", ");
  return (
    <Stage label="One shopping list with two name tags; a copy gets its own list">
      <Crate
        x={70}
        y={150}
        value={`[${items(b >= 2 ? 3 : 2)}]`}
        kind="list"
        w={230}
        size={22}
      />
      <Tag x={84} y={96} text="a" c={C.red} />
      <At o={b >= 1 ? 1 : 0} x={b >= 1 ? 0 : 20}>
        <Tag x={160} y={96} text="b" c={C.blue} />
      </At>
      <At o={b >= 3 ? 1 : 0} x={b >= 3 ? 0 : -40}>
        <Crate
          x={360}
          y={150}
          value={`[${items(b >= 4 ? 4 : 3)}]`}
          kind="list, a copy"
          w={230}
          size={22}
          fill={C.sageSoft}
        />
        <Tag x={374} y={96} text="c" c={C.sage} />
      </At>
      <At o={b === 2 ? 1 : 0}>
        <T x={185} y={300} size={15} c={C.ink2}>
          b.append(3) changes the one list: a sees it too
        </T>
      </At>
      <At o={b >= 5 ? 1 : 0}>
        <Bubble x={320} y={330} text="[1, 2, 3] [1, 2, 3] [1, 2, 3, 4]" />
      </At>
    </Stage>
  );
}

export default function Variables() {
  return (
    <PictureLesson
      track="python"
      lesson="variables"
      scenes={[
        {
          title: "A name is a tag",
          say: "A variable is a name tag tied to a value. Change the value, and the tag moves to the new one.",
          code: snippets.bind,
          beats: [
            {
              line: 1,
              note: "Make a crate holding 40 and tie the tag seats to it.",
            },
            { line: 2, note: "print looks at the tag and shows 40." },
            {
              line: 3,
              note: "Three people board: Python works out 40 − 3 = 37 first.",
            },
            {
              line: 3,
              note: "Then the tag moves to 37. The old 40 is no longer needed.",
            },
            { line: 4, note: "Now seats shows 37." },
          ],
          picture: Seats,
          inside: inside("bind"),
          insideLabel: "Inside Python",
        },
        {
          title: "Values come in kinds",
          say: "Text, decimals and yes-or-no are different kinds of value. Python knows which is which.",
          code: snippets.many,
          beats: [
            { line: 1, note: "Text in quotes is a str." },
            { line: 2, note: "A number with a point is a float." },
            { line: 3, note: "True or False is a bool." },
            { line: 4, note: "Two tags get new values in one line." },
            { line: 5, note: "print shows all three." },
          ],
          picture: Kinds,
          inside: inside("many"),
          insideLabel: "Inside Python",
        },
        {
          title: "Swap in one move",
          say: "To swap two drinks, Python reads both first, then moves both tags together.",
          code: snippets.swap,
          beats: [
            { line: 2, note: "left holds tea, right holds coffee." },
            { line: 3, note: "The right side is read first: coffee, tea." },
            {
              line: 3,
              note: "Both tags move at the same moment. No spare cup needed.",
            },
            { line: 4, note: "Now left is coffee and right is tea." },
          ],
          picture: Cups,
          inside: inside("swap"),
          insideLabel: "Inside Python",
        },
        {
          title: "Two tags, one list",
          say: "b = a puts a second tag on the same list. To get your own list, copy it.",
          code: snippets.shared,
          beats: [
            { line: 1, note: "One list, tagged a." },
            { line: 2, note: "b = a adds a second tag to the same list." },
            {
              line: 3,
              note: "Adding through b changes the list both tags share.",
            },
            { line: 4, note: "a[:] makes a real copy with its own tag, c." },
            { line: 5, note: "Changing c leaves a and b alone." },
            { line: 6, note: "a and b match; c has the extra item." },
          ],
          picture: Shared,
          inside: inside("shared"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        { where: "A food app’s cart", code: "items = 3\nitems = items + 1" },
        { where: "A game’s score", code: "score = 0\nscore = score + 10" },
        { where: "A weather widget", code: 'city = "Chennai"\ntemp = 33.5' },
      ]}
      lab={{
        prompt: "A bus ticket counter. Change the bookings and run it.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 1,
          q: "Three people board. What will seats hold?",
          options: ["40", "37", "43"],
          answer: 1,
        },
        1: {
          at: 0,
          q: "A number with a decimal point is a…",
          options: ["int", "float", "str"],
          answer: 1,
        },
        2: {
          at: 1,
          q: "After the swap, what does left hold?",
          options: ["tea", "coffee"],
          answer: 1,
        },
        3: {
          at: 1,
          q: "We add an item through b. Does a change too?",
          options: ["Yes, it’s the same list", "No, a is separate"],
          answer: 0,
        },
      }}
      remember={[
        "A variable is a name tag on a value.",
        "= reads the right side first, then moves the tag.",
        "b = a shares a list; a[:] copies it.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: "What does this print?",
          code: `x = 5\ny = x\nx = x + 1\nprint(x, y)`,
          options: ["6 6", "6 5", "5 5"],
          answer: 1,
          explain: "y stayed tied to 5 when x moved to 6.",
        },
        {
          kind: "lines",
          prompt: "Which line isn’t valid Python?",
          code: `first_place = "Asha"\nsecond_place = "Ravi"\n3rd_place = "Meera"\nprint(first_place)`,
          answer: 3,
          explain: "Names can’t start with a digit.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Swap the two shifts so it prints <code>early late</code>.
            </>
          ),
          starter: `morning = "late"\nevening = "early"\n# swap them here\nprint(morning, evening)\n`,
          tests: [{ stdout: "early late", label: "prints early late" }],
          hint: (
            <>
              <code>morning, evening = evening, morning</code>
            </>
          ),
        },
      ]}
    />
  );
}
