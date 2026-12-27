import { LiveTrace, type TraceChallenge } from '../../components/play/LiveTrace'

const challenges: TraceChallenge[] = [
  {
    goal: 'Split a ₹1000 bill between 3 friends: each pays the whole-rupee share, and left is what’s left over.',
    starter: 'bill = 1000\npeople = 3\n\nprint(each, left)\n',
    tests: [
      { expr: 'each', expect: '333' },
      { expr: 'left', expect: '1' },
    ],
    needs: [
      [new RegExp('//'), 'use // for the whole-rupee share.'],
      [new RegExp('%'), 'use % for what’s left over.'],
    ],
    hint: 'each = bill // people\nleft = bill % people',
    win: '// drops the paise, % keeps the remainder.',
  },
  {
    goal: 'A ₹249.50 item with 18% GST. Work out total, rounded to 2 decimals.',
    starter: 'price = 249.50\n\nprint(total)\n',
    tests: [{ expr: 'total', expect: '294.41' }],
    needs: [[new RegExp('round'), 'use round(…, 2).']],
    hint: 'total = round(price * 1.18, 2)',
    win: 'Money with decimals needs round to look right.',
  },
  {
    goal: 'A recipe for 4 needs 300 g of rice. Scale it for guests, and make grams a whole number.',
    starter: 'guests = 7\n\nprint(grams, "g")\n',
    tests: [{ expr: 'grams', expect: '525' }],
    needs: [[new RegExp('int\\(|round\\(|//'), 'turn it into a whole number with int(), round() or //.']],
    hint: 'grams = int(300 / 4 * guests)',
    win: '/ always gives a float; int() makes it whole again.',
  },
]

export const numbersPlay = <LiveTrace id="track/python/numbers" challenges={challenges} />
