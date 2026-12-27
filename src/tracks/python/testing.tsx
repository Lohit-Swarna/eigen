import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./testing.snapshots.json";
import snippets from "./testing.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const check = (y: number, text: string) => ({
  k: "crate" as const,
  x: 120,
  y,
  value: text,
  w: 400,
  h: 54,
  size: 16,
  fill: C.paper,
});

const qc = framesPicture(
  beats(
    {
      a: check(80, "discount(200, 10) == 180"),
      b: check(160, "discount(99, 0) == 99"),
    },
    {
      a: { fill: C.sageSoft },
      ta: { k: "text", x: 550, y: 112, text: "✓", size: 26, c: C.sage },
    },
    {
      b: { fill: C.sageSoft },
      tb: { k: "text", x: 550, y: 192, text: "✓", size: 26, c: C.sage },
    },
    { ok: { k: "bubble", x: 320, y: 300, text: "all checks passed" } },
  ),
  "A checklist of expected answers, each ticked green",
);

const fail = framesPicture(
  beats(
    { a: check(80, "average([2, 4]) == 3"), b: check(160, "average([]) == 0") },
    {
      a: { fill: C.sageSoft },
      ta: { k: "text", x: 550, y: 112, text: "✓", size: 26, c: C.sage },
    },
    {
      b: { fill: C.redSoft },
      tb: { k: "text", x: 550, y: 192, text: "✗", size: 26, c: C.red },
      why: { k: "bubble", x: 320, y: 300, text: "ZeroDivisionError" },
    },
    {
      n: {
        k: "text",
        x: 320,
        y: 370,
        text: "the empty list was the case nobody thought about",
        size: 14,
        c: C.red,
      },
    },
  ),
  "The second check fails: an empty list divides by zero",
);

const fixed = framesPicture(
  beats(
    {
      a: check(80, "average([2, 4]) == 3"),
      b: check(160, "average([]) == 0"),
      guard: { k: "tag", x: 320, y: 40, text: "if not values: return 0" },
    },
    {
      a: { fill: C.sageSoft },
      ta: { k: "text", x: 550, y: 112, text: "✓", size: 26, c: C.sage },
    },
    {
      b: { fill: C.sageSoft },
      tb: { k: "text", x: 550, y: 192, text: "✓", size: 26, c: C.sage },
    },
    { ok: { k: "bubble", x: 320, y: 300, text: "all checks passed" } },
  ),
  "With a guard for the empty list, both checks turn green",
);

export default function Testing() {
  return (
    <PictureLesson
      track="python"
      lesson="testing"
      scenes={[
        {
          title: "A checklist",
          say: "assert checks that something is true. If it is, nothing happens.",
          code: snippets.assert,
          beats: [
            { line: 1, note: "A discount function." },
            { line: 4, note: "10% off 200 should be 180. ✓" },
            { line: 5, note: "0% off 99 should be 99. ✓" },
            { line: 6, note: "Every check passed." },
          ],
          picture: qc,
          inside: inside("assert"),
          insideLabel: "Inside Python",
        },
        {
          title: "A check catches a bug",
          say: "A failing check points at exactly the case that breaks.",
          code: snippets.fail,
          beats: [
            { line: 1, note: "An average function." },
            { line: 4, note: "Normal case: fine." },
            { line: 5, note: "Empty list: dividing by 0 crashes." },
            { line: 2, note: "Now you know what to fix." },
          ],
          picture: fail,
          inside: inside("fail"),
          insideLabel: "Inside Python",
        },
        {
          title: "Fix it, check again",
          say: "Fix the code, run the same checks, see them all pass.",
          code: snippets.fixed,
          beats: [
            { line: 2, note: "Handle the empty list first." },
            { line: 6, note: "Normal case: still fine." },
            { line: 7, note: "Empty list: now 0." },
            { line: 8, note: "All green." },
          ],
          picture: fixed,
          inside: inside("fixed"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "A shop’s checkout total",
          code: 'assert total([100], coupon="NEW10") == 90',
        },
        { where: "Login rules", code: 'assert not strong("1234")' },
        {
          where: "pytest runs them all",
          code: "def test_tax():\n    assert gst(100) == 118",
        },
      ]}
      lab={{
        prompt: "Write the tests first, then make them pass.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 0,
          q: "Does discount(200, 10) == 180 pass?",
          options: ["Passes", "Fails"],
          answer: 0,
        },
        1: {
          at: 1,
          q: "average([]) divides by len([]), which is 0. Result?",
          options: ["0", "A crash"],
          answer: 1,
        },
        2: {
          at: 1,
          q: "With the guard, what is average([])?",
          options: ["0", "A crash"],
          answer: 0,
        },
      }}
      remember={[
        "assert expected == actual",
        "A failing check shows the case that breaks.",
        "Test the odd cases: empty, zero, negative.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: (
            <>
              What happens when <code>assert 2 + 2 == 5</code> runs?
            </>
          ),
          options: [
            "Nothing",
            "An AssertionError stops the program",
            "It prints False",
          ],
          answer: 1,
          explain: "A false assert raises AssertionError.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Fix <code>initials(name)</code> so these tests pass:{" "}
              <code>"Asha Rao"</code> gives <code>"AR"</code>, a single name
              gives one letter, and an empty name gives <code>""</code>.
            </>
          ),
          starter: `def initials(name):\n    parts = name.split()\n    return parts[0][0] + parts[1][0]\n`,
          tests: [
            { expr: 'initials("Asha Rao")', expect: '"AR"' },
            { expr: 'initials("Meera")', expect: '"M"' },
            {
              expr: 'initials("")',
              expect: '""',
              label: 'an empty name gives ""',
            },
            { expr: 'initials("ravi kumar singh")', expect: '"RKS"' },
          ],
          hint: (
            <>
              <code>"".join(p[0].upper() for p in name.split())</code>
            </>
          ),
        },
      ]}
    />
  );
}
