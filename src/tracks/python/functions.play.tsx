import { LiveTrace, type TraceChallenge } from '../../components/play/LiveTrace'

const challenges: TraceChallenge[] = [
  {
    goal: 'Write with_gst(price) that returns the price plus 18%, rounded to 2 decimals.',
    starter: '\nprint(with_gst(500), with_gst(249.5))\n',
    tests: [
      { expr: 'with_gst(500)', expect: '590.0' },
      { expr: 'with_gst(249.5)', expect: '294.41' },
    ],
    needs: [
      [new RegExp('\\bdef\\b'), 'define it with def.'],
      [new RegExp('\\breturn\\b'), 'send the answer back with return.'],
    ],
    hint: 'def with_gst(price):\n    return round(price * 1.18, 2)',
    win: 'Called twice, so its line ran twice.',
  },
  {
    goal: 'Write split_bill(bill, people) that returns two things: each share (whole rupees) and what’s left.',
    starter: '\nprint(split_bill(1000, 3))\n',
    tests: [{ expr: 'split_bill(1000, 3)', expect: '(333, 1)' }],
    needs: [[new RegExp('\\bdef\\b'), 'define it with def.']],
    hint: 'def split_bill(bill, people):\n    return bill // people, bill % people',
    win: 'A function can hand back a tuple.',
  },
  {
    goal: 'Write greet(name, lang="en") that says "Hello, Asha" by default and "Namaste, Asha" for lang="hi".',
    starter: '\nprint(greet("Asha"), greet("Asha", "hi"))\n',
    tests: [
      { expr: 'greet("Asha")', expect: '"Hello, Asha"' },
      { expr: 'greet("Asha", "hi")', expect: '"Namaste, Asha"' },
    ],
    needs: [[new RegExp('lang\\s*=\\s*["\\\']en'), 'give lang a default value.']],
    hint: 'def greet(name, lang="en"):\n    if lang == "hi":\n        return "Namaste, " + name\n    return "Hello, " + name',
    win: 'A default fills in when the caller leaves it out.',
  },
]

export const functionsPlay = <LiveTrace id="track/python/functions" challenges={challenges} />
