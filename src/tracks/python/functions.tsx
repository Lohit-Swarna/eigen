import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './functions.snapshots.json'
import snippets from './functions.snippets.json'

export default function Functions() {
  return (
    <PyLesson
      lesson="functions"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'define',
          title: 'Name a calculation once',
          caption: 'Each call gets its own frame',
          body: (
            <>
              <p>
                A billing app adds 18% GST to hundreds of prices. Instead of repeating the sum, write it once as a <strong>function</strong>: <code>def gst(price):</code> names it and its input; <code>return</code> hands the answer back.
              </p>
              <p>Each call opens a fresh frame in the figure, with its own <code>price</code> and <code>tax</code>, and closes it when it returns.</p>
              <Try>Step to line 2 during the second call and compare with the first.</Try>
            </>
          ),
        },
        {
          key: 'none',
          title: 'Printing is not returning',
          caption: 'A function with no return gives None',
          body: (
            <>
              <p>
                <code>greet</code> prints a greeting but returns nothing, so <code>result</code> is <code>None</code>, Python’s value for “nothing here”. Printing shows something to a person; returning hands a value to the rest of the program.
              </p>
              <Aside>If you need to use an answer later, return it. Print only for the person reading.</Aside>
            </>
          ),
        },
        {
          key: 'calls',
          title: 'Functions calling functions',
          caption: 'bill() calls subtotal(): frames stack up',
          body: (
            <>
              <p>
                Small functions combine into bigger ones. <code>bill</code> calls <code>subtotal</code>; while it runs, both frames are open, stacked. When <code>subtotal</code> returns, its frame disappears and <code>bill</code> carries on.
              </p>
            </>
          ),
        },
        {
          key: 'early',
          title: 'Returning early',
          caption: 'return ends the function at once',
          body: (
            <>
              <p>
                <code>return</code> ends the function immediately. Handling special cases first, children free and seniors half price, then returning the normal fare at the end keeps the logic flat and readable.
              </p>
            </>
          ),
        },
      ]}
      lab={{ caption: 'A loan EMI function', body: <p>The lab defines <code>emi()</code>, the monthly payment on a loan. Try a ₹5 lakh loan at 9% over 60 months.</p> }}
      takeaways={[
        'def names a block of code and its parameters; calling it runs the block in a fresh frame.',
        'return hands a value back and ends the function; without it, the function returns None.',
        'Printing shows something to a person; returning passes a value to the program.',
        'Functions can call other functions; handle special cases first and return early.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this print?',
          code: `def double(n):\n    print(n * 2)\n\nx = double(4)\nprint(x)`,
          options: ['8 then 8', '8 then None', 'None then 8'],
          answer: 1,
          explain: 'double prints 8 but returns nothing, so x is None.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>fahrenheit(c)</code> that converts Celsius to Fahrenheit (<code>c × 9 / 5 + 32</code>).
            </>
          ),
          starter: `def fahrenheit(c):\n    pass\n`,
          tests: [
            { expr: 'fahrenheit(0)', expect: '32.0' },
            { expr: 'fahrenheit(100)', expect: '212.0' },
            { expr: 'fahrenheit(37)', expect: '98.6' },
          ],
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>delivery_fee(total)</code>: free from ₹499 up, ₹25 from ₹199 up, ₹49 below that.
            </>
          ),
          starter: `def delivery_fee(total):\n    return 49\n`,
          tests: [
            { expr: 'delivery_fee(600)', expect: '0' },
            { expr: 'delivery_fee(499)', expect: '0' },
            { expr: 'delivery_fee(250)', expect: '25' },
            { expr: 'delivery_fee(100)', expect: '49' },
          ],
        },
      ]}
    />
  )
}
