import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'

/** A pretend server, so the lesson works offline: it answers like fetch() does. */
const SERVER = `// a pretend weather server that answers like fetch() would\nconst fetch = (url) => new Promise((done) => setTimeout(() => done({\n  ok: !url.includes("mars"),\n  status: url.includes("mars") ? 404 : 200,\n  json: async () => ({ city: url.split("=")[1], temp: 31, sky: "humid" }),\n}), 200))\n\n`
const S = {
  json: `const order = { item: "dosa", qty: 2, paid: true }\nconst text = JSON.stringify(order)\nconsole.log(text)\nconst back = JSON.parse(text)\nconsole.log(back.qty + 1)`,
  fetch: SERVER + `const res = await fetch("https://weather.example/today?city=Chennai")\nconst data = await res.json()\nconsole.log(\`\${data.city}: \${data.temp}°C, \${data.sky}\`)`,
  check: SERVER + `const res = await fetch("https://weather.example/today?city=mars")\nif (!res.ok) {\n  console.log("Couldn't load the weather:", res.status)\n} else {\n  console.log(await res.json())\n}`,
  lab: SERVER + `// Ask the pretend server about any city, and handle a failure.\nfor (const city of ["Pune", "mars"]) {\n  const res = await fetch("https://weather.example/today?city=" + city)\n  console.log(city, res.ok ? (await res.json()).temp + "°C" : "error " + res.status)\n}`,
}
const box = (id: string, x: number, y: number, v: string, kind: string, fill: string, w = 200) => ({ [id]: { k: 'crate' as const, x, y, value: v, kind, w, h: 70, size: 13, fill } })

const json = framesPicture(
  beats(
    { ...box('o', 30, 140, 'item · qty · paid', 'a JavaScript object', C.blueSoft, 170), ...cap('an object lives in your program') },
    { ...box('t', 230, 140, '{"item":"dosa","qty":2,"paid":true}', 'JSON text', C.paper, 380), ...cap('JSON.stringify flattens it into text to send or save') },
    { ...box('b', 230, 260, 'item · qty · paid', 'JSON.parse: an object again', C.sageSoft, 220), ...cap('JSON.parse rebuilds the object at the other end', C.sage) },
  ),
  'An object turned into JSON text and back',
)

const fetchPic = framesPicture(
  beats(
    { ...box('app', 30, 150, 'weather app', '', C.paper, 160), ...box('srv', 450, 150, 'server', 'far away', C.paper, 160), ...cap('your page and a server') },
    { q: { k: 'token', x: 200, y: 140, r: 18, label: '?', fill: C.ochreSoft }, ...cap('fetch sends a request; await waits for the reply') },
    { q: { x: 440 }, ...cap('the server looks it up…') },
    { q: null, a: { k: 'crate', x: 230, y: 250, value: '{"city":"Chennai","temp":31}', kind: 'res.json()', w: 230, h: 56, size: 12, fill: C.sageSoft }, ...cap('…and sends JSON back; res.json() turns it into an object', C.sage) },
    { out: { k: 'bubble', x: 110, y: 120, text: 'Chennai: 31°C, humid' }, ...cap('', C.ink2) },
  ),
  'A weather request travelling to a server and back',
)

const check = framesPicture(
  beats(
    { ...box('app', 30, 150, 'weather app', '', C.paper, 160), ...box('srv', 450, 150, 'server', '', C.paper, 160), ...cap('asking about a city that doesn’t exist') },
    { r: { k: 'crate', x: 230, y: 260, value: '404', kind: 'res.status', w: 150, h: 56, size: 22, fill: C.redSoft }, ...cap('a reply still arrives, but res.ok is false') },
    { out: { k: 'bubble', x: 110, y: 120, text: "Couldn't load the weather" }, ...cap('check res.ok before reading the data', C.red) },
  ),
  'A failed request is checked before use',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        <code>text</code> holds JSON for a cart. Make <code>count</code> the number of items in it.
      </>
    ),
    starter: `const text = '{"items":["pen","ink","paper"]}'\nconst count = \n`,
    tests: [{ expr: 'count', expect: '3' }],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Make <code>saved</code> the JSON text of <code>{'{ theme: "dark" }'}</code>.
      </>
    ),
    starter: `const saved = \n`,
    tests: [{ expr: 'saved', expect: '\'{"theme":"dark"}\'' }],
  },
  {
    kind: 'lines',
    prompt: 'This logs a Promise instead of the weather. Which line needs an await?',
    code: `const res = await fetch(url)\nconst data = res.json()\nconsole.log(data.temp)`,
    lang: 'js',
    answer: 2,
    explain: 'res.json() also returns a promise: const data = await res.json().',
  },
]

export const checks = { snippets: S, practice, solutions: [`const text = '{"items":["pen","ink","paper"]}'\nconst count = JSON.parse(text).items.length`, `const saved = JSON.stringify({ theme: "dark" })`] }

export default function JsonAndFetch() {
  return (
    <PictureLesson
      track="javascript"
      lesson="json-and-fetch"
      scenes={[
        {
          title: 'Objects as text',
          say: 'JSON is how data travels: stringify turns an object into text, parse turns it back.',
          code: S.json,
          beats: [
            { line: 1, note: 'An order.' },
            { line: 2, note: 'As JSON text.' },
            { line: 4, note: 'Back to an object.' },
          ],
          picture: json,
          inside: runIt(S.json),
          insideLabel: 'Run it',
        },
        {
          title: 'Ask a server',
          say: 'fetch sends a request; await res.json() reads the reply as an object.',
          code: S.fetch,
          beats: [
            { line: 9, note: 'Page and server.' },
            { line: 9, note: 'Send the request.' },
            { line: 9, note: 'The server works.' },
            { line: 10, note: 'JSON comes back.' },
            { line: 11, note: 'Show it.' },
          ],
          picture: fetchPic,
          inside: runIt(S.fetch),
          insideLabel: 'Run it',
        },
        {
          title: 'When it fails',
          say: 'Servers can say no. Check res.ok before using the data.',
          code: S.check,
          beats: [
            { line: 9, note: 'A bad request.' },
            { line: 10, note: 'res.ok is false: 404.' },
            { line: 11, note: 'Tell the user.' },
          ],
          picture: check,
          inside: runIt(S.check),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'JSON.parse(text).qty + 1 gives…', options: ['3', '"21"'], answer: 0 },
        2: { at: 0, q: 'There’s no city called mars. Does fetch throw an error?', options: ['No, it replies with ok: false', 'Yes, it crashes'], answer: 0 },
      }}
      examples={[
        { where: 'Saving to the browser', code: 'localStorage.setItem("cart", JSON.stringify(cart))' },
        { where: 'Loading products', code: 'const products = await (await fetch("/api/products")).json()' },
        { where: 'Sending a form', code: 'fetch("/api/order", { method: "POST", body: JSON.stringify(order) })' },
      ]}
      lab={{ prompt: 'Ask the pretend weather server about any city, and handle a failure.', node: <JsLab initial={S.lab} /> }}
      remember={['JSON.stringify: object → text. JSON.parse: text → object.', 'const res = await fetch(url); const data = await res.json()', 'Check res.ok before trusting the reply.']}
      practice={practice}
    />
  )
}
