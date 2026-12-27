import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { PageLab } from '../../components/js/PageLab'
import { cap } from './common'

const HTML = `<p>Likes: <b id="count">0</b></p>\n<button id="like">♥ Like</button>\n<p><input id="name" placeholder="Your name"> <span id="hello"></span></p>`
const S = {
  click: `let likes = 0\nconst button = document.querySelector("#like")\nconst count = document.querySelector("#count")\nbutton.addEventListener("click", () => {\n  likes = likes + 1\n  count.textContent = likes\n})`,
  input: `const name = document.querySelector("#name")\nconst hello = document.querySelector("#hello")\nname.addEventListener("input", () => {\n  hello.textContent = "Hi, " + name.value\n})`,
  once: `const button = document.querySelector("#like")\nbutton.addEventListener("click", () => {\n  button.textContent = "♥ Liked"\n  button.disabled = true\n})`,
  lab: `// A like button and a name box. Make the button count, and greet as you type.\nlet likes = 0\ndocument.querySelector("#like").addEventListener("click", () => {\n  likes++\n  document.querySelector("#count").textContent = likes\n})`,
}
const btn = (fill: string = C.paper, v = '♥ Like') => ({ k: 'crate' as const, x: 80, y: 150, value: v, w: 150, h: 60, size: 18, fill })
const counter = (v: string) => ({ n: { k: 'crate' as const, x: 420, y: 140, value: v, kind: 'likes', w: 120, h: 80, size: 30, fill: C.paper } })
const hand = { k: 'text' as const, x: 155, y: 260, text: '👆 click', size: 18 }

const click = framesPicture(
  beats(
    { b: btn(), ...counter('0'), ...cap('a button and a counter') },
    { fn: { k: 'crate', x: 240, y: 270, value: '() => { likes++ … }', kind: 'waiting for a click', w: 230, h: 56, size: 14, fill: C.blueSoft }, ...cap('addEventListener hands the button a function to call later') },
    { h: hand, b: btn(C.ochreSoft), fn: { fill: C.ochreSoft }, ...counter('1'), ...cap('click: the function runs') },
    { h: null, b: btn() },
    { h: hand, b: btn(C.ochreSoft), ...counter('2'), ...cap('click again: it runs again', C.ink2) },
  ),
  'A like button that runs a function on every click',
)

const typing = framesPicture(
  beats(
    { box: { k: 'crate', x: 60, y: 150, value: '', kind: 'name box', w: 220, h: 60, size: 18, fill: C.paper }, hi: { k: 'text', x: 450, y: 185, text: '', size: 22 }, ...cap('a name box') },
    { box: { value: 'A' }, hi: { text: 'Hi, A' }, ...cap('every keystroke fires an input event') },
    { box: { value: 'Ash' }, hi: { text: 'Hi, Ash' } },
    { box: { value: 'Asha' }, hi: { text: 'Hi, Asha' }, ...cap('so the greeting keeps up as you type', C.ink2) },
  ),
  'A greeting that updates on every keystroke',
)

const once = framesPicture(
  beats(
    { b: btn(), ...cap('a like button') },
    { h: hand, b: btn(C.ochreSoft, '♥ Liked'), ...cap('the click handler changes the button itself') },
    { h: null, b: btn(C.paper3, '♥ Liked'), ...cap('disabled: further clicks do nothing', C.ink2) },
  ),
  'A button that turns itself off after one click',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'When does the arrow function passed to addEventListener("click", …) run?',
    options: ['Straight away', 'Each time the button is clicked', 'Once, on the first click only'],
    answer: 1,
    explain: 'The browser keeps the function and calls it on every click.',
  },
  {
    kind: 'lines',
    prompt: 'This counter never updates on screen. Which line is wrong?',
    code: `let n = 0\nconst btn = document.querySelector("#add")\nbtn.addEventListener("click", () => {\n  n = n + 1\n  console.log(n)\n})`,
    lang: 'js',
    answer: 5,
    explain: 'console.log only writes to the console. Set the counter element’s textContent to show it on the page.',
  },
  {
    kind: 'choose',
    prompt: 'Which event fires on every keystroke in a text box?',
    options: ['click', 'input', 'submit'],
    answer: 1,
    explain: 'input fires on every change to the box’s value.',
  },
]

export const checks = { snippets: {}, practice, solutions: [] as string[] }

export default function Events() {
  const live = (js: string) => <PageLab html={HTML} initial={js} />
  return (
    <PictureLesson
      track="javascript"
      lesson="events"
      scenes={[
        {
          title: 'A like button',
          say: 'addEventListener gives an element a function to run when something happens to it.',
          code: S.click,
          beats: [
            { line: 2, note: 'A button and a counter.' },
            { line: 4, note: 'Hand the button a function.' },
            { line: 5, note: 'Click: it runs.' },
            { line: 4, note: 'Waiting again.' },
            { line: 6, note: 'Click: 2.' },
          ],
          picture: click,
          inside: live(S.click),
          insideLabel: 'The live page',
        },
        {
          title: 'Keep up with typing',
          say: 'The input event fires on every keystroke.',
          code: S.input,
          beats: [
            { line: 1, note: 'An empty name box.' },
            { line: 3, note: 'A.' },
            { line: 4, note: 'Ash.' },
            { line: 4, note: 'Asha.' },
          ],
          picture: typing,
          inside: live(S.input),
          insideLabel: 'The live page',
        },
        {
          title: 'Like once',
          say: 'A handler can change the very element that was clicked.',
          code: S.once,
          beats: [
            { line: 1, note: 'A button.' },
            { line: 3, note: 'Clicked: new text.' },
            { line: 4, note: 'And switched off.' },
          ],
          picture: once,
          inside: live(S.once),
          insideLabel: 'The live page',
        },
      ]}
      guesses={{
        0: { at: 3, q: 'Click once more. The counter shows…', options: ['2', '1', '0'], answer: 0 },
        1: { at: 2, q: 'One more letter: "Asha". The greeting?', options: ['Hi, Asha', 'Hi, Ash'], answer: 0 },
      }}
      examples={[
        { where: 'Search as you type', code: 'search.addEventListener("input", filterResults)' },
        { where: 'Add to cart', code: 'addBtn.addEventListener("click", () => cart.push(item))' },
        { where: 'Keyboard shortcuts', code: 'document.addEventListener("keydown", (e) => …)' },
      ]}
      lab={{ prompt: 'A like button and a name box. Make the button count, and greet as you type.', node: <PageLab html={HTML} initial={S.lab} /> }}
      remember={['el.addEventListener("click", fn) runs fn on every click.', '"input" fires on every keystroke.', 'Handlers can change any element, the clicked one too.']}
      practice={practice}
    />
  )
}
