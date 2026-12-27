import { JsPlay, type JsChallenge } from '../../components/play/JsPlay'

const challenges: JsChallenge[] = [
  {
    goal: 'Write withGst(price) that returns the price plus 18%.',
    starter: '\n',
    tests: [
      { expr: 'withGst(500)', expect: '590' },
      { expr: 'withGst(100)', expect: '118' },
    ],
    needs: [[new RegExp('return'), 'send the answer back with return.']],
    hint: 'function withGst(price) {\n  return price * 1.18\n}',
    win: 'In, through the machine, out.',
  },
  {
    goal: 'Write an arrow function double that doubles a number.',
    starter: '\n',
    tests: [{ expr: 'double(21)', expect: '42' }],
    needs: [[new RegExp('=>'), 'use an arrow: (n) => …']],
    hint: 'const double = (n) => n * 2',
    win: 'Arrow functions are short machines.',
  },
  {
    goal: 'Write greet(name, lang = "en"): "Hello, Asha" by default, "Namaste, Asha" for "hi".',
    starter: '\n',
    tests: [
      { expr: 'greet("Asha")', expect: '"Hello, Asha"' },
      { expr: 'greet("Asha", "hi")', expect: '"Namaste, Asha"' },
    ],
    needs: [[new RegExp('lang\\s*=\\s*"en"'), 'give lang a default of "en".']],
    hint: 'function greet(name, lang = "en") {\n  return (lang === "hi" ? "Namaste, " : "Hello, ") + name\n}',
    win: 'The default fills in when the caller leaves it out.',
  },
]

export const functionsPlay = <JsPlay id="track/javascript/functions" challenges={challenges} />
