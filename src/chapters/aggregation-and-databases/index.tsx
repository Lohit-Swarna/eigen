import { useEffect, useState } from 'react'
import { Aside, ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { Figure2D, Read } from '../../components/Figure2D'
import { CodeBlock } from '../../components/python/highlight'
import { SqlLab } from '../../components/sql/SqlLab'
import { indigo, ink, ink2, ink3, paper3, sage, vermilion } from '../../lib/palette'
import { prefersReducedMotion } from '../../lib/quality'

const SETUP = `
CREATE TABLE sales (id INTEGER PRIMARY KEY, day TEXT, region TEXT, item TEXT, units INTEGER, price REAL);
INSERT INTO sales (day, region, item, units, price) VALUES
 ('Mon','North','tea',12,20),('Mon','South','coffee',18,35),('Mon','East','tea',7,20),
 ('Tue','North','coffee',9,35),('Tue','South','tea',22,20),('Tue','East','coffee',11,35),
 ('Wed','North','tea',15,20),('Wed','South','coffee',25,35),('Wed','East','juice',6,40),
 ('Thu','North','juice',4,40),('Thu','South','tea',19,20),('Thu','East','coffee',14,35),
 ('Fri','North','coffee',13,35),('Fri','South','juice',10,40),('Fri','East','tea',9,20);
CREATE TABLE regions (region TEXT PRIMARY KEY, manager TEXT, city TEXT);
INSERT INTO regions VALUES ('North','Priya','Delhi'),('South','Arjun','Chennai'),('East','Nila','Kolkata');
`

const Q = [
  `SELECT * FROM sales\nLIMIT 8;`,
  `SELECT day, item, units\nFROM sales\nWHERE region = 'South' AND units > 15;`,
  ``,
  `SELECT region,\n       SUM(units)         AS units,\n       ROUND(AVG(units), 1) AS average,\n       COUNT(*)           AS days\nFROM sales\nGROUP BY region\nORDER BY units DESC;`,
  `SELECT r.manager, r.city,\n       SUM(s.units * s.price) AS revenue\nFROM sales AS s\nJOIN regions AS r ON s.region = r.region\nGROUP BY r.manager, r.city\nORDER BY revenue DESC;`,
  `-- Which item sells the most units in each region?\nSELECT region, item, SUM(units) AS units\nFROM sales\nGROUP BY region, item\nORDER BY region, units DESC;`,
]

const ROWS: [string, number][] = [
  ['North', 12],
  ['South', 18],
  ['East', 7],
  ['North', 9],
  ['South', 22],
  ['East', 11],
  ['North', 15],
  ['South', 25],
]
const REG = ['North', 'South', 'East']
const RCOL = [indigo, vermilion, sage]
const FNS = ['SUM', 'AVG', 'COUNT'] as const

function GroupFig() {
  const reduced = prefersReducedMotion()
  const [phase, setPhase] = useState(reduced ? 3 : 0)
  useEffect(() => {
    if (reduced) return
    const id = window.setTimeout(() => setPhase((p) => (p + 1) % 6), phase === 0 ? 1400 : 1800)
    return () => window.clearTimeout(id)
  }, [phase, reduced])
  const grouped = phase >= 1
  const fn = FNS[Math.max(0, Math.min(2, phase - 2))]
  return (
    <svg viewBox="0 0 680 400" role="img" aria-label="Rows grouped by region, then each group reduced to one number">
      <text x={40} y={30} fontSize={12} fill={ink3} className="mono">
        REGION · UNITS
      </text>
      {ROWS.map(([r, u], i) => {
        const g = REG.indexOf(r)
        const k = ROWS.filter((q, j) => q[0] === r && j < i).length
        const t = grouped ? `translate(${40 + g * 210}px, ${70 + k * 34}px)` : `translate(40px, ${44 + i * 34}px)`
        return (
          <g key={i} style={{ transform: t, transition: `transform .9s cubic-bezier(.2,.7,.2,1) ${i * 30}ms` }}>
            <rect width={170} height={28} fill={grouped ? RCOL[g] : paper3} fillOpacity={grouped ? 0.12 : 0.7} stroke={grouped ? RCOL[g] : 'none'} />
            <text x={10} y={19} fontSize={13} fill={ink} className="mono">
              {r}
            </text>
            <text x={160} y={19} textAnchor="end" fontSize={13} fill={ink} className="mono">
              {u}
            </text>
          </g>
        )
      })}
      {phase >= 2 &&
        REG.map((r, g) => {
          const vals = ROWS.filter((q) => q[0] === r).map((q) => q[1])
          const v = fn === 'SUM' ? vals.reduce((a, b) => a + b, 0) : fn === 'AVG' ? Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10 : vals.length
          return (
            <g key={r + fn} className="fade">
              <line x1={40 + g * 210} x2={210 + g * 210} y1={190} y2={190} stroke={ink} />
              <text x={40 + g * 210} y={220} fontSize={13} fill={ink2} className="mono">
                {fn}(units)
              </text>
              <text x={210 + g * 210} y={220} textAnchor="end" fontSize={22} fill={RCOL[g]} className="mono">
                {v}
              </text>
            </g>
          )
        })}
      {phase >= 2 && (
        <text x={40} y={300} fontSize={16} fill={ink} className="serif fade" fontStyle="italic">
          GROUP BY region gathers the rows; {fn}() turns each group into one number.
        </text>
      )}
    </svg>
  )
}

const pandas = `import pandas as pd

sales = pd.read_csv("sales.csv")
summary = (sales.groupby("region")["units"]
                .agg(["sum", "mean", "count"])
                .sort_values("sum", ascending=False))
print(summary)`

export default function AggregationAndDatabases() {
  const steps: Step[] = [
    {
      title: 'Data that lives in a database',
      caption: 'The sales table, first eight rows',
      body: (
        <>
          <p>
            Most business data lives in a <strong>database</strong>: tables of rows and columns, kept by a program that many people and apps can query at once. The language for asking a database questions is <strong>SQL</strong>.
          </p>
          <p>
            The figure is a real SQLite database running in this page. <code>SELECT * FROM sales</code> means “every column of the sales table”.
          </p>
        </>
      ),
    },
    {
      title: 'Choosing rows and columns',
      caption: 'WHERE keeps only the rows you ask for',
      body: (
        <>
          <p>
            Name the columns you want after <code>SELECT</code>, and put conditions after <code>WHERE</code>. Here: the South region’s big days, more than 15 units.
          </p>
          <Try>Edit the query in the figure, say to the North region, and press Run.</Try>
        </>
      ),
    },
    {
      title: 'Aggregation: many rows to one number',
      caption: 'Group, then reduce with SUM, AVG or COUNT',
      body: (
        <>
          <p>
            <strong>Aggregation</strong> means combining many rows into a summary. First group the rows that share a value, here the region. Then reduce each group with a function: <code>SUM</code> adds, <code>AVG</code> averages, <code>COUNT</code> counts.
          </p>
          <p>It’s the same move as the café chart at the start of Book II, now with its proper name.</p>
        </>
      ),
    },
    {
      title: 'GROUP BY in SQL, groupby in pandas',
      caption: 'Totals, averages and counts per region',
      body: (
        <>
          <p>
            In SQL, <code>GROUP BY</code> does the grouping and the functions in <code>SELECT</code> do the reducing. pandas does exactly the same with <code>groupby</code> and <code>agg</code>:
          </p>
          <CodeBlock code={pandas} />
          <Aside>Use SQL to pull and summarise data where it lives; use pandas for the analysis that follows. Most projects use both.</Aside>
        </>
      ),
    },
    {
      title: 'Joining tables',
      caption: 'Sales joined to regions, revenue per manager',
      body: (
        <>
          <p>
            Databases split data into several tables so nothing is stored twice. The regions table holds each region’s manager and city once; the sales table only names the region.
          </p>
          <p>
            <code>JOIN … ON</code> matches rows from both tables, so one query can report revenue (units × price) by manager.
          </p>
        </>
      ),
    },
    {
      title: 'Your turn',
      caption: 'Ask the database your own question',
      body: (
        <>
          <p>The lab starts with a question: which item sells most in each region? Change it to ask your own, for example the revenue per day, or the busiest day for juice.</p>
          <p>The database resets each time you press Run, so you can’t break anything.</p>
        </>
      ),
    },
  ]
  const stage = (active: number) =>
    active === 2 ? (
      <Figure2D read={<Read k="aggregation" v="group, then reduce" />}>
        <GroupFig />
      </Figure2D>
    ) : (
      <SqlLab key={active} setup={SETUP} initial={Q[active]} autorun={active < 5} />
    )
  return (
    <ChapterShell
      id="aggregation-and-databases"
      steps={steps}
      stage={stage}
      hint="Edit a query and run it"
      takeaways={[
        'Databases keep data in tables; SQL asks them questions.',
        'SELECT picks columns, WHERE picks rows, ORDER BY sorts.',
        'Aggregation groups rows and reduces each group with SUM, AVG, COUNT and friends.',
        'GROUP BY in SQL and groupby in pandas do the same job.',
        'JOIN combines tables that share a key, such as a region name.',
      ]}
      checks={[
        {
          question: 'Which clause keeps only the rows that meet a condition?',
          options: [<code>GROUP BY</code>, <code>WHERE</code>, <code>ORDER BY</code>],
          answer: 1,
          explain: 'WHERE filters rows before any grouping happens.',
        },
        {
          question: (
            <>
              What does <code>COUNT(*)</code> return for each group?
            </>
          ),
          options: ['The sum of the values', 'The number of rows in the group', 'The largest value'],
          answer: 1,
          explain: 'COUNT counts rows; SUM adds values.',
        },
      ]}
      exercises={[
        <>Write a query for total revenue per day, highest first.</>,
        <>Write a query listing each manager with the number of different items their region sold.</>,
      ]}
    />
  )
}
