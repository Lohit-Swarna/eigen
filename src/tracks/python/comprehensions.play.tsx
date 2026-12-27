import { LiveTrace, type TraceChallenge } from '../../components/play/LiveTrace'

const challenges: TraceChallenge[] = [
  {
    goal: 'Add 18% GST to every price, in one line.',
    starter: 'prices = [100, 250, 40]\n\nprint(with_gst)\n',
    tests: [{ expr: 'with_gst', expect: '[118.0, 295.0, 47.2]' }],
    needs: [[new RegExp('\\[.*\\bfor\\b.*\\]'), 'use a list comprehension: [… for p in prices].']],
    hint: 'with_gst = [round(p * 1.18, 2) for p in prices]',
    win: 'One line made a whole new list.',
  },
  {
    goal: 'Keep only the passing marks (40 or more), in one line.',
    starter: 'marks = [72, 35, 88, 12, 40]\n\nprint(passed)\n',
    tests: [{ expr: 'passed', expect: '[72, 88, 40]' }],
    needs: [[new RegExp('\\bif\\b'), 'add an if at the end.']],
    hint: 'passed = [m for m in marks if m >= 40]',
    win: 'The if at the end filtered as it built.',
  },
  {
    goal: 'Make a dict of name → length of each name.',
    starter: 'names = ["Asha", "Ravi", "Meera"]\n\nprint(lengths)\n',
    tests: [{ expr: 'lengths', expect: '{"Asha": 4, "Ravi": 4, "Meera": 5}' }],
    needs: [[new RegExp('\\{.*:.*\\bfor\\b.*\\}'), 'use a dict comprehension: {n: … for n in names}.']],
    hint: 'lengths = {n: len(n) for n in names}',
    win: 'Curly braces and a colon build a dict.',
  },
]

export const comprehensionsPlay = <LiveTrace id="track/python/comprehensions" challenges={challenges} />
