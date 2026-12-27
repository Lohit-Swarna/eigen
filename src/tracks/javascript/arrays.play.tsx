import { JsPlay, type JsChallenge } from '../../components/play/JsPlay'

const challenges: JsChallenge[] = [
  {
    goal: 'Add "Kun Faya Kun" to the end of the playlist.',
    starter: 'const playlist = ["Kesariya", "Ilahi"]\n',
    tests: [{ expr: 'playlist', expect: '["Kesariya", "Ilahi", "Kun Faya Kun"]' }],
    needs: [[new RegExp('push'), 'use push.']],
    hint: 'playlist.push("Kun Faya Kun")',
    win: 'push grew the same array by one box.',
  },
  {
    goal: 'Make cheap: only the prices under ₹100.',
    starter: 'const prices = [120, 45, 1299, 80, 310]\n',
    tests: [{ expr: 'cheap', expect: '[45, 80]' }],
    needs: [[new RegExp('filter'), 'use filter.']],
    hint: 'const cheap = prices.filter((p) => p < 100)',
    win: 'filter kept the boxes that passed the test.',
  },
  {
    goal: 'Make withGst: every price plus 18%, as a new array.',
    starter: 'const prices = [100, 250, 40]\n',
    tests: [{ expr: 'withGst', expect: '[118, 295, 47.2]' }],
    needs: [[new RegExp('map'), 'use map.']],
    hint: 'const withGst = prices.map((p) => Math.round(p * 118) / 100)',
    win: 'map made a new array, one box for each old one.',
  },
]

export const arraysPlay = <JsPlay id="track/javascript/arrays" challenges={challenges} />
