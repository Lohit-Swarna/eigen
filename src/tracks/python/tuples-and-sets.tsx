import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C, T } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./tuples-and-sets.snapshots.json";
import snippets from "./tuples-and-sets.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);

const pin = framesPicture(
  beats(
    {
      p: {
        k: "crate",
        x: 200,
        y: 80,
        value: "(12.97, 77.59)",
        kind: "a map pin: fixed pair",
        w: 240,
        h: 70,
        size: 20,
        fill: C.redSoft,
      },
    },
    {
      lat: {
        k: "crate",
        x: 120,
        y: 230,
        value: "12.97",
        kind: "lat",
        w: 140,
        h: 60,
        size: 20,
      },
      lon: {
        k: "crate",
        x: 380,
        y: 230,
        value: "77.59",
        kind: "lon",
        w: 140,
        h: 60,
        size: 20,
      },
    },
    {
      lock: {
        k: "text",
        x: 320,
        y: 360,
        text: "a tuple can’t be changed: perfect for coordinates",
        size: 14,
        c: C.red,
      },
    },
  ),
  "A map pin holds a fixed pair of numbers, unpacked into latitude and longitude",
);

const weather = framesPicture(
  beats(
    {
      t: {
        k: "crate",
        x: 40,
        y: 80,
        value: "[31, 28, 35, 30]",
        kind: "temperatures",
        w: 230,
        h: 60,
        size: 17,
      },
    },
    {
      f: {
        k: "crate",
        x: 330,
        y: 80,
        value: "min_max",
        kind: "function",
        w: 150,
        h: 60,
        size: 17,
        fill: C.ochreSoft,
      },
    },
    {
      r: {
        k: "crate",
        x: 330,
        y: 220,
        value: "(28, 35)",
        kind: "one tuple back",
        w: 150,
        h: 60,
        size: 18,
        fill: C.sageSoft,
      },
    },
    {
      lo: { k: "tag", x: 260, y: 320, text: "low" },
      hi: { k: "tag", x: 420, y: 320, text: "high", c: C.blue },
    },
  ),
  "A function hands back two answers at once in a tuple",
);

const guest = (n: string, x: number, y: number) => ({
  k: "token" as const,
  x,
  y,
  r: 30,
  label: n,
  size: 12,
  fill: C.paper,
});
const book = framesPicture(
  beats(
    { asha: guest("asha", 200, 200), ravi: guest("ravi", 280, 200) },
    { meera: guest("meera", 360, 200) },
    {
      dup: {
        k: "token",
        x: 560,
        y: 80,
        r: 30,
        label: "asha",
        size: 12,
        fill: C.redSoft,
      },
      no: { k: "text", x: 560, y: 140, text: "already in", size: 13, c: C.red },
    },
    {
      dup: null,
      no: null,
      out: { k: "bubble", x: 280, y: 320, text: "3 True" },
    },
  ),
  "A guest list where each name can appear only once",
  <>
    <circle
      cx={280}
      cy={200}
      r={130}
      fill={C.blueSoft}
      stroke={C.ink}
      strokeWidth={1.3}
    />
    <T x={280} y={60} size={13} c={C.ink3} mono>
      visitors (a set)
    </T>
  </>,
);

const club = framesPicture(
  beats(
    {
      asha: guest("asha", 170, 200),
      dev: guest("dev", 210, 260),
      ravi: guest("ravi", 320, 200),
      meera: guest("meera", 450, 200),
    },
    {
      ravi: { fill: C.redSoft },
      b: {
        k: "text",
        x: 320,
        y: 350,
        text: "maths & art: in both → {ravi}",
        mono: true,
        size: 15,
        c: C.red,
      },
    },
    {
      ravi: { fill: C.paper },
      asha: { fill: C.sageSoft },
      dev: { fill: C.sageSoft },
      meera: { fill: C.sageSoft },
      b: { text: "maths | art: in either → all four", c: C.sage },
    },
    {
      meera: { fill: C.paper },
      b: { text: "maths - art: maths only → asha, dev", c: C.blue },
      asha: { fill: C.blueSoft },
      dev: { fill: C.blueSoft },
    },
  ),
  "Two clubs drawn as overlapping circles: who is in both, either, or only one",
  <>
    <circle
      cx={230}
      cy={210}
      r={120}
      fill="none"
      stroke={C.ink}
      strokeWidth={1.3}
    />
    <circle
      cx={410}
      cy={210}
      r={120}
      fill="none"
      stroke={C.ink}
      strokeWidth={1.3}
    />
    <T x={170} y={80} size={14} c={C.ink3} mono>
      maths club
    </T>
    <T x={470} y={80} size={14} c={C.ink3} mono>
      art club
    </T>
  </>,
);

export default function TuplesAndSets() {
  return (
    <PictureLesson
      track="python"
      lesson="tuples-and-sets"
      scenes={[
        {
          title: "A fixed pair",
          say: "A tuple is a small group of values that never changes, like a map pin.",
          code: snippets.tuple,
          beats: [
            { line: 1, note: "A map pin: latitude and longitude." },
            { line: 2, note: "Unpack it into two names." },
            { line: 3, note: "Tuples can’t be changed, so the pin stays put." },
          ],
          picture: pin,
          inside: inside("tuple"),
          insideLabel: "Inside Python",
        },
        {
          title: "Two answers back",
          say: "A function can return several values at once as a tuple.",
          code: snippets.return,
          beats: [
            { line: 4, note: "A week’s temperatures." },
            { line: 2, note: "min_max works out both ends." },
            { line: 2, note: "It returns one tuple: (28, 35)." },
            { line: 4, note: "Unpacked into low and high." },
          ],
          picture: weather,
          inside: inside("return"),
          insideLabel: "Inside Python",
        },
        {
          title: "One of each",
          say: "A set keeps each value once, like a guest list.",
          code: snippets.set,
          beats: [
            { line: 1, note: "Two visitors so far." },
            { line: 2, note: "Meera joins." },
            { line: 3, note: "Asha again? Already on the list." },
            { line: 4, note: "Still 3, and checking who’s in is instant." },
          ],
          picture: book,
          inside: inside("set"),
          insideLabel: "Inside Python",
        },
        {
          title: "Compare two groups",
          say: "& is in both, | is in either, - is in one but not the other.",
          code: snippets.ops,
          beats: [
            { line: 2, note: "The maths club and the art club." },
            { line: 3, note: "In both: Ravi." },
            { line: 4, note: "In either: everyone." },
            { line: 5, note: "Maths only: Asha and Dev." },
          ],
          picture: club,
          inside: inside("ops"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "Unique visitors to a website",
          code: "unique = set(visitor_ids)",
        },
        { where: "Mutual friends", code: "mutual = my_friends & your_friends" },
        { where: "An RGB colour", code: "orange = (255, 140, 0)" },
      ]}
      lab={{
        prompt: "Who came on both days? Change the lists and run it.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 1,
          q: "Can you change point[0] later?",
          options: ["Yes", "No, a tuple is fixed"],
          answer: 1,
        },
        1: {
          at: 1,
          q: "What does min_max hand back?",
          options: ["One tuple: (28, 35)", "Two separate answers"],
          answer: 0,
        },
        2: {
          at: 1,
          q: "Asha is added again. How many visitors now?",
          options: ["3", "4"],
          answer: 0,
        },
        3: {
          at: 0,
          q: "maths & art gives the people in…",
          options: ["Both clubs", "Either club"],
          answer: 0,
        },
      }}
      remember={[
        "Tuples are fixed groups: (a, b).",
        "Sets keep one of each and check membership fast.",
        "& both, | either, - only the first.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: (
            <>
              What does{" "}
              <code>
                len({"{"}1, 2, 2, 3, 3, 3{"}"})
              </code>{" "}
              give?
            </>
          ),
          options: ["6", "3", "1"],
          answer: 1,
          explain: "A set keeps one of each value: 1, 2 and 3.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>common(a, b)</code> that returns a sorted list of the
              items that appear in both lists, each once.
            </>
          ),
          starter: `def common(a, b):\n    return []\n`,
          tests: [
            {
              expr: 'common(["tea", "coffee", "tea"], ["juice", "tea"])',
              expect: '["tea"]',
            },
            { expr: "common([3, 1, 2, 5], [5, 4, 3])", expect: "[3, 5]" },
          ],
          hint: (
            <>
              <code>sorted(set(a) &amp; set(b))</code>
            </>
          ),
        },
        {
          kind: "choose",
          prompt: "Which can’t be changed after it is made?",
          options: [
            <code>[1, 2]</code>,
            <code>(1, 2)</code>,
            <code>
              {"{"}1, 2{"}"}
            </code>,
          ],
          answer: 1,
          explain:
            "Tuples are immutable. Lists and sets can be changed in place.",
        },
      ]}
    />
  );
}
