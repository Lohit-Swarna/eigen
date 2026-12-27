import { Aside } from '../../components/ChapterShell'
import { PyLesson } from '../../components/PyLesson'
import snapshots from './tuples-and-sets.snapshots.json'
import snippets from './tuples-and-sets.snippets.json'

export default function TuplesAndSets() {
  return (
    <PyLesson
      lesson="tuples-and-sets"
      snippets={snippets}
      snapshots={snapshots}
      scenes={[
        {
          key: 'tuple',
          title: 'A tuple is a fixed record',
          caption: 'A map location: latitude and longitude',
          body: (
            <>
              <p>
                A maps app stores a location as two numbers that always go together. A <strong>tuple</strong>, written in round brackets, holds such a record. Unlike a list, it can’t be changed once made, which is exactly right for a fixed point on Earth.
              </p>
              <p>
                <code>lat, lon = point</code> unpacks it into two names.
              </p>
            </>
          ),
        },
        {
          key: 'return',
          title: 'Returning two answers',
          caption: 'A function hands back a tuple',
          body: (
            <>
              <p>
                <code>return min(values), max(values)</code> returns a tuple of two values, and the caller unpacks them. It’s how Python functions return more than one thing.
              </p>
            </>
          ),
        },
        {
          key: 'set',
          title: 'A set keeps one of each',
          caption: 'Adding asha again changes nothing',
          body: (
            <>
              <p>
                A website counts its visitors. A <strong>set</strong>, written in curly brackets, holds each value at most once, so adding a returning visitor changes nothing. Sets also answer <code>"ravi" in visitors</code> very quickly, even with millions of items.
              </p>
              <Aside>
                Sets have no order and no positions. An empty set is written <code>set()</code>; <code>{'{}'}</code> is an empty dictionary.
              </Aside>
            </>
          ),
        },
        {
          key: 'ops',
          title: 'Comparing groups',
          caption: '& both, | either, − only one',
          body: (
            <>
              <p>
                Two clubs, two sets of members. <code>&amp;</code> gives those in both, <code>|</code> those in either, <code>-</code> those in the first but not the second. These are the Venn diagrams from school maths, in one character each.
              </p>
            </>
          ),
        },
      ]}
      lab={{ caption: 'Who came on both days?', body: <p>The lab turns two attendance lists into sets and finds who came both days. Find who came only on Tuesday.</p> }}
      takeaways={[
        'A tuple is an ordered record that can’t change; unpack it with a, b = t.',
        'Functions return several values as a tuple.',
        'A set holds each value once, with no order, and checks membership fast.',
        'Set operations: & (both), | (either), − (in the first only).',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: (
            <>
              What does <code>len({'{'}1, 2, 2, 3, 3, 3{'}'})</code> give?
            </>
          ),
          options: ['6', '3', '1'],
          answer: 1,
          explain: 'A set keeps one of each value: 1, 2 and 3.',
        },
        {
          kind: 'python',
          prompt: (
            <>
              Write <code>common(a, b)</code> that returns a sorted list of the items that appear in both lists, each once.
            </>
          ),
          starter: `def common(a, b):\n    return []\n`,
          tests: [
            { expr: 'common(["tea", "coffee", "tea"], ["juice", "tea"])', expect: '["tea"]' },
            { expr: 'common([3, 1, 2, 5], [5, 4, 3])', expect: '[3, 5]' },
          ],
          hint: <><code>sorted(set(a) &amp; set(b))</code></>,
        },
        {
          kind: 'choose',
          prompt: 'Which can’t be changed after it is made?',
          options: [<code>[1, 2]</code>, <code>(1, 2)</code>, <code>{'{'}1, 2{'}'}</code>],
          answer: 1,
          explain: 'Tuples are immutable. Lists and sets can be changed in place.',
        },
      ]}
    />
  )
}
