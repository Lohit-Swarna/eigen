import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./modules-and-packages.snapshots.json";
import snippets from "./modules-and-packages.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const drawer = (x: number, name: string, fill: string = C.paper) => ({
  k: "crate" as const,
  x,
  y: 60,
  value: name,
  kind: "module",
  w: 160,
  h: 70,
  size: 20,
  fill,
});

const toolbox = framesPicture(
  beats(
    {
      m: drawer(60, "math"),
      s: drawer(240, "statistics"),
      j: drawer(420, "json"),
    },
    {
      m: { fill: C.blueSoft },
      pi: {
        k: "crate",
        x: 60,
        y: 200,
        value: "math.pi",
        w: 160,
        h: 50,
        size: 16,
        fill: C.blueSoft,
      },
    },
    { a: { k: "bubble", x: 140, y: 320, text: "area 153.9" } },
    {
      s: { fill: C.ochreSoft },
      med: {
        k: "crate",
        x: 240,
        y: 200,
        value: "statistics.median",
        w: 180,
        h: 50,
        size: 14,
        fill: C.ochreSoft,
      },
    },
    { b: { k: "bubble", x: 330, y: 320, text: "median 80.0" } },
  ),
  "Drawers of ready-made tools: open the one you need",
);

const pick = framesPicture(
  beats(
    { r: drawer(60, "random"), d: drawer(400, "datetime") },
    {
      c: {
        k: "crate",
        x: 60,
        y: 200,
        value: "choice",
        kind: "just this tool",
        w: 160,
        h: 50,
        size: 18,
        fill: C.sageSoft,
      },
      dd: {
        k: "crate",
        x: 400,
        y: 200,
        value: "date",
        kind: "just this tool",
        w: 160,
        h: 50,
        size: 18,
        fill: C.sageSoft,
      },
    },
    { w: { k: "bubble", x: 140, y: 320, text: "Asha" } },
    { e: { k: "bubble", x: 480, y: 320, text: "15 Mar 2027" } },
  ),
  "Take just one tool out of a drawer with from … import",
);

const nick = framesPicture(
  beats(
    { j: drawer(60, "json") },
    { nn: { k: "tag", x: 140, y: 170, text: "as js" } },
    {
      o: {
        k: "crate",
        x: 300,
        y: 60,
        value: '{"item": "dosa", "qty": 2}',
        kind: "js.dumps → text",
        w: 300,
        h: 70,
        size: 14,
        fill: C.paper,
      },
    },
    {
      q: {
        k: "crate",
        x: 380,
        y: 220,
        value: "2",
        kind: "js.loads → back to a dict",
        w: 140,
        h: 60,
        size: 22,
        fill: C.sageSoft,
      },
    },
  ),
  "A module can be given a short nickname when imported",
);

export default function ModulesAndPackages() {
  return (
    <PictureLesson
      track="python"
      lesson="modules-and-packages"
      scenes={[
        {
          title: "A toolbox of drawers",
          say: "A module is a drawer of ready-made tools. import opens it.",
          code: snippets.import,
          beats: [
            { line: 1, note: "Open the math and statistics drawers." },
            { line: 5, note: "Use math.pi for a circle’s area." },
            { line: 7, note: "Rounded: 153.9." },
            { line: 6, note: "A list of marks." },
            { line: 7, note: "statistics.median: 80.0." },
          ],
          picture: toolbox,
          inside: inside("import"),
          insideLabel: "Inside Python",
        },
        {
          title: "Take one tool out",
          say: "from module import name brings just that tool in, without the module prefix.",
          code: snippets.from,
          beats: [
            { line: 1, note: "Two drawers." },
            { line: 2, note: "Take out choice and date only." },
            { line: 5, note: "Pick a winner at random." },
            { line: 7, note: "Format the exam date." },
          ],
          picture: pick,
          inside: inside("from"),
          insideLabel: "Inside Python",
        },
        {
          title: "A nickname",
          say: "import x as y gives a long name a short one.",
          code: snippets.alias,
          beats: [
            { line: 1, note: "json, nicknamed js." },
            { line: 1, note: "Same module, shorter name." },
            { line: 4, note: "Turn a dict into text." },
            { line: 5, note: "And back again." },
          ],
          picture: nick,
          inside: inside("alias"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        { where: "Data analysis", code: "import pandas as pd" },
        {
          where: "Random OTPs",
          code: "from random import randint\nrandint(1000, 9999)",
        },
        { where: "Your own helper file", code: "from billing import gst" },
      ]}
      lab={{
        prompt: "The standard library has a lot. Explore it.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 1,
          q: "π × 7² is about…",
          options: ["153.9", "44.0"],
          answer: 0,
        },
        1: {
          at: 1,
          q: "After from random import choice, how do you call it?",
          options: ["choice(...)", "random.choice(...)"],
          answer: 0,
        },
        2: {
          at: 1,
          q: "After import json as js, json.dumps is written…",
          options: ["js.dumps", "json.dumps"],
          answer: 0,
        },
      }}
      remember={[
        "import module, then module.tool.",
        "from module import tool brings one tool in.",
        "import long_name as short.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: (
            <>
              After <code>from math import sqrt</code>, which call works?
            </>
          ),
          options: [<code>math.sqrt(9)</code>, <code>sqrt(9)</code>, "Both"],
          answer: 1,
          explain:
            "from … import brings in only the name sqrt; the name math isn’t defined.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Using the <code>statistics</code> module, write{" "}
              <code>spread(values)</code> that returns a tuple of the mean and
              the median.
            </>
          ),
          starter: `import statistics\n\ndef spread(values):\n    return (0, 0)\n`,
          tests: [{ expr: "spread([3, 4, 8, 9, 100])", expect: "(24.8, 8)" }],
        },
        {
          kind: "choose",
          prompt: "Why give each project its own virtual environment?",
          options: [
            "It makes Python faster",
            "So one project’s packages and versions can’t break another’s",
            "pip refuses to work without one",
          ],
          answer: 1,
          explain: "Each environment keeps its own set of installed packages.",
        },
      ]}
    />
  );
}
