import { useEffect, useState } from 'react'
import { Aside, Try, type Step } from '../../components/ChapterShell'
import { Figure2D, Read } from '../../components/Figure2D'
import { TrackShell } from '../../components/TrackShell'
import { SqlLab } from '../../components/sql/SqlLab'
import { indigo, ink, ink2, ink3, paper3, rule, vermilion } from '../../lib/palette'
import { prefersReducedMotion } from '../../lib/quality'
import { DELIVERY } from './delivery'

const CUST = [
  [1, 'Asha'],
  [2, 'Ravi'],
  [3, 'Meera'],
  [4, 'Dev'],
  [5, 'Sara'],
] as const
const ORD = [
  [101, 1, 240],
  [102, 2, 410],
  [103, 1, 380],
  [104, 3, 520],
  [105, 2, 190],
  [106, 1, 610],
  [107, 4, 450],
  [108, 2, 400],
] as const

function JoinFig({ left }: { left: boolean }) {
  const reduced = prefersReducedMotion()
  const [k, setK] = useState(reduced ? ORD.length : 0)
  useEffect(() => {
    if (reduced) return
    const id = window.setTimeout(() => setK((v) => (v >= ORD.length + 3 ? 0 : v + 1)), k >= ORD.length ? 1400 : 550)
    return () => window.clearTimeout(id)
  }, [k, reduced])
  const oy = (i: number) => 60 + i * 34
  const cy = (id: number) => 80 + (id - 1) * 48
  return (
    <svg viewBox="0 0 660 380" role="img" aria-label="Orders matched to customers by customer id">
      <text x={40} y={36} fontSize={12} fill={ink3} className="mono">
        ORDERS · id, customer_id, amount
      </text>
      <text x={440} y={36} fontSize={12} fill={ink3} className="mono">
        CUSTOMERS · id, name
      </text>
      {ORD.map(([id, c, amt], i) => (
        <g key={id}>
          <rect x={40} y={oy(i)} width={200} height={28} fill={i < k ? '#faf8f3' : paper3} stroke={i < k ? indigo : rule} />
          <text x={50} y={oy(i) + 19} fontSize={13} fill={ink} className="mono">
            {id}
          </text>
          <text x={130} y={oy(i) + 19} fontSize={13} fill={i < k ? indigo : ink} className="mono" fontWeight={i < k ? 600 : 400}>
            {c}
          </text>
          <text x={230} y={oy(i) + 19} textAnchor="end" fontSize={13} fill={ink2} className="mono">
            {amt}
          </text>
          {i < k && <path d={`M240 ${oy(i) + 14} C 340 ${oy(i) + 14}, 340 ${cy(c) + 14}, 440 ${cy(c) + 14}`} fill="none" stroke={indigo} strokeOpacity={0.6} className="draw" style={{ ['--len' as string]: 260 }} />}
        </g>
      ))}
      {CUST.map(([id, n]) => {
        const has = ORD.some((o) => o[1] === id)
        const shown = k >= ORD.length
        return (
          <g key={id}>
            <rect x={440} y={cy(id)} width={180} height={28} fill="#faf8f3" stroke={!has && shown ? (left ? vermilion : rule) : ink} strokeDasharray={!has && shown && !left ? '3 3' : undefined} />
            <text x={450} y={cy(id) + 19} fontSize={13} fill={ink} className="mono">
              {id}
            </text>
            <text x={490} y={cy(id) + 19} fontSize={13} fill={!has && shown && !left ? ink3 : ink}>
              {n}
            </text>
            {!has && shown && (
              <text x={628} y={cy(id) + 19} fontSize={11} fill={left ? vermilion : ink3} className="fade">
                {left ? 'kept, amount NULL' : 'no orders: left out'}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

const Q = [
  ``,
  `SELECT o.id, c.name, o.amount\nFROM orders AS o\nJOIN customers AS c ON o.customer_id = c.id;`,
  `SELECT c.name, o.id AS order_id, o.amount\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\nORDER BY c.name;`,
  `SELECT r.name AS restaurant,\n       COUNT(*) AS orders,\n       SUM(o.amount) AS takings\nFROM orders AS o\nJOIN restaurants AS r ON o.restaurant_id = r.id\nGROUP BY r.name\nORDER BY takings DESC;`,
  `-- Which area spends the most?\nSELECT c.area, SUM(o.amount) AS spent\nFROM orders AS o\nJOIN customers AS c ON o.customer_id = c.id\nGROUP BY c.area\nORDER BY spent DESC;`,
]

export default function JoiningOrders() {
  const steps: Step[] = [
    {
      title: 'Why the data is split',
      caption: 'Each order points to its customer by id',
      body: (
        <>
          <p>
            A food delivery app stores customers in one table and orders in another. Each order carries only the customer’s <code>id</code>, not their name and address, so a change of address is made once, not on every past order.
          </p>
          <p>
            Reading an order means following that id to the customer. In SQL, that’s a <strong>join</strong>. Watch each order find its customer by matching ids.
          </p>
        </>
      ),
    },
    {
      title: 'JOIN: matching rows',
      caption: 'Orders with names attached',
      body: (
        <>
          <p>
            <code>JOIN customers AS c ON o.customer_id = c.id</code> pairs each order with the customer whose id matches. The short names <code>o</code> and <code>c</code> save typing and make clear which table a column comes from.
          </p>
          <Try>Add c.area to the SELECT list and run it.</Try>
        </>
      ),
    },
    {
      title: 'LEFT JOIN: keeping everyone',
      caption: 'Customers with no orders stay, with NULLs',
      body: (
        <>
          <p>
            A plain join drops customers who never ordered, like Sara. A <code>LEFT JOIN</code> keeps every row of the left table and fills the missing side with <code>NULL</code>, which means “no value”.
          </p>
          <p>That’s how the app finds customers who signed up but never ordered, to send them a welcome offer.</p>
        </>
      ),
    },
    {
      title: 'Join, then group',
      caption: 'Orders and takings per restaurant',
      body: (
        <>
          <p>
            Joins and grouping combine naturally: join orders to restaurants to get names, then <code>GROUP BY</code> the name and add up each restaurant’s takings.
          </p>
          <Aside>The join happens first, then the grouping, then the sorting: the same order you’d do it by hand.</Aside>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Spending by area',
      body: <p>The lab finds which area spends the most. Change it to find each customer’s biggest single order, or the most popular restaurant in Adyar.</p>,
    },
  ]
  const stage = (active: number) =>
    active === 0 ? (
      <Figure2D read={<Read k="join key" v="orders.customer_id = customers.id" />}>
        <JoinFig left={false} />
      </Figure2D>
    ) : active === 2 ? (
      <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', height: '100%' }}>
        <Figure2D read={<Read k="LEFT JOIN" v="every customer kept" tone="signal" />}>
          <JoinFig left />
        </Figure2D>
        <SqlLab setup={DELIVERY} initial={Q[2]} autorun />
      </div>
    ) : (
      <SqlLab key={active} setup={DELIVERY} initial={Q[active]} autorun={active < 4} />
    )
  return (
    <TrackShell
      track="sql"
      lesson="joining-orders"
      steps={steps}
      stage={stage}
      hint="Edit a query and run it"
      takeaways={[
        'Databases split data into tables linked by ids, so each fact is stored once.',
        'JOIN … ON pairs rows whose keys match; rows with no match are dropped.',
        'LEFT JOIN keeps every row of the left table and fills missing values with NULL.',
        'Joins run before GROUP BY, so you can group by columns from either table.',
      ]}
      practice={[
        {
          kind: 'sql',
          prompt: 'List each order’s id with the name of the restaurant it came from.',
          setup: DELIVERY,
          starter: `SELECT o.id, r.name\nFROM orders AS o\n`,
          expected: `SELECT o.id, r.name FROM orders AS o JOIN restaurants AS r ON o.restaurant_id = r.id;`,
          hint: <><code>JOIN restaurants AS r ON o.restaurant_id = r.id</code></>,
        },
        {
          kind: 'sql',
          prompt: 'Find the names of customers who have never placed an order.',
          setup: DELIVERY,
          starter: `SELECT c.name\nFROM customers AS c\nLEFT JOIN orders AS o ON o.customer_id = c.id\n`,
          expected: `SELECT c.name FROM customers c LEFT JOIN orders o ON o.customer_id = c.id WHERE o.id IS NULL;`,
          hint: <>After a LEFT JOIN, customers with no orders have <code>o.id IS NULL</code>. (Use IS NULL, not = NULL.)</>,
        },
        {
          kind: 'sql',
          prompt: 'Show each customer’s name and their total spend, biggest spender first. Leave out customers with no orders.',
          setup: DELIVERY,
          starter: `SELECT c.name, SUM(o.amount) AS total\nFROM orders AS o\n`,
          expected: `SELECT c.name, SUM(o.amount) FROM orders o JOIN customers c ON o.customer_id = c.id GROUP BY c.name ORDER BY SUM(o.amount) DESC;`,
          ordered: true,
        },
        {
          kind: 'choose',
          prompt: 'The orders table has 8 rows and every order has a matching customer. How many rows does a plain JOIN of orders to customers return?',
          options: ['5, one per customer', '8, one per order', '40, every pair'],
          answer: 1,
          explain: 'Each order matches exactly one customer, so there is one row per order.',
        },
      ]}
    />
  )
}
