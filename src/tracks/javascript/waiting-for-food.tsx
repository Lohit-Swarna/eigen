import { Aside, Try, type Step } from '../../components/ChapterShell'
import { StepThrough, type PreparedStep } from '../../components/StepThrough'
import { TrackShell } from '../../components/TrackShell'
import { JsLab } from '../../components/js/JsLab'
import { indigo, ink, ink2, ink3, ochre, paper3, rule, vermilion } from '../../lib/palette'

interface Lanes {
  stack: string[]
  waiting: string[]
  micro: string[]
  tasks: string[]
}

/** The event loop as four lanes: running now, waiting, and the two queues of ready callbacks. */
function LanesFig({ l }: { l: Lanes }) {
  const lanes: [string, string[], string][] = [
    ['Running now (one at a time)', l.stack, ink],
    ['Waiting (timers, network)', l.waiting, ochre],
    ['Ready: promise callbacks', l.micro, indigo],
    ['Ready: timer callbacks', l.tasks, vermilion],
  ]
  return (
    <svg viewBox="0 0 660 250" role="img" aria-label="Event loop lanes">
      {lanes.map(([name, items, c], i) => (
        <g key={name}>
          <text x={10} y={30 + i * 56} fontSize={12} fill={ink2}>
            {name}
          </text>
          <line x1={10} x2={650} y1={58 + i * 56} y2={58 + i * 56} stroke={rule} />
          {items.map((it, k) => (
            <g key={it} className="fade">
              <rect x={210 + k * 150} y={16 + i * 56} width={140} height={30} fill={i === 0 ? paper3 : '#faf8f3'} stroke={c} />
              <text x={220 + k * 150} y={36 + i * 56} fontSize={12} fill={ink} className="mono">
                {it}
              </text>
            </g>
          ))}
          {items.length === 0 && (
            <text x={210} y={36 + i * 56} fontSize={12} fill={ink3}>
              empty
            </text>
          )}
        </g>
      ))}
    </svg>
  )
}

const P1 = `console.log("order placed");
setTimeout(() => console.log("rider assigned"), 0);
Promise.resolve().then(() => console.log("payment confirmed"));
console.log("tracking screen open");`

const S1: (PreparedStep & { l: Lanes })[] = [
  { line: 1, note: 'Runs straight away', out: 'order placed', l: { stack: ['main program'], waiting: [], micro: [], tasks: [] } },
  { line: 2, note: 'The timer starts; its callback waits', out: 'order placed', l: { stack: ['main program'], waiting: ['timer, 0 ms'], micro: [], tasks: [] } },
  { line: 2, note: 'Even at 0 ms, the callback only joins the timer queue', out: 'order placed', l: { stack: ['main program'], waiting: [], micro: [], tasks: ['rider assigned'] } },
  { line: 3, note: 'The promise is already settled; its callback queues', out: 'order placed', l: { stack: ['main program'], waiting: [], micro: ['payment confirmed'], tasks: ['rider assigned'] } },
  { line: 4, note: 'The main program keeps going', out: 'order placed\ntracking screen open', l: { stack: ['main program'], waiting: [], micro: ['payment confirmed'], tasks: ['rider assigned'] } },
  { line: 3, note: 'Program done. Promise callbacks run first', out: 'order placed\ntracking screen open\npayment confirmed', l: { stack: ['payment confirmed'], waiting: [], micro: [], tasks: ['rider assigned'] } },
  { line: 2, note: 'Then the timer callback', out: 'order placed\ntracking screen open\npayment confirmed\nrider assigned', l: { stack: ['rider assigned'], waiting: [], micro: [], tasks: [] } },
]

const P0 = `function cook(dish) {
  const end = Date.now() + 2000;   // 2 seconds of busy work
  while (Date.now() < end) {}
  return dish + " ready";
}
console.log(cook("dosa"));
console.log("next customer");`

const S0: (PreparedStep & { l: Lanes })[] = [
  { line: 6, note: 'cook() starts; nothing else can run', out: '', l: { stack: ['main program', 'cook("dosa")'], waiting: [], micro: [], tasks: [] } },
  { line: 3, note: 'Busy for two seconds: the page would freeze', out: '', l: { stack: ['main program', 'cook("dosa")'], waiting: [], micro: [], tasks: [] } },
  { line: 6, note: 'Only now does the result come back', out: 'dosa ready', l: { stack: ['main program'], waiting: [], micro: [], tasks: [] } },
  { line: 7, note: 'The next customer waited the whole time', out: 'dosa ready\nnext customer', l: { stack: ['main program'], waiting: [], micro: [], tasks: [] } },
]

const LAB = `// A delivery that takes time, written with async and await.
const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));

async function deliver(dish) {
  console.log("cooking", dish);
  await wait(300);           // the kitchen works; we don't block
  console.log("on the way:", dish);
  await wait(300);
  return dish + " delivered";
}

const [a, b] = await Promise.all([deliver("biryani"), deliver("dosa")]);
console.log(a, "|", b);
`

export default function WaitingForFood() {
  const steps: Step[] = [
    {
      title: 'One cook, one stove',
      caption: 'Busy code blocks everything behind it',
      body: (
        <>
          <p>
            A food delivery app’s page runs JavaScript on a <strong>single thread</strong>: one thing at a time, like a kitchen with one cook. If the cook spends two minutes stirring one pot, every other order waits, and in a browser the page freezes.
          </p>
          <p>Step through: while <code>cook()</code> is busy, “next customer” can’t even be printed.</p>
        </>
      ),
    },
    {
      title: 'Don’t wait, get called back',
      caption: 'Timers and promises queue their callbacks',
      body: (
        <>
          <p>
            Real apps don’t stand and wait. They start something slow (a timer, a network request), hand over a <strong>callback</strong> to run when it’s done, and carry on. Finished callbacks join a queue; the <strong>event loop</strong> runs them once the current code is finished.
          </p>
          <p>Watch the lanes. Promise callbacks have their own queue, and it’s served before the timer queue, so “payment confirmed” prints before “rider assigned”, even with a 0 ms timer.</p>
          <Try>Click any line of the code to jump to that moment.</Try>
        </>
      ),
    },
    {
      title: 'async and await',
      caption: 'Waiting written as if it were in order',
      body: (
        <>
          <p>
            Chains of callbacks get hard to read. An <code>async</code> function can <code>await</code> a promise: the function pauses there, the thread goes off to do other work, and the function resumes when the promise settles.
          </p>
          <p>
            The code reads top to bottom like a recipe, while the kitchen stays free. <code>Promise.all</code> runs two deliveries at the same time and waits for both.
          </p>
          <Aside>await only pauses the async function it’s in. Everything else on the page keeps running.</Aside>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Two deliveries at once',
      body: <p>Run the lab and read the order of the lines. Then replace <code>Promise.all</code> with two awaits one after the other, and compare how the lines interleave.</p>,
    },
  ]
  const stage = (active: number) => {
    if (active === 0) return <StepThrough key="a" code={P0} steps={S0} lang="JavaScript" hl="js" draw={(i) => <LanesFig l={S0[i].l} />} />
    if (active === 1) return <StepThrough key="b" code={P1} steps={S1} lang="JavaScript" hl="js" draw={(i) => <LanesFig l={S1[i].l} />} />
    return <JsLab key={active} initial={LAB} />
  }
  return (
    <TrackShell
      track="javascript"
      lesson="waiting-for-food"
      steps={steps}
      stage={stage}
      hint="Step through, then run"
      takeaways={[
        'JavaScript in a page runs one thing at a time; long busy code freezes everything.',
        'Slow work is started and given a callback; finished callbacks wait in queues.',
        'The event loop runs queued callbacks after the current code ends: promise callbacks before timer callbacks.',
        'async functions can await a promise, pausing only themselves; Promise.all waits for several at once.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'In what order are the letters logged?',
          code: `setTimeout(() => console.log("A"), 0);\nPromise.resolve().then(() => console.log("B"));\nconsole.log("C");`,
          lang: 'js',
          options: ['A B C', 'C B A', 'C A B'],
          answer: 1,
          explain: 'C runs at once. Then the promise callback B, then the timer callback A.',
        },
        {
          kind: 'js',
          prompt: (
            <>
              Using the <code>price</code> helper (it answers after a short wait), write <code>async function orderTotal(items)</code> that returns the total price of all the items.
            </>
          ),
          starter: `const price = (item) => new Promise(r => setTimeout(() => r({ tea: 20, coffee: 35, vada: 15 }[item]), 20));\n\nasync function orderTotal(items) {\n  let total = 0;\n  // await each price\n  return total;\n}\n`,
          tests: [
            { expr: 'orderTotal(["tea", "coffee"])', expect: '55' },
            { expr: 'orderTotal(["vada", "vada", "tea"])', expect: '50' },
            { expr: 'orderTotal([])', expect: '0' },
          ],
          hint: (
            <>
              <code>for (const item of items) total += await price(item);</code>
            </>
          ),
        },
        {
          kind: 'lines',
          prompt: 'This logs “total: [object Promise]” instead of a number. Which line is wrong?',
          code: `async function getTotal() {\n  return 55;\n}\nconst t = getTotal();\nconsole.log("total: " + t);`,
          lang: 'js',
          answer: 4,
          explain: 'An async function always returns a promise. Inside another async function, write const t = await getTotal().',
        },
      ]}
    />
  )
}
