import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./text-cleaning.snapshots.json";
import snippets from "./text-cleaning.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const chars = (
  s: string,
  y: number,
  x0: number,
  fill: string = C.paper,
  prefix = "c",
) =>
  Object.fromEntries(
    [...s].map((ch, i) => [
      `${prefix}${i}`,
      {
        k: "crate" as const,
        x: x0 + i * 38,
        y,
        value: ch === " " ? "·" : ch === "\n" ? "↵" : ch,
        w: 34,
        h: 44,
        size: 18,
        fill,
      },
    ]),
  );

const raw = "  asha RAO \n";
const badge = framesPicture(
  beats(
    {
      ...chars(raw, 140, 50),
      cap: {
        k: "text",
        x: 320,
        y: 90,
        text: "what someone typed into the form",
        size: 14,
      },
    },
    {
      c0: null,
      c1: null,
      c10: null,
      c11: null,
      ...Object.fromEntries(
        [..."asha RAO"].map((_, i) => [`c${i + 2}`, { x: 126 + i * 38 }]),
      ),
      cap: { text: "strip() trims spaces and line breaks off both ends" },
    },
    {
      c2: { value: "A" },
      c3: { value: "s" },
      c4: { value: "h" },
      c5: { value: "a" },
      c7: { value: "R" },
      c8: { value: "a" },
      c9: { value: "o" },
      cap: { text: "title() capitalises each word" },
    },
    {
      tag: {
        k: "crate",
        x: 200,
        y: 250,
        value: "Asha Rao",
        kind: "badge",
        w: 240,
        h: 70,
        size: 28,
        fill: C.sageSoft,
      },
    },
  ),
  "A messy name from a form gets trimmed and capitalised into a clean badge",
);

const phone = "+919876543210";
const digits = framesPicture(
  beats(
    { ...chars("+91 98765 43210", 120, 30) },
    {
      c3: null,
      c9: null,
      ...Object.fromEntries(
        [...phone].map((_, i) => {
          const from = i < 3 ? i : i < 8 ? i + 1 : i + 2;
          return [`c${from}`, { x: 30 + i * 38 }];
        }),
      ),
      cap: {
        k: "text",
        x: 320,
        y: 80,
        text: 'replace(" ", "") removes the spaces',
        size: 14,
      },
    },
    {
      ...Object.fromEntries(
        [0, 1, 2].map((i) => [`c${i}`, { fill: C.blueSoft }]),
      ),
      code: {
        k: "text",
        x: 87,
        y: 210,
        text: "digits[:3]",
        mono: true,
        size: 15,
        c: C.blue,
      },
    },
    {
      ...Object.fromEntries(
        [4, 5, 6, 7, 8, 10, 11, 12, 13, 14].map((i) => [
          `c${i}`,
          { fill: C.redSoft },
        ]),
      ),
      local: {
        k: "text",
        x: 334,
        y: 210,
        text: "digits[-10:]",
        mono: true,
        size: 15,
        c: C.red,
      },
    },
    { out: { k: "bubble", x: 320, y: 300, text: "+91 9876543210" } },
  ),
  "A phone number has its spaces removed, then is cut into country code and local number",
);

const split = framesPicture(
  beats(
    {
      row: {
        k: "crate",
        x: 30,
        y: 60,
        value: "Asha Rao,asha.rao@college.edu,CSE",
        w: 580,
        h: 60,
        size: 16,
      },
    },
    {
      row: null,
      n: {
        k: "crate",
        x: 30,
        y: 160,
        value: "Asha Rao",
        kind: "name",
        w: 150,
        h: 56,
        size: 16,
        fill: C.blueSoft,
      },
      e: {
        k: "crate",
        x: 200,
        y: 160,
        value: "asha.rao@college.edu",
        kind: "email",
        w: 250,
        h: 56,
        size: 14,
        fill: C.ochreSoft,
      },
      d: {
        k: "crate",
        x: 470,
        y: 160,
        value: "CSE",
        kind: "dept",
        w: 130,
        h: 56,
        size: 16,
        fill: C.sageSoft,
      },
    },
    {
      u: {
        k: "crate",
        x: 200,
        y: 280,
        value: "asha.rao",
        kind: "before the @",
        w: 150,
        h: 50,
        size: 15,
      },
    },
    {
      f: {
        k: "crate",
        x: 30,
        y: 280,
        value: "Asha",
        kind: "first word",
        w: 150,
        h: 50,
        size: 15,
      },
    },
  ),
  "A sign-up row is split at the commas into name, email and department",
);

export default function TextCleaning() {
  return (
    <PictureLesson
      track="python"
      lesson="text-cleaning"
      scenes={[
        {
          title: "Tidy a name",
          say: "Text is a row of characters. strip trims the ends; title fixes the capitals.",
          code: snippets.strip,
          beats: [
            {
              line: 1,
              note: "What someone typed: spaces, odd capitals, a line break.",
            },
            {
              line: 2,
              note: "strip() removes the spaces and line break at both ends.",
            },
            { line: 3, note: "title() makes each word start with a capital." },
            { line: 4, note: "Ready for the badge." },
          ],
          picture: badge,
          inside: inside("strip"),
          insideLabel: "Inside Python",
        },
        {
          title: "Cut out the parts",
          say: "Text can be sliced like a list, by position.",
          code: snippets.phone,
          beats: [
            { line: 1, note: "A phone number with spaces." },
            { line: 2, note: "replace swaps every space for nothing." },
            { line: 4, note: "The first 3 characters: the country code." },
            { line: 3, note: "The last 10: the local number." },
            { line: 5, note: "Two clean parts." },
          ],
          picture: digits,
          inside: inside("phone"),
          insideLabel: "Inside Python",
        },
        {
          title: "Split a row",
          say: "split breaks text into a list wherever a separator appears.",
          code: snippets.split,
          beats: [
            { line: 1, note: "One row from a spreadsheet." },
            { line: 2, note: "Split at the commas into three parts." },
            { line: 3, note: "Split the email at @ and keep the first part." },
            {
              line: 4,
              note: "Split the name at spaces and keep the first word.",
            },
          ],
          picture: split,
          inside: inside("split"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "Search that ignores capitals",
          code: "query.lower() in title.lower()",
        },
        {
          where: "Hashtags in a post",
          code: 'tags = [w for w in post.split() if w.startswith("#")]',
        },
        {
          where: "A greeting on a receipt",
          code: 'f"Thanks, {name}! Total Rs {total:.2f}"',
        },
      ]}
      lab={{
        prompt: "Clean every sign-up row, then print a tidy list.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 1,
          q: 'title() turns "asha RAO" into…',
          options: ["Asha Rao", "ASHA RAO", "asha rao"],
          answer: 0,
        },
        1: {
          at: 2,
          q: "digits[-10:] keeps…",
          options: ["The first 10 characters", "The last 10 characters"],
          answer: 1,
        },
        2: {
          at: 1,
          q: 'email.split("@")[0] gives…',
          options: ["asha.rao", "college.edu"],
          answer: 0,
        },
      }}
      remember={[
        "strip, lower, title and replace tidy text.",
        "Slice text by position: s[:3], s[-10:].",
        'split breaks text into a list; f"…{x}…" builds text.',
      ]}
      practice={[
        {
          kind: "choose",
          prompt: "What does this print?",
          code: `word = "  Data  "\nprint(word.strip().lower())`,
          options: [
            <code>' data '</code>,
            <code>data</code>,
            <code>Data</code>,
          ],
          answer: 1,
          explain:
            "strip removes the spaces at both ends, then lower makes every letter small.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>clean_name(s)</code> so that{" "}
              <code>clean_name(" asha rao ")</code> returns{" "}
              <code>"Asha Rao"</code>: one space between words, each word
              capitalised.
            </>
          ),
          starter: `def clean_name(s):\n    # your code here\n    return s\n`,
          tests: [
            { expr: 'clean_name("  asha   rao ")', expect: '"Asha Rao"' },
            { expr: 'clean_name("MEERA")', expect: '"Meera"' },
            { expr: 'clean_name(" dev  k  s")', expect: '"Dev K S"' },
          ],
          hint: (
            <>
              <code>s.split()</code> with no argument splits on any run of
              spaces. Then <code>" ".join(…)</code> and <code>.title()</code>.
            </>
          ),
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>last10(phone)</code> that keeps only the digits of a
              phone number and returns the last ten, so{" "}
              <code>last10("+91 98765-43210")</code> is{" "}
              <code>"9876543210"</code>.
            </>
          ),
          starter: `def last10(phone):\n    digits = ""\n    for ch in phone:\n        pass  # keep ch if it's a digit\n    return digits[-10:]\n`,
          tests: [
            { expr: 'last10("+91 98765-43210")', expect: '"9876543210"' },
            { expr: 'last10("098765 43210")', expect: '"9876543210"' },
            { expr: 'last10("(91) 99999 00000")', expect: '"9999900000"' },
          ],
          hint: (
            <>
              <code>ch.isdigit()</code> is True for 0 to 9. Add it with{" "}
              <code>digits = digits + ch</code>.
            </>
          ),
        },
        {
          kind: "lines",
          prompt:
            "This should print the username, the part before the @. Which line is wrong?",
          code: `email = "ravi.k@college.edu"\nparts = email.split("@")\nuser = parts[1]\nprint(user)`,
          answer: 3,
          explain:
            'parts[1] is "college.edu", the part after the @. The username is parts[0].',
        },
      ]}
    />
  );
}
