import { LiveTrace, type TraceChallenge } from '../../components/play/LiveTrace'

const challenges: TraceChallenge[] = [
  {
    goal: 'Someone typed their name as "  asha RAO ". Make clean equal "Asha Rao".',
    starter: 'raw = "  asha RAO "\n\nprint(clean)\n',
    tests: [{ expr: 'clean', expect: '"Asha Rao"' }],
    needs: [
      [new RegExp('strip'), 'strip() removes the spaces at the ends.'],
      [new RegExp('title'), 'title() fixes the capitals.'],
    ],
    hint: 'clean = raw.strip().title()',
    win: 'Two methods, chained: strip, then title.',
  },
  {
    goal: 'A phone number came in as "98410-22113". Make digits equal "9841022113".',
    starter: 'phone = "98410-22113"\n\nprint(digits)\n',
    tests: [{ expr: 'digits', expect: '"9841022113"' }],
    needs: [[new RegExp('replace'), 'use replace to drop the dash.']],
    hint: 'digits = phone.replace("-", "")',
    win: 'replace swaps every dash for nothing.',
  },
  {
    goal: 'An email list arrived as one line: "a@x.com, b@y.com, c@z.com". Make emails a list of the three addresses.',
    starter: 'line = "a@x.com, b@y.com, c@z.com"\n\nprint(emails)\n',
    tests: [{ expr: 'emails', expect: '["a@x.com", "b@y.com", "c@z.com"]' }],
    needs: [[new RegExp('split'), 'use split.']],
    hint: 'emails = line.split(", ")',
    win: 'split cut the text at every comma and space.',
  },
]

export const textCleaningPlay = <LiveTrace id="track/python/text-cleaning" challenges={challenges} />
