import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./dates-and-times.snapshots.json";
import snippets from "./dates-and-times.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);
const page = (x: number, top: string, big: string, fill: string = C.paper) => ({
  k: "crate" as const,
  x,
  y: 90,
  value: big,
  kind: top,
  w: 150,
  h: 130,
  size: 40,
  fill,
});

const countdown = framesPicture(
  beats(
    { t: page(60, "Dec 2026", "27") },
    { e: page(430, "Mar 2027", "15", C.redSoft) },
    {
      gap: { k: "arrow", x1: 220, y1: 155, x2: 420, y2: 155 },
      d: {
        k: "text",
        x: 320,
        y: 140,
        text: "78 days",
        mono: true,
        size: 20,
        c: C.red,
      },
    },
    {
      name: {
        k: "text",
        x: 320,
        y: 300,
        text: "Monday, 15 March 2027",
        size: 18,
      },
    },
  ),
  "Two calendar pages: today and the exam, 78 days apart",
);

const library = framesPicture(
  beats(
    { b: page(60, "borrowed", "27 Dec") },
    {
      plus: {
        k: "crate",
        x: 245,
        y: 125,
        value: "+ 14 days",
        w: 150,
        h: 60,
        size: 18,
        fill: C.ochreSoft,
      },
    },
    { due: page(430, "due back", "10 Jan", C.sageSoft) },
    {
      wd: {
        k: "text",
        x: 505,
        y: 270,
        text: "weekday 6 = Sunday",
        mono: true,
        size: 14,
        c: C.blue,
      },
    },
  ),
  "A library book borrowed today is due back in fourteen days",
);

const ticket = framesPicture(
  beats(
    {
      s: {
        k: "crate",
        x: 40,
        y: 80,
        value: '"27/12/2026 18:45"',
        kind: "text from a ticket",
        w: 260,
        h: 60,
        size: 16,
      },
    },
    {
      fmt: {
        k: "text",
        x: 170,
        y: 175,
        text: "%d/%m/%Y %H:%M tells Python the layout",
        mono: true,
        size: 13,
        c: C.blue,
      },
      w: {
        k: "crate",
        x: 340,
        y: 80,
        value: "18:45",
        kind: "a real datetime",
        w: 260,
        h: 60,
        size: 22,
        fill: C.sageSoft,
      },
    },
    {
      l: {
        k: "crate",
        x: 340,
        y: 230,
        value: "09:45 PM",
        kind: "moved to 9 pm, 12-hour",
        w: 260,
        h: 60,
        size: 22,
        fill: C.ochreSoft,
      },
    },
  ),
  "Text from a train ticket becomes a real date and time that can be changed",
);

export default function DatesAndTimes() {
  return (
    <PictureLesson
      track="python"
      lesson="dates-and-times"
      scenes={[
        {
          title: "Days until the exam",
          say: "Subtract two dates to get the gap between them.",
          code: snippets.date,
          beats: [
            { line: 4, note: "Today." },
            { line: 3, note: "Exam day." },
            { line: 5, note: "The gap: 78 days." },
            { line: 6, note: "strftime writes the date out in words." },
          ],
          picture: countdown,
          inside: inside("date"),
          insideLabel: "Inside Python",
        },
        {
          title: "Due back",
          say: "Add a timedelta to move a date forward.",
          code: snippets.add,
          beats: [
            { line: 3, note: "Book borrowed today." },
            { line: 4, note: "Add 14 days." },
            {
              line: 4,
              note: "Due 10 January: months roll over by themselves.",
            },
            { line: 5, note: "weekday counts Monday as 0, so 6 is Sunday." },
          ],
          picture: library,
          inside: inside("add"),
          insideLabel: "Inside Python",
        },
        {
          title: "Read a time from text",
          say: "strptime reads text into a date; strftime writes it back out.",
          code: snippets.parse,
          beats: [
            { line: 3, note: "A departure time, as text." },
            { line: 4, note: "Tell Python the layout and it reads it." },
            { line: 6, note: "Change the hour, print it the 12-hour way." },
          ],
          picture: ticket,
          inside: inside("parse"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        {
          where: "Days to a subscription renewal",
          code: "(renew - date.today()).days",
        },
        { where: "A food expiry date", code: "made + timedelta(days=3)" },
        {
          where: "Reading a bank statement date",
          code: 'datetime.strptime(s, "%d-%m-%Y")',
        },
      ]}
      lab={{
        prompt: "How old is someone, in years and days? Put in a birthday.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 1,
          q: "27 Dec 2026 to 15 Mar 2027 is how many days?",
          options: ["78", "108", "48"],
          answer: 0,
        },
        1: {
          at: 1,
          q: "27 Dec + 14 days is…",
          options: ["10 Jan", "41 Dec"],
          answer: 0,
        },
        2: {
          at: 1,
          q: "Change the hour to 21. In 12-hour time?",
          options: ["09:45 PM", "09:45 AM"],
          answer: 0,
        },
      }}
      remember={[
        "date(y, m, d); subtract dates for a gap.",
        "d + timedelta(days=n) moves a date.",
        "strptime reads text; strftime writes it.",
      ]}
      practice={[
        {
          kind: "choose",
          prompt: (
            <>
              What does <code>date(2027, 1, 1).weekday()</code> return if 1
              January 2027 is a Friday?
            </>
          ),
          options: ["5", "4", "6"],
          answer: 1,
          explain: "Monday is 0, so Friday is 4.",
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>days_between(a, b)</code> that takes two dates as text
              like <code>"2026-12-27"</code> and returns the number of days from
              a to b.
            </>
          ),
          starter: `from datetime import date\n\ndef days_between(a, b):\n    return 0\n`,
          tests: [
            { expr: 'days_between("2026-12-27", "2027-03-15")', expect: "78" },
            {
              expr: 'days_between("2028-02-28", "2028-03-01")',
              expect: "2",
              label: "knows 2028 is a leap year",
            },
          ],
          hint: (
            <>
              <code>date.fromisoformat(a)</code> reads that format.
            </>
          ),
        },
        {
          kind: "python",
          prompt: (
            <>
              Write <code>due_date(borrowed)</code>: add 14 days to the{" "}
              <code>date</code>, and if that lands on a Sunday, move it to
              Monday.
            </>
          ),
          starter: `from datetime import date, timedelta\n\ndef due_date(borrowed):\n    return borrowed\n`,
          tests: [
            {
              expr: "due_date(date(2026, 12, 27))",
              expect: "date(2027, 1, 11)",
              label: "a Sunday moves to Monday",
            },
            {
              expr: "due_date(date(2026, 12, 28))",
              expect: "date(2027, 1, 11)",
            },
          ],
        },
      ]}
    />
  );
}
