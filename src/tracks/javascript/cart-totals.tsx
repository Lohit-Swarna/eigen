import { useEffect, useState } from 'react'
import { Aside, Try, type Step } from '../../components/ChapterShell'
import { Figure2D, Read } from '../../components/Figure2D'
import { TrackShell } from '../../components/TrackShell'
import { JsLab } from '../../components/js/JsLab'
import { CodeBlock } from '../../components/python/highlight'
import { indigo, ink, ink2, ink3, paper3, rule, vermilion } from '../../lib/palette'
import { prefersReducedMotion } from '../../lib/quality'

const CART = [
  { name: 'Notebook', price: 60, qty: 3, inStock: true },
  { name: 'Pen set', price: 120, qty: 1, inStock: true },
  { name: 'Backpack', price: 899, qty: 1, inStock: false },
  { name: 'Calculator', price: 650, qty: 1, inStock: true },
]

/** Items flow through map, filter and reduce, one stage at a time. */
function Pipeline({ stage }: { stage: 0 | 1 | 2 | 3 }) {
  const reduced = prefersReducedMotion()
  const [s, setS] = useState(reduced ? stage : Math.min(stage, 0))
  useEffect(() => {
    if (reduced) return setS(stage)
    setS(0)
    if (stage === 0) return
    const ids = [1, 2, 3].filter((k) => k <= stage).map((k) => window.setTimeout(() => setS(k as 1 | 2 | 3), k * 900))
    return () => ids.forEach((id) => window.clearTimeout(id))
  }, [stage, reduced])
  const cols = [60, 250, 440]
  const labels = ['cart', '.filter(inStock)', '.map(price × qty)']
  const kept = CART.filter((c) => c.inStock)
  const total = kept.reduce((a, c) => a + c.price * c.qty, 0)
  return (
    <svg viewBox="0 0 680 380" role="img" aria-label="A shopping cart filtered, mapped to line totals, and reduced to one total">
      {labels.map((l, i) => (
        <text key={l} x={cols[i]} y={30} fontSize={12} fill={i <= s ? ink : ink3} className="mono">
          {l}
        </text>
      ))}
      {CART.map((c, i) => {
        const out = !c.inStock && s >= 1
        const col = s >= 2 && c.inStock ? 2 : s >= 1 && c.inStock ? 1 : 0
        const row = col === 0 ? i : kept.indexOf(c)
        return (
          <g key={c.name} style={{ transform: `translate(${cols[col]}px, ${48 + row * 58}px)`, opacity: out ? 0.25 : 1, transition: 'transform .8s cubic-bezier(.2,.7,.2,1), opacity .5s' }}>
            <rect width={170} height={46} fill={col === 2 ? '#faf8f3' : paper3} stroke={out ? vermilion : col === 2 ? indigo : rule} strokeDasharray={out ? '3 3' : undefined} />
            {col < 2 ? (
              <>
                <text x={10} y={19} fontSize={13} fill={ink}>
                  {c.name}
                </text>
                <text x={10} y={36} fontSize={11} fill={ink2} className="mono">
                  ₹{c.price} × {c.qty}
                  {c.inStock ? '' : ' · out of stock'}
                </text>
              </>
            ) : (
              <text x={10} y={29} fontSize={16} fill={indigo} className="mono">
                {c.price * c.qty}
              </text>
            )}
          </g>
        )
      })}
      {s >= 3 && (
        <g className="fade">
          <text x={630} y={30} textAnchor="end" fontSize={12} fill={ink} className="mono">
            .reduce(add)
          </text>
          <path d="M612 70 v120 l8 8 l-8 8 v-8" fill="none" stroke={ink} />
          <text x={660} y={150} textAnchor="end" fontSize={26} fill={vermilion} className="mono">
            ₹{total}
          </text>
        </g>
      )}
    </svg>
  )
}

const code = {
  objects: `const cart = [\n  { name: "Notebook", price: 60, qty: 3, inStock: true },\n  { name: "Pen set", price: 120, qty: 1, inStock: true },\n  { name: "Backpack", price: 899, qty: 1, inStock: false },\n  { name: "Calculator", price: 650, qty: 1, inStock: true },\n];\nconsole.log(cart[0].name, cart.length);`,
  filter: `const available = cart.filter(item => item.inStock);`,
  map: `const lineTotals = available.map(item => item.price * item.qty);\n// [180, 120, 650]`,
  reduce: `const total = lineTotals.reduce((sum, x) => sum + x, 0);\n// 950`,
}

const lab = `const cart = [
  { name: "Notebook", price: 60, qty: 3, inStock: true },
  { name: "Pen set", price: 120, qty: 1, inStock: true },
  { name: "Backpack", price: 899, qty: 1, inStock: false },
  { name: "Calculator", price: 650, qty: 1, inStock: true },
];

const total = cart
  .filter(item => item.inStock)
  .map(item => item.price * item.qty)
  .reduce((sum, x) => sum + x, 0);

const delivery = total >= 999 ? 0 : 49;
console.log("items:", total, "delivery:", delivery, "pay:", total + delivery);
`

export default function CartTotals() {
  const steps: Step[] = [
    {
      title: 'A cart is a list of objects',
      caption: 'Four items, each with a name, price, quantity and stock flag',
      body: (
        <>
          <p>
            Every shopping site you’ve used runs JavaScript in your browser to keep the cart total up to date. The cart is an <strong>array</strong> of <strong>objects</strong>: each object holds one item’s details as named properties.
          </p>
          <CodeBlock code={code.objects} lang="js" />
          <p>
            <code>cart[0].name</code> reads the first item’s name. Arrays count from 0, like Python lists.
          </p>
        </>
      ),
    },
    {
      title: 'filter: keep what passes',
      caption: 'The backpack is out of stock',
      body: (
        <>
          <p>
            <code>filter</code> builds a new array of the items for which a test returns true. The test is a small arrow function: <code>item =&gt; item.inStock</code>.
          </p>
          <CodeBlock code={code.filter} lang="js" />
        </>
      ),
    },
    {
      title: 'map: transform each one',
      caption: 'Each item becomes its line total',
      body: (
        <>
          <p>
            <code>map</code> builds a new array the same length, with each item transformed. Here every item becomes <code>price × qty</code>.
          </p>
          <CodeBlock code={code.map} lang="js" />
        </>
      ),
    },
    {
      title: 'reduce: fold into one value',
      caption: 'Line totals added into one number',
      body: (
        <>
          <p>
            <code>reduce</code> walks the array carrying a running value. Start at 0, add each line total, and what’s left at the end is the cart total.
          </p>
          <CodeBlock code={code.reduce} lang="js" />
          <Aside>None of the three changes the original cart. Each returns something new, which is why they can be chained one after another.</Aside>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'The whole pipeline, with a delivery rule',
      body: (
        <>
          <p>The lab chains all three and adds a delivery charge for orders under ₹999. Put the backpack back in stock and see the delivery become free.</p>
          <Try>Add a 10% discount for orders over ₹1,500.</Try>
        </>
      ),
    },
  ]
  const stage = (active: number) =>
    active < 4 ? (
      <Figure2D read={<Read k="stage" v={['the cart', 'filter', 'map', 'reduce'][active]} />}>
        <Pipeline stage={active as 0 | 1 | 2 | 3} />
      </Figure2D>
    ) : (
      <JsLab initial={lab} />
    )
  return (
    <TrackShell
      track="javascript"
      lesson="cart-totals"
      steps={steps}
      stage={stage}
      hint="Scroll to run the pipeline"
      takeaways={[
        'An array of objects is JavaScript’s everyday table: one object per row, properties for columns.',
        'filter keeps items that pass a test; map transforms each item; reduce folds them into one value.',
        'Arrow functions like item => item.price are short functions written inline.',
        'These methods return new arrays and leave the original alone, so they chain cleanly.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this log?',
          code: `const xs = [4, 7, 10];\nconsole.log(xs.map(x => x * 2).filter(x => x > 10));`,
          lang: 'js',
          options: [<code>[8, 14, 20]</code>, <code>[14, 20]</code>, <code>[10]</code>],
          answer: 1,
          explain: 'map doubles to [8, 14, 20]; filter keeps those above 10.',
        },
        {
          kind: 'js',
          prompt: (
            <>
              Write <code>cartTotal(cart)</code> that returns the total of <code>price × qty</code> for items that are in stock.
            </>
          ),
          starter: `function cartTotal(cart) {\n  // filter, map, reduce\n  return 0;\n}\n`,
          tests: [
            { expr: 'cartTotal([{price: 60, qty: 3, inStock: true}, {price: 899, qty: 1, inStock: false}])', expect: '180' },
            { expr: 'cartTotal([])', expect: '0', label: 'an empty cart totals 0' },
            { expr: 'cartTotal([{price: 10, qty: 2, inStock: true}, {price: 5, qty: 4, inStock: true}])', expect: '40' },
          ],
          hint: <>Give reduce a starting value of 0, so an empty cart still works.</>,
        },
        {
          kind: 'js',
          prompt: (
            <>
              Write <code>names(cart)</code> that returns the names of the in-stock items, in capitals.
            </>
          ),
          starter: `function names(cart) {\n  return [];\n}\n`,
          tests: [{ expr: 'names([{name: "Pen", inStock: true}, {name: "Bag", inStock: false}, {name: "Ink", inStock: true}])', expect: '["PEN", "INK"]' }],
          hint: <><code>.filter(…).map(item =&gt; item.name.toUpperCase())</code></>,
        },
        {
          kind: 'lines',
          prompt: 'withTax should be the total with 18% tax on every price, but it comes out too small. Which line is to blame?',
          code: `const prices = [180, 120, 650];\nconst total = prices.reduce((sum, x) => sum + x);\nconst withTax = prices.reduce((sum, x) => sum + x * 1.18);\nconsole.log(total, withTax);`,
          lang: 'js',
          answer: 3,
          explain: 'With no starting value, reduce uses the first item as the start, so 180 never gets its tax. Give it 0 as the second argument.',
        },
      ]}
    />
  )
}
