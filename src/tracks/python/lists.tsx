import { Aside, Try } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './lists.snapshots.json'
import snippets from './lists.snippets.json'

export default function Lists() {
  return (
    <PyLesson
      lesson="lists"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'index',
          title: 'A playlist is a list',
          caption: 'Positions count from 0; −1 is the last',
          body: (
            <>
              <p>
                A music app keeps your queue as a <strong>list</strong>: values in order, in square brackets. <code>playlist[0]</code> is the first song, <code>playlist[-1]</code> the last, and <code>len()</code> counts them.
              </p>
            </>
          ),
        },
        {
          key: 'change',
          title: 'Changing the queue',
          caption: 'append, insert, remove, pop',
          body: (
            <>
              <p>
                Lists can change in place. <code>append</code> adds to the end; <code>insert(1, …)</code> puts a song at position 1; <code>remove</code> deletes by value; <code>pop()</code> takes the last one off and hands it back.
              </p>
              <Try>Watch the list in the figure: it stays one object while its cells change.</Try>
            </>
          ),
        },
        {
          key: 'slice',
          title: 'Slices',
          caption: 'week[5:], week[:3], week[::2]',
          body: (
            <>
              <p>
                A slice takes part of a list and makes a new one. <code>week[5:]</code> is from position 5 to the end (the weekend); <code>week[:3]</code> the first three; <code>week[::2]</code> every second day.
              </p>
            </>
          ),
        },
        {
          key: 'sort',
          title: 'Sorting and summarising',
          caption: 'sorted() makes a copy; .sort() changes the list',
          body: (
            <>
              <p>
                <code>sorted(marks, reverse=True)</code> returns a new sorted list and leaves the old one alone. <code>marks.sort()</code> sorts the list itself and returns nothing. <code>max</code>, <code>min</code>, <code>sum</code> and <code>len</code> summarise a list in one call each.
              </p>
              <Aside>
                A classic mistake: <code>marks = marks.sort()</code>. sort returns None, so marks becomes None.
              </Aside>
            </>
          ),
        },
      ]}
      lab={{ caption: 'A to-do list', body: <p>Add tasks, finish one with pop, and print a numbered list. Try sorting the tasks alphabetically before printing.</p> }}
      takeaways={[
        'Lists keep values in order; positions start at 0, and −1 is the last item.',
        'append, insert, remove and pop change a list in place.',
        'Slices a[start:stop:step] make a new list.',
        'sorted() returns a new list; .sort() sorts in place and returns None.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does this print?',
          code: `q = ["a", "b", "c", "d"]\nprint(q[1:3], q[-2])`,
          options: [<code>['b', 'c'] c</code>, <code>['b', 'c', 'd'] c</code>, <code>['a', 'b'] d</code>],
          answer: 0,
          explain: 'q[1:3] takes positions 1 and 2; q[-2] is second from the end.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>top_three(marks)</code> that returns the three highest marks, highest first, without changing the original list.
            </>
          ),
          starter: `def top_three(marks):\n    return []\n`,
          tests: [
            { expr: 'top_three([72, 91, 64, 88, 55])', expect: '[91, 88, 72]' },
            { expr: 'top_three([5, 9])', expect: '[9, 5]' },
            { expr: '(lambda m: (top_three(m), m))([3, 1, 2])[1]', expect: '[3, 1, 2]', label: 'the original list is unchanged' },
          ],
          hint: <><code>sorted(marks, reverse=True)[:3]</code></>,
        },
        {
          kind: 'lines',
          prompt: 'After this runs, scores is None. Which line causes it?',
          code: `scores = [40, 90, 70]\nscores = scores.sort()\nprint(scores)`,
          answer: 2,
          explain: '.sort() sorts in place and returns None, which is then assigned to scores. Write scores.sort() on its own line.',
        },
      ]}
    />
  )
}
