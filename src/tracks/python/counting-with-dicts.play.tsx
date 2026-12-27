import { LiveTrace, type TraceChallenge } from '../../components/play/LiveTrace'

const challenges: TraceChallenge[] = [
  {
    goal: 'Count the votes into tally, one vote at a time.',
    starter: 'votes = ["Asha", "Ravi", "Asha", "Meera", "Asha", "Ravi"]\ntally = {}\n\nprint(tally)\n',
    tests: [{ expr: 'tally', expect: '{"Asha": 3, "Ravi": 2, "Meera": 1}' }],
    needs: [[new RegExp('\\bfor\\b'), 'loop over the votes.']],
    hint: 'for v in votes:\n    tally[v] = tally.get(v, 0) + 1',
    win: 'get(v, 0) starts each name at zero.',
  },
  {
    goal: 'Look up the price of a masala dosa in the menu, and set price.',
    starter: 'menu = {"idli": 40, "masala dosa": 75, "vada": 35}\n\nprint(price)\n',
    tests: [{ expr: 'price', expect: '75' }],
    needs: [[new RegExp('menu\\[|menu\\.get'), 'look it up in menu.']],
    hint: 'price = menu["masala dosa"]',
    win: 'A key goes in, its value comes out.',
  },
  {
    goal: 'Find the winner: the name with the most votes.',
    starter: 'tally = {"Asha": 3, "Ravi": 2, "Meera": 1}\n\nprint(winner)\n',
    tests: [{ expr: 'winner', expect: '"Asha"' }],
    needs: [[new RegExp('max'), 'use max with key=tally.get.']],
    hint: 'winner = max(tally, key=tally.get)',
    win: 'max compared the counts, not the names.',
  },
]

export const countingWithDictsPlay = <LiveTrace id="track/python/counting-with-dicts" challenges={challenges} />
