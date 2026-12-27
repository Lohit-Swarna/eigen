import { LiveTrace, type TraceChallenge } from '../../components/play/LiveTrace'

const challenges: TraceChallenge[] = [
  {
    goal: 'Add "Kun Faya Kun" to the end of the playlist.',
    starter: 'playlist = ["Kesariya", "Ilahi"]\n\nprint(playlist)\n',
    tests: [{ expr: 'playlist', expect: '["Kesariya", "Ilahi", "Kun Faya Kun"]' }],
    needs: [[new RegExp('append'), 'use append.']],
    hint: 'playlist.append("Kun Faya Kun")',
    win: 'append grew the same list by one box.',
  },
  {
    goal: 'Play the first song: take it off the front into now_playing.',
    starter: 'queue = ["Kesariya", "Ilahi", "Kun Faya Kun"]\n\nprint(now_playing, queue)\n',
    tests: [
      { expr: 'now_playing', expect: '"Kesariya"' },
      { expr: 'queue', expect: '["Ilahi", "Kun Faya Kun"]' },
    ],
    needs: [[new RegExp('pop\\(0\\)'), 'pop(0) takes the first item.']],
    hint: 'now_playing = queue.pop(0)',
    win: 'pop(0) removed box 0 and the rest moved up.',
  },
  {
    goal: 'Scores came in out of order. Make top3 the three highest, biggest first.',
    starter: 'scores = [72, 91, 45, 88, 60, 97]\n\nprint(top3)\n',
    tests: [{ expr: 'top3', expect: '[97, 91, 88]' }],
    needs: [[new RegExp('sort'), 'use sorted() or .sort().']],
    hint: 'top3 = sorted(scores, reverse=True)[:3]',
    win: 'Sort, then slice the first three.',
  },
]

export const listsPlay = <LiveTrace id="track/python/lists" challenges={challenges} />
