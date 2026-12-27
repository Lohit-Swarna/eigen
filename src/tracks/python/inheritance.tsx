import { PictureLesson } from "../../components/picture/PictureLesson";
import { beats, framesPicture } from "../../components/picture/frames";
import { C } from "../../components/picture/kit";
import { pyInside } from "../../components/picture/py";
import { PythonLab } from "../../components/python/TracePlayer";
import snapshots from "./inheritance.snapshots.json";
import snippets from "./inheritance.snippets.json";

const inside = (k: string) => pyInside(snippets, snapshots, k);

const family = framesPicture(
  beats(
    {
      v: {
        k: "crate",
        x: 220,
        y: 40,
        value: "Vehicle",
        kind: "wheels, describe()",
        w: 200,
        h: 70,
        size: 22,
        fill: C.paper3,
      },
    },
    {
      line: { k: "arrow", x1: 320, y1: 115, x2: 320, y2: 175 },
      a: {
        k: "crate",
        x: 200,
        y: 180,
        value: "AutoRickshaw",
        kind: "is a Vehicle, + meter",
        w: 240,
        h: 70,
        size: 20,
        fill: C.ochreSoft,
      },
    },
    { w: { k: "tag", x: 470, y: 200, text: "wheels = 3" } },
    { out: { k: "bubble", x: 320, y: 330, text: "3 wheels 0" } },
  ),
  "An auto-rickshaw is a kind of vehicle: it gets everything a vehicle has, plus a meter",
);

const fares = framesPicture(
  beats(
    {
      f: {
        k: "crate",
        x: 60,
        y: 80,
        value: "30 + 15 × km",
        kind: "Fare.price",
        w: 220,
        h: 70,
        size: 18,
        fill: C.paper,
      },
    },
    {
      n: {
        k: "crate",
        x: 360,
        y: 80,
        value: "Fare.price × 1.5",
        kind: "NightFare.price",
        w: 220,
        h: 70,
        size: 18,
        fill: C.blueSoft,
      },
    },
    {
      d: {
        k: "crate",
        x: 120,
        y: 240,
        value: "₹90",
        kind: "day, 4 km",
        w: 120,
        h: 60,
        size: 20,
        fill: C.sageSoft,
      },
    },
    {
      nn: {
        k: "crate",
        x: 410,
        y: 240,
        value: "₹135",
        kind: "night, 4 km",
        w: 120,
        h: 60,
        size: 20,
        fill: C.sageSoft,
      },
    },
  ),
  "A night fare reuses the day fare and multiplies it",
);

const cart = framesPicture(
  beats(
    {
      c: { k: "rect", x: 160, y: 120, w: 320, h: 150 },
      l: { k: "text", x: 320, y: 110, text: "Cart", mono: true, size: 15 },
    },
    {
      p: {
        k: "crate",
        x: 190,
        y: 170,
        value: "pen 50",
        w: 120,
        h: 50,
        size: 16,
      },
    },
    {
      i: {
        k: "crate",
        x: 330,
        y: 170,
        value: "ink 120",
        w: 120,
        h: 50,
        size: 16,
      },
    },
    {
      len: {
        k: "text",
        x: 320,
        y: 320,
        text: "len(cart) → 2     print(cart) → Cart(2 items)",
        mono: true,
        size: 15,
        c: C.blue,
      },
    },
  ),
  "A shopping cart that answers len() and prints itself nicely",
);

export default function Inheritance() {
  return (
    <PictureLesson
      track="python"
      lesson="inheritance"
      scenes={[
        {
          title: "A kind of",
          say: "A child class gets everything from its parent, then adds its own.",
          code: snippets.inherit,
          beats: [
            {
              line: 1,
              note: "Every Vehicle has wheels and can describe itself.",
            },
            { line: 8, note: "An AutoRickshaw is a Vehicle." },
            { line: 10, note: "super() sets it up as a 3-wheeler." },
            { line: 14, note: "It describes itself with the parent’s method." },
          ],
          picture: family,
          inside: inside("inherit"),
          insideLabel: "Inside Python",
        },
        {
          title: "Change one rule",
          say: "Override a method to change it; super() reuses the parent’s version.",
          code: snippets.override,
          beats: [
            { line: 3, note: "The day fare." },
            { line: 7, note: "Night: the same, times 1.5." },
            { line: 10, note: "Day, 4 km: ₹90." },
            { line: 10, note: "Night, 4 km: ₹135." },
          ],
          picture: fares,
          inside: inside("override"),
          insideLabel: "Inside Python",
        },
        {
          title: "Teach it Python’s habits",
          say: "__len__ and __repr__ let your object work with len() and print().",
          code: snippets.dunder,
          beats: [
            { line: 14, note: "An empty cart." },
            { line: 15, note: "Add a pen." },
            { line: 16, note: "Add ink." },
            { line: 17, note: "len and print now just work." },
          ],
          picture: cart,
          inside: inside("dunder"),
          insideLabel: "Inside Python",
        },
      ]}
      examples={[
        { where: "Game enemies", code: "class Boss(Enemy): ..." },
        { where: "Your own error", code: "class OutOfStock(Exception): pass" },
        { where: "Delivery options", code: "class Express(Delivery): ..." },
      ]}
      lab={{
        prompt: "Shapes that know their own area. Add one.",
        node: <PythonLab initial={snippets.lab} />,
      }}
      guesses={{
        0: {
          at: 2,
          q: "AutoRickshaw never defines describe(). What happens when we call it?",
          options: ["It uses Vehicle’s describe", "An error"],
          answer: 0,
        },
        1: {
          at: 2,
          q: "Night fare is the day fare × 1.5. For 4 km?",
          options: ["₹135", "₹90", "₹180"],
          answer: 0,
        },
        2: {
          at: 2,
          q: "len(cart) after two adds?",
          options: ["2", "An error: carts have no length"],
          answer: 0,
        },
      }}
      remember={[
        "class Child(Parent): gets everything the parent has.",
        "Override a method to change it; super() calls the original.",
        "__len__, __repr__ plug into len() and print().",
      ]}
      practice={[
        {
          kind: "choose",
          prompt:
            "NightFare doesn’t define describe(), but Fare does. What happens on NightFare().describe()?",
          options: [
            "An AttributeError",
            "Fare’s describe() runs",
            "It returns None",
          ],
          answer: 1,
          explain:
            "Python looks in the object’s class, then up through its parents.",
        },
        {
          kind: "python",
          prompt: (
            <>
              <code>Animal</code> has <code>speak()</code> returning{" "}
              <code>"..."</code>. Write <code>Dog(Animal)</code> whose{" "}
              <code>speak()</code> returns <code>"Woof"</code>.
            </>
          ),
          starter: `class Animal:\n    def speak(self):\n        return "..."\n\n# write Dog here\n`,
          tests: [
            { expr: "Dog().speak()", expect: '"Woof"' },
            {
              expr: "isinstance(Dog(), Animal)",
              expect: "True",
              label: "a Dog is an Animal",
            },
          ],
        },
        {
          kind: "python",
          prompt: (
            <>
              Give <code>Playlist</code> a <code>__len__</code> that returns the
              number of songs.
            </>
          ),
          starter: `class Playlist:\n    def __init__(self, songs):\n        self.songs = songs\n`,
          tests: [{ expr: 'len(Playlist(["a", "b", "c"]))', expect: "3" }],
        },
      ]}
    />
  );
}
