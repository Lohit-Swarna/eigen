import { JsPlay, type JsChallenge } from '../../components/play/JsPlay'

const challenges: JsChallenge[] = [
  {
    goal: 'Make mine a real copy of cart, so adding to mine leaves cart alone.',
    starter: 'const cart = ["pen", "ink"]\nconst mine = cart\nmine.push("paper")\n',
    tests: [
      { expr: 'cart', expect: '["pen", "ink"]' },
      { expr: 'mine', expect: '["pen", "ink", "paper"]' },
    ],
    needs: [[new RegExp('\\.\\.\\.|slice|Array\\.from|structuredClone'), 'copy it with [...cart].']],
    hint: 'const mine = [...cart]',
    win: 'Two boxes now. Before, both names pointed at one.',
  },
  {
    goal: 'Give the guest a copy of the order with its own tip, so order.tip stays 0.',
    starter: 'const order = { item: "dosa", tip: 0 }\nconst guest = order\nguest.tip = 20\n',
    tests: [
      { expr: 'order.tip', expect: '0' },
      { expr: 'guest.tip', expect: '20' },
    ],
    needs: [[new RegExp('\\.\\.\\.|Object\\.assign|structuredClone'), 'copy it with { ...order }.']],
    hint: 'const guest = { ...order }',
    win: 'Spreading made a second object to change freely.',
  },
  {
    goal: 'Make same true only if a and b are the very same array, then check it’s false here.',
    starter: 'const a = [1, 2]\nconst b = [1, 2]\n',
    tests: [{ expr: 'same', expect: 'false' }],
    needs: [[new RegExp('==='), 'compare with ===.']],
    hint: 'const same = a === b',
    win: 'Same contents, different boxes: === compares the boxes.',
  },
]

export const copiesAndReferencesPlay = <JsPlay id="track/javascript/copies-and-references" challenges={challenges} />
