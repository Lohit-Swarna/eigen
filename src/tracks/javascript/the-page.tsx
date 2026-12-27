import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { PageLab } from '../../components/js/PageLab'
import { cap } from './common'

const HTML = `<h1 id="title">Chai Point</h1>\n<p class="price">Masala chai: ₹30</p>\n<ul id="menu"><li>Chai</li><li>Coffee</li></ul>`
const S = {
  find: `const title = document.querySelector("#title")\ntitle.textContent = "Chai Point · Open"`,
  style: `const price = document.querySelector(".price")\nprice.classList.add("hot")\nprice.textContent = "Masala chai: ₹25 today"`,
  add: `const menu = document.querySelector("#menu")\nconst item = document.createElement("li")\nitem.textContent = "Samosa"\nmenu.append(item)`,
  lab: `// A café's page. Change the heading, add menu items, colour the price.\nconst menu = document.querySelector("#menu")\nfor (const name of ["Samosa", "Vada pav"]) {\n  const li = document.createElement("li")\n  li.textContent = name\n  menu.append(li)\n}`,
}
const node = (x: number, y: number, v: string, fill: string = C.paper, w = 120) => ({ k: 'crate' as const, x, y, value: v, w, h: 46, size: 14, fill })
const tree = {
  body: node(260, 30, 'body'),
  h1: node(60, 140, 'h1#title'),
  p: node(260, 140, 'p.price'),
  ul: node(460, 140, 'ul#menu'),
  l1: node(400, 250, 'li Chai', C.paper, 100),
  l2: node(510, 250, 'li Coffee', C.paper, 110),
  e1: { k: 'arrow' as const, x1: 300, y1: 78, x2: 120, y2: 138 },
  e2: { k: 'arrow' as const, x1: 320, y1: 78, x2: 320, y2: 138 },
  e3: { k: 'arrow' as const, x1: 340, y1: 78, x2: 520, y2: 138 },
  e4: { k: 'arrow' as const, x1: 500, y1: 188, x2: 450, y2: 248 },
  e5: { k: 'arrow' as const, x1: 530, y1: 188, x2: 565, y2: 248 },
}

const find = framesPicture(
  beats(
    { ...tree, ...cap('the page as a tree of boxes: the DOM') },
    { h1: { fill: C.blueSoft }, ...cap('querySelector("#title") finds the box with that id') },
    { h1: { value: '"Chai Point · Open"', w: 180, fill: C.sageSoft }, ...cap('change its text and the page changes at once', C.sage) },
  ),
  'A web page drawn as a tree; one box is found and changed',
)

const style = framesPicture(
  beats(
    { ...tree, ...cap('the same tree') },
    { p: { fill: C.blueSoft }, ...cap('".price" finds a box by its class') },
    { p: { fill: C.redSoft, value: '₹25 today' }, ...cap('add a class to restyle it; set new text', C.red) },
  ),
  'The price box is found by class and restyled',
)

const add = framesPicture(
  beats(
    { ...tree, ...cap('the menu list has two items') },
    { n: node(470, 330, 'li Samosa', C.ochreSoft, 110), ...cap('createElement makes a new box, not on the page yet') },
    { n: { x: 400, y: 320 }, e6: { k: 'arrow', x1: 480, y1: 188, x2: 450, y2: 318 }, ...cap('append hangs it under the list: now it shows', C.ochre) },
  ),
  'A new menu item is made and added to the list',
)

const practice: PracticeItem[] = [
  {
    kind: 'choose',
    prompt: 'Which finds the element with id="cart"?',
    options: ['document.querySelector("cart")', 'document.querySelector("#cart")', 'document.querySelector(".cart")'],
    answer: 1,
    explain: '# means id, . means class, and a bare word means a tag name like li.',
  },
  {
    kind: 'lines',
    prompt: 'This should add “Tea” to the menu, but nothing shows. Which line is missing its step?',
    code: `const menu = document.querySelector("#menu")\nconst li = document.createElement("li")\nli.textContent = "Tea"\nconsole.log(li)`,
    lang: 'js',
    answer: 4,
    explain: 'A new element only appears once it’s placed on the page: menu.append(li) instead of logging it.',
  },
  {
    kind: 'choose',
    prompt: 'After price.textContent = "₹25", when does the page show it?',
    options: ['After a reload', 'Straight away'],
    answer: 1,
    explain: 'The DOM is the live page. Changing it redraws the page immediately.',
  },
]

export const checks = { snippets: {}, practice, solutions: [] as string[] }

export default function ThePage() {
  const live = (js: string) => <PageLab html={HTML} initial={js} />
  return (
    <PictureLesson
      track="javascript"
      lesson="the-page"
      scenes={[
        {
          title: 'The page is a tree',
          say: 'The browser turns HTML into a tree of boxes. JavaScript can find any box and change it.',
          code: S.find,
          beats: [
            { line: 1, note: 'The page as boxes.' },
            { line: 1, note: 'Find the heading.' },
            { line: 2, note: 'Change its text.' },
          ],
          picture: find,
          inside: live(S.find),
          insideLabel: 'The live page',
        },
        {
          title: 'Restyle a box',
          say: 'Find boxes by class with ".name", then add classes to change their look.',
          code: S.style,
          beats: [
            { line: 1, note: 'The same tree.' },
            { line: 1, note: 'Find the price.' },
            { line: 2, note: 'Restyle and reword it.' },
          ],
          picture: style,
          inside: live(S.style),
          insideLabel: 'The live page',
        },
        {
          title: 'Add a box',
          say: 'createElement makes a box; append puts it on the page.',
          code: S.add,
          beats: [
            { line: 1, note: 'The menu.' },
            { line: 2, note: 'A new item, off the page.' },
            { line: 4, note: 'Hung under the list.' },
          ],
          picture: add,
          inside: live(S.add),
          insideLabel: 'The live page',
        },
      ]}
      guesses={{
        2: { at: 1, q: 'The new li exists. Is it on the page yet?', options: ['Not until it’s appended', 'Yes, straight away'], answer: 0 },
      }}
      examples={[
        { where: 'A cart badge', code: 'badge.textContent = cart.length' },
        { where: 'Dark mode', code: 'document.body.classList.toggle("dark")' },
        { where: 'Adding a chat message', code: 'list.append(messageElement)' },
      ]}
      lab={{ prompt: 'A café’s page. Change the heading, add menu items, colour the price.', node: <PageLab html={HTML} initial={S.lab} /> }}
      remember={['document.querySelector("#id" / ".class" / "tag") finds a box.', 'textContent and classList change it, live.', 'createElement + append adds new boxes.']}
      practice={practice}
    />
  )
}
