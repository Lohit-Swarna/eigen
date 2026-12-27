import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'

const S = {
  class: `class Account {\n  constructor(owner, balance = 0) {\n    this.owner = owner\n    this.balance = balance\n  }\n  deposit(amount) {\n    this.balance += amount\n  }\n}\nconst asha = new Account("Asha", 500)\nconst ravi = new Account("Ravi")\nasha.deposit(200)\nconsole.log(asha.balance, ravi.balance)`,
  extends: `class Fare {\n  price(km) { return 30 + 15 * km }\n}\nclass NightFare extends Fare {\n  price(km) { return Math.round(super.price(km) * 1.5) }\n}\nconsole.log(new Fare().price(4), new NightFare().price(4))`,
  getter: `class Cart {\n  items = []\n  add(name, price) { this.items.push({ name, price }) }\n  get total() { return this.items.reduce((s, i) => s + i.price, 0) }\n}\nconst cart = new Cart()\ncart.add("pen", 50)\ncart.add("ink", 120)\nconsole.log(cart.items.length, cart.total)`,
  lab: `// A library book you can borrow and return.\nclass Book {\n  constructor(title, copies) {\n    this.title = title\n    this.copies = copies\n  }\n  borrow() {\n    if (this.copies === 0) return "None left"\n    this.copies--\n    return "Enjoy " + this.title\n  }\n}\nconst b = new Book("Malgudi Days", 1)\nconsole.log(b.borrow())\nconsole.log(b.borrow())`,
}
const card = (x: number, v: string, fill: string) => ({ k: 'crate' as const, x, y: 190, value: v, kind: 'an Account', w: 200, h: 80, size: 18, fill })

const stamp = framesPicture(
  beats(
    { t: { k: 'crate', x: 210, y: 40, value: 'class Account', kind: 'the blueprint: owner, balance, deposit()', w: 220, h: 70, size: 18, fill: C.paper3 }, ...cap('a blueprint') },
    { a: card(60, 'Asha · ₹500', C.blueSoft), ...cap('new Account(…) stamps out an object') },
    { r: card(380, 'Ravi · ₹0', C.ochreSoft), ...cap('another one, with the default balance') },
    { a: { value: 'Asha · ₹700' }, ...cap('asha.deposit(200) changes only Asha’s', C.ink2) },
  ),
  'An account blueprint makes separate accounts',
)

const fares = framesPicture(
  beats(
    { f: { k: 'crate', x: 60, y: 80, value: '30 + 15 × km', kind: 'Fare', w: 220, h: 70, size: 18, fill: C.paper } , ...cap('a day fare') },
    { n: { k: 'crate', x: 360, y: 80, value: 'super × 1.5', kind: 'NightFare extends Fare', w: 220, h: 70, size: 18, fill: C.blueSoft }, l: { k: 'arrow', x1: 360, y1: 115, x2: 285, y2: 115 }, ...cap('a night fare reuses the day fare') },
    { d: { k: 'crate', x: 120, y: 240, value: '₹90', kind: 'day, 4 km', w: 120, h: 60, size: 20, fill: C.sageSoft }, nn: { k: 'crate', x: 410, y: 240, value: '₹135', kind: 'night, 4 km', w: 120, h: 60, size: 20, fill: C.sageSoft }, ...cap('', C.ink2) },
  ),
  'A night fare built on top of the day fare',
)

const cartPic = framesPicture(
  beats(
    { c: { k: 'rect', x: 160, y: 110, w: 320, h: 150 }, cl: { k: 'text', x: 320, y: 100, text: 'cart', mono: true, size: 14 }, ...cap('an empty cart') },
    { p: { k: 'crate', x: 190, y: 160, value: 'pen 50', w: 120, h: 50, size: 15 }, ...cap('add') },
    { i: { k: 'crate', x: 330, y: 160, value: 'ink 120', w: 120, h: 50, size: 15 } },
    { t: { k: 'bubble', x: 320, y: 320, text: 'cart.total → 170' }, ...cap('a getter works it out whenever it’s read', C.ink2) },
  ),
  'A cart whose total is worked out when asked',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Write a class <code>Counter</code> with a <code>count</code> starting at 0 and a method <code>tap()</code> that adds 1.
      </>
    ),
    starter: `class Counter {\n  \n}\n`,
    tests: [{ expr: '(() => { const c = new Counter(); c.tap(); c.tap(); return c.count })()', expect: '2' }],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>class Rect</code> with a constructor taking <code>w</code> and <code>h</code>, and a getter <code>area</code>.
      </>
    ),
    starter: `class Rect {\n  \n}\n`,
    tests: [{ expr: 'new Rect(3, 4).area', expect: '12' }],
  },
  {
    kind: 'choose',
    prompt: 'Inside a method, what does this refer to?',
    options: ['The class', 'The object the method was called on', 'The whole page'],
    answer: 1,
    explain: 'In asha.deposit(200), this is asha.',
  },
]

export const checks = {
  snippets: S,
  practice,
  solutions: [`class Counter { count = 0; tap() { this.count++ } }`, `class Rect { constructor(w, h) { this.w = w; this.h = h } get area() { return this.w * this.h } }`],
}

export default function Classes() {
  return (
    <PictureLesson
      track="javascript"
      lesson="classes"
      scenes={[
        {
          title: 'A blueprint',
          say: 'A class describes objects; new makes one, and this means “this object”.',
          code: S.class,
          beats: [
            { line: 1, note: 'The blueprint.' },
            { line: 10, note: 'Asha’s account.' },
            { line: 11, note: 'Ravi’s, with the default.' },
            { line: 12, note: 'Only Asha’s changes.' },
          ],
          picture: stamp,
          inside: runIt(S.class),
          insideLabel: 'Run it',
        },
        {
          title: 'Build on a class',
          say: 'extends reuses a class; super calls the parent’s version.',
          code: S.extends,
          beats: [
            { line: 2, note: 'The day fare.' },
            { line: 5, note: 'Night: day × 1.5.' },
            { line: 7, note: '₹90 and ₹135.' },
          ],
          picture: fares,
          inside: runIt(S.extends),
          insideLabel: 'Run it',
        },
        {
          title: 'Worked out on demand',
          say: 'A get method is read like a field but computed each time.',
          code: S.getter,
          beats: [
            { line: 6, note: 'An empty cart.' },
            { line: 7, note: 'A pen.' },
            { line: 8, note: 'Ink.' },
            { line: 9, note: 'The total, computed.' },
          ],
          picture: cartPic,
          inside: runIt(S.getter),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 2, q: 'asha.deposit(200). Does Ravi’s balance change?', options: ['No', 'Yes'], answer: 0 },
        1: { at: 1, q: 'Night fare for 4 km?', options: ['₹135', '₹90', '₹180'], answer: 0 },
      }}
      examples={[
        { where: 'A game character', code: 'class Player { jump() { … } }' },
        { where: 'A custom error', code: 'class PaymentError extends Error {}' },
        { where: 'A web component', code: 'class LikeButton extends HTMLElement { … }' },
      ]}
      lab={{ prompt: 'A library book you can borrow and return. Add a giveBack() method.', node: <JsLab initial={S.lab} /> }}
      remember={['class + constructor describe objects; new makes one.', 'this is the object a method was called on.', 'extends reuses a class; get makes computed fields.']}
      practice={practice}
    />
  )
}
