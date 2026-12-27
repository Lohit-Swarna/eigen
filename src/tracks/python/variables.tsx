import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './variables.snapshots.json'
import snippets from './variables.snippets.json'

export default function Variables() {
  return (
    <PyLesson
      lesson="variables"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'bind',
          title: 'A name for a value',
          caption: 'seats points to 40, then to 37',
          body: (
            <>
              <p>
                A bus conductor keeps one number in their head: seats left. A program does the same with a <strong>variable</strong>, a name tied to a value. <code>seats = 40</code> creates the number 40 and ties the name <code>seats</code> to it.
              </p>
              <p>
                <code>seats = seats - 3</code> reads the right side first (40 − 3), then ties the name to the new value, 37. The <code>=</code> sign means “make this name refer to”, not “is equal to”.
              </p>
            </>
          ),
        },
        {
          key: 'many',
          title: 'Values have types',
          caption: 'Text, a decimal and True or False',
          body: (
            <>
              <p>
                Values come in <strong>types</strong>: <code>str</code> for text in quotes, <code>int</code> for whole numbers, <code>float</code> for decimals, and <code>bool</code> for <code>True</code> and <code>False</code>. The figure labels each value with its type.
              </p>
              <p>
                A name can be tied to any type, and you can set several at once: <code>city, temp = "Shimla", 12.0</code>.
              </p>
              <Aside>
                Names can use letters, digits and underscores, but can’t start with a digit. Python style is lower case with underscores: <code>seats_left</code>, not <code>SeatsLeft</code>.
              </Aside>
            </>
          ),
        },
        {
          key: 'swap',
          title: 'Swapping two values',
          caption: 'Both sides are read before either is changed',
          body: (
            <>
              <p>
                <code>left, right = right, left</code> swaps two values in one line. Python reads everything on the right first, then ties the names on the left. No temporary variable needed.
              </p>
              <Try>Step to line 3 and watch both arrows move at once.</Try>
            </>
          ),
        },
        {
          key: 'shared',
          title: 'Two names, one list',
          caption: 'b = a shares; a[:] copies',
          body: (
            <>
              <p>
                For numbers and text this never matters, but lists can be changed in place. <code>b = a</code> doesn’t copy the list; it ties a second name to the <em>same</em> list. Change it through <code>b</code> and <code>a</code> sees it too.
              </p>
              <p>
                <code>a[:]</code> makes a real copy, so changes to <code>c</code> stay in <code>c</code>.
              </p>
            </>
          ),
        },
      ]}
      lab={{ caption: 'A bus ticket counter', body: <p>Change the bookings and the number of seats, and add a third booking. What happens if bookings go past the seats?</p> }}
      takeaways={[
        'A variable is a name tied to a value; = ties it, reading the right side first.',
        'Basic types: str (text), int (whole numbers), float (decimals), bool (True or False).',
        'Names use letters, digits and underscores, start with a letter or underscore, and are lower_case by convention.',
        'a, b = b, a swaps two values.',
        'b = a makes two names for one list; a[:] makes a copy.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this print?',
          code: `x = 5\ny = x\nx = x + 1\nprint(x, y)`,
          options: ['6 6', '6 5', '5 5'],
          answer: 1,
          explain: 'y was tied to 5. Making x refer to 6 doesn’t change what y refers to.',
        },
        {
          kind: 'lines',
          prompt: 'One of these lines isn’t valid Python. Which?',
          code: `first_place = "Asha"\nsecond_place = "Ravi"\n3rd_place = "Meera"\nprint(first_place)`,
          answer: 3,
          explain: 'Names can’t start with a digit. third_place would work.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              <code>morning</code> and <code>evening</code> hold two shift names in the wrong order. Swap them, so the program prints <code>early late</code>.
            </>
          ),
          starter: `morning = "late"\nevening = "early"\n# swap them here\nprint(morning, evening)\n`,
          tests: [{ stdout: 'early late', label: 'prints early late' }],
          hint: <><code>morning, evening = evening, morning</code></>,
        },
      ]}
    />
  )
}
