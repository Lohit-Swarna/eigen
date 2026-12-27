import type { PracticeItem } from '../../components/Practice'
import { PictureLesson } from '../../components/picture/PictureLesson'
import { beats, framesPicture } from '../../components/picture/frames'
import { C } from '../../components/picture/kit'
import { JsLab } from '../../components/js/JsLab'
import { cap, runIt } from './common'

const S = {
  crash: `const saved = '{"theme": "dark"'\nconst settings = JSON.parse(saved)\nconsole.log("never reached")`,
  catch: `const saved = '{"theme": "dark"'\nlet settings\ntry {\n  settings = JSON.parse(saved)\n} catch (err) {\n  settings = { theme: "light" }\n}\nconsole.log(settings.theme)`,
  throw: `function withdraw(balance, amount) {\n  if (amount > balance) throw new Error("Not enough balance")\n  return balance - amount\n}\ntry {\n  withdraw(500, 800)\n} catch (err) {\n  console.log(err.message)\n}`,
  lab: `// A payment that can fail. Try different amounts.\nfunction pay(balance, amount) {\n  if (amount <= 0) throw new Error("Amount must be positive")\n  if (amount > balance) throw new Error("Not enough balance")\n  return balance - amount\n}\ntry {\n  console.log("Left:", pay(500, 120))\n} catch (err) {\n  console.log("Payment failed:", err.message)\n}`,
}
const box = (id: string, x: number, v: string, kind: string, fill: string) => ({ [id]: { k: 'crate' as const, x, y: 150, value: v, kind, w: 170, h: 70, size: 14, fill } })

const crash = framesPicture(
  beats(
    { ...box('s', 30, '{"theme": "dark"', 'saved text, cut off', C.paper), ...cap('settings saved in the browser, but cut short') },
    { ...box('p', 235, 'JSON.parse', '', C.ochreSoft), ...cap('parse can’t make sense of it…') },
    { p: { fill: C.redSoft }, err: { k: 'bubble', x: 320, y: 120, text: 'SyntaxError' }, ...box('n', 440, 'next line', 'never runs', C.paper3), ...cap('…it throws an error, and everything after it stops', C.red) },
  ),
  'Broken saved settings stop the program',
)

const net = framesPicture(
  beats(
    { ...box('s', 30, '{"theme": "dark"', 'saved text, cut off', C.paper), tryb: { k: 'rect', x: 215, y: 120, w: 210, h: 130, dash: '7 5' }, tl: { k: 'text', x: 320, y: 112, text: 'try', mono: true, size: 14 }, ...cap('the risky step goes inside try') },
    { ...box('p', 235, 'JSON.parse', '', C.redSoft), ...cap('it throws…') },
    { ...box('c', 440, 'theme: "light"', 'catch: plan B', C.sageSoft), ...cap('…catch takes over with a safe default', C.sage) },
    { out: { k: 'bubble', x: 525, y: 110, text: 'light' }, ...cap('the app keeps working', C.ink2) },
  ),
  'A broken setting is caught and replaced with a default',
)

const atm = framesPicture(
  beats(
    { ...box('b', 40, '₹500', 'balance', C.paper), ...box('a', 240, '₹800', 'withdraw', C.ochreSoft), ...cap('a withdrawal bigger than the balance') },
    { a: { fill: C.redSoft }, err: { k: 'bubble', x: 325, y: 120, text: 'throw new Error(…)' }, ...cap('throw refuses, with a message') },
    { ...box('m', 440, 'Not enough balance', 'err.message', C.blueSoft), ...cap('the caller catches it and reads why', C.blue) },
  ),
  'A cash machine refuses and explains why',
)

const practice: PracticeItem[] = [
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>safeParse(text)</code> that returns the parsed object, or <code>null</code> if the text isn’t valid JSON.
      </>
    ),
    starter: `function safeParse(text) {\n  \n}\n`,
    tests: [
      { expr: 'safeParse(\'{"a":1}\')', expect: '({ a: 1 })' },
      { expr: 'safeParse("{oops")', expect: 'null' },
    ],
  },
  {
    kind: 'js',
    prompt: (
      <>
        Write <code>age(n)</code> that throws an Error when <code>n</code> is negative, and returns <code>n</code> otherwise.
      </>
    ),
    starter: `function age(n) {\n  \n}\n`,
    tests: [
      { expr: 'age(21)', expect: '21' },
      { expr: '(() => { try { age(-1); return "no error" } catch (e) { return "threw" } })()', expect: '"threw"' },
    ],
  },
  {
    kind: 'choose',
    prompt: 'An error is thrown inside try. What happens to the lines after it inside try?',
    options: ['They still run', 'They’re skipped; catch runs instead'],
    answer: 1,
    explain: 'The throw jumps straight to catch.',
  },
]

export const checks = {
  snippets: { catch: S.catch, throw: S.throw, lab: S.lab },
  practice,
  solutions: [`function safeParse(t) { try { return JSON.parse(t) } catch { return null } }`, `function age(n) { if (n < 0) throw new Error("negative"); return n }`],
}

export default function Errors() {
  return (
    <PictureLesson
      track="javascript"
      lesson="errors"
      scenes={[
        {
          title: 'One bad value stops everything',
          say: 'When something can’t be done, JavaScript throws an error and stops.',
          code: S.crash,
          beats: [
            { line: 1, note: 'Saved settings, cut short.' },
            { line: 2, note: 'Parse them…' },
            { line: 3, note: 'An error: this line never runs.' },
          ],
          picture: crash,
          inside: runIt(S.crash),
          insideLabel: 'Run it',
        },
        {
          title: 'Catch it',
          say: 'try runs risky code; catch handles the error so the app carries on.',
          code: S.catch,
          beats: [
            { line: 3, note: 'Try the risky step.' },
            { line: 4, note: 'It throws.' },
            { line: 6, note: 'Plan B: a default.' },
            { line: 8, note: 'Still working.' },
          ],
          picture: net,
          inside: runIt(S.catch),
          insideLabel: 'Run it',
        },
        {
          title: 'Refuse on purpose',
          say: 'throw new Error("why") stops a function with a clear reason.',
          code: S.throw,
          beats: [
            { line: 6, note: '₹800 from ₹500?' },
            { line: 2, note: 'Refused.' },
            { line: 8, note: 'The message is read.' },
          ],
          picture: atm,
          inside: runIt(S.throw),
          insideLabel: 'Run it',
        },
      ]}
      guesses={{
        0: { at: 1, q: 'JSON.parse gets text that’s cut off. What happens?', options: ['It throws an error', 'It returns an empty object'], answer: 0 },
        1: { at: 2, q: 'Inside catch, settings becomes { theme: "light" }. What’s logged?', options: ['light', 'dark', 'An error'], answer: 0 },
      }}
      examples={[
        { where: 'Reading saved data', code: 'try { JSON.parse(saved) } catch { reset() }' },
        { where: 'A form check', code: 'if (!email.includes("@")) throw new Error("Invalid email")' },
        { where: 'A network request', code: 'try { await fetch(url) } catch { showOffline() }' },
      ]}
      lab={{ prompt: 'A payment that can fail. Try different amounts, including 0.', node: <JsLab initial={S.lab} /> }}
      remember={['An uncaught error stops the program.', 'try { risky } catch (err) { plan B }', 'throw new Error("why") refuses on purpose.']}
      practice={practice}
    />
  )
}
