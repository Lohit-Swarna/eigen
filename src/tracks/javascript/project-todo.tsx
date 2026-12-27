import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { PageLab } from '../../components/js/PageLab'
import { cap, runIt } from './common'

const HTML = `<h2>My day</h2>\n<form id="add"><input id="text" placeholder="Add a task"> <button>Add</button></form>\n<ul id="list"></ul>\n<p id="left"></p>`
const S = {
  state: `let todos = [\n  { text: "Pay rent", done: false },\n  { text: "Call home", done: true },\n]\nconst add = (text) => { todos = [...todos, { text, done: false }] }\nconst toggle = (i) => { todos = todos.map((t, k) => (k === i ? { ...t, done: !t.done } : t)) }\nadd("Buy milk")\ntoggle(0)\nconsole.log(todos.filter((t) => !t.done).length, "left")`,
  render: `const todos = [{ text: "Pay rent", done: true }, { text: "Buy milk", done: false }]\nconst html = todos\n  .map((t) => \`<li class="\${t.done ? "done" : ""}">\${t.text}</li>\`)\n  .join("")\nconsole.log(html)`,
  app: `let todos = [{ text: "Pay rent", done: false }]\ntry { todos = JSON.parse(localStorage.getItem("todos")) ?? todos } catch {}\nconst list = document.querySelector("#list")\nconst left = document.querySelector("#left")\n\nfunction render() {\n  list.innerHTML = ""\n  todos.forEach((t, i) => {\n    const li = document.createElement("li")\n    li.textContent = t.text\n    li.className = t.done ? "done" : ""\n    li.onclick = () => { todos[i].done = !t.done; save() }\n    list.append(li)\n  })\n  left.textContent = todos.filter((t) => !t.done).length + " left"\n}\nfunction save() {\n  try { localStorage.setItem("todos", JSON.stringify(todos)) } catch {}\n  render()\n}\ndocument.querySelector("#add").onsubmit = (e) => {\n  e.preventDefault()\n  const input = document.querySelector("#text")\n  if (input.value.trim()) todos.push({ text: input.value.trim(), done: false })\n  input.value = ""\n  save()\n}\nrender()`,
}
const row = (i: number, text: string, done: boolean) => ({ [`t${i}`]: { k: 'crate' as const, x: 160, y: 60 + i * 70, value: (done ? '✓ ' : '○ ') + text, w: 320, h: 54, size: 17, fill: done ? C.paper3 : C.paper } })

const state = framesPicture(
  beats(
    { ...row(0, 'Pay rent', false), ...row(1, 'Call home', true), ...cap('the app’s data: an array of tasks') },
    { ...row(2, 'Buy milk', false), t2: { k: 'crate', x: 160, y: 200, value: '○ Buy milk', w: 320, h: 54, size: 17, fill: C.sageSoft }, ...cap('add makes a new array with one more task') },
    { t0: { value: '✓ Pay rent', fill: C.paper3 }, t2: { fill: C.paper }, ...cap('toggle flips one task’s done') },
    { left: { k: 'bubble', x: 320, y: 320, text: '1 left' }, ...cap('everything on screen comes from this data', C.ink2) },
  ),
  'A to-do list as data: tasks added and ticked',
)

const render = framesPicture(
  beats(
    { a: { k: 'crate', x: 40, y: 140, value: 'tasks', kind: 'data', w: 140, h: 80, size: 20, fill: C.blueSoft }, ...cap('data in') },
    { f: { k: 'crate', x: 250, y: 140, value: 'render()', kind: 'map → <li>', w: 140, h: 80, size: 18, fill: C.ochreSoft }, l1: { k: 'arrow', x1: 185, y1: 180, x2: 245, y2: 180 }, ...cap('render turns data into page boxes') },
    { p: { k: 'crate', x: 460, y: 120, value: '✓ Pay rent / ○ Buy milk', kind: 'the page', w: 160, h: 120, size: 13, fill: C.paper }, l2: { k: 'arrow', x1: 395, y1: 180, x2: 455, y2: 180 }, ...cap('change data, render again: the page follows', C.ink2) },
  ),
  'Data flows through a render function to the page',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>remaining(todos)</code> that returns how many tasks are not done.
      </>
    ),
    starter: `function remaining(todos) {\n  \n}\n`,
    tests: [
      { expr: 'remaining([{ done: true }, { done: false }, { done: false }])', expect: '2' },
      { expr: 'remaining([])', expect: '0' },
    ],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>clearDone(todos)</code> that returns a new array without the finished tasks.
      </>
    ),
    starter: `function clearDone(todos) {\n  \n}\n`,
    tests: [{ expr: 'clearDone([{ text: "a", done: true }, { text: "b", done: false }])', expect: '[{ text: "b", done: false }]' }],
  },
  {
    kind: 'choose',
    prompt: 'Why keep the tasks in an array and render the page from it, instead of editing the page directly?',
    options: ['It’s faster', 'One source of truth: save, count and redraw all come from the same data', 'Browsers require it'],
    answer: 1,
    explain: 'With the data in one place, saving it, counting it and redrawing the page can never disagree.',
  },
]

export const checks = {
  snippets: { state: S.state, render: S.render },
  practice,
  solutions: [`const remaining = (t) => t.filter((x) => !x.done).length`, `const clearDone = (t) => t.filter((x) => !x.done)`],
}

export default function ProjectTodo() {
  return (
    <PictureLesson
      track="javascript"
      lesson="project-todo"
      scenes={[
        {
          title: 'The data first',
          say: 'An app is data plus a picture of it. Start with the data.',
          code: S.state,
          beats: [
            { line: 1, note: 'Two tasks.' },
            { line: 7, note: 'Add one.' },
            { line: 8, note: 'Tick the first.' },
            { line: 9, note: 'One left.' },
          ],
          picture: state,
          inside: runIt(S.state),
          insideLabel: 'Run it',
        },
        {
          title: 'Draw it',
          say: 'A render function turns the data into page boxes. Change data, render again.',
          code: S.render,
          beats: [
            { line: 1, note: 'The data.' },
            { line: 3, note: 'Each task becomes an <li>.' },
            { line: 5, note: 'The page.' },
          ],
          picture: render,
          inside: runIt(S.render),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{ 0: { at: 2, q: 'After ticking Pay rent, how many tasks are left?', options: ['1', '2', '3'], answer: 0 } }}
      examples={[
        { where: 'How React apps work', code: 'state → render → page' },
        { where: 'Remembering between visits', code: 'localStorage.setItem("todos", JSON.stringify(todos))' },
        { where: 'Counting what’s left', code: 'todos.filter((t) => !t.done).length' },
      ]}
      lab={{ prompt: 'The whole to-do app, live. Add tasks, click to tick them, and change the code.', node: <PageLab html={HTML} initial={S.app} /> }}
      remember={['Keep the data in one place.', 'render() draws the page from the data.', 'Events change the data, then render again.']}
      practice={practice}
    />
  )
}
