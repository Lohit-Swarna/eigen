import { LiveTrace, type TraceChallenge } from '../../components/play/LiveTrace'

const challenges: TraceChallenge[] = [
  {
    goal: 'Three orders came in today. Add them up with a for loop.',
    starter: 'orders = [240, 410, 380]\ntotal = 0\n\nprint(total)\n',
    tests: [{ expr: 'total', expect: '1030' }],
    needs: [[/\bfor\b/, 'use a for loop over orders.']],
    hint: 'for amount in orders:\n    total = total + amount',
    win: 'See the ×3 beside the loop body? It ran once per order.',
  },
  {
    goal: 'A 25 kg sack of rice, 4 kg used each day. Count the days until it runs out, with while.',
    starter: 'stock = 25\nday = 0\n\nprint("empty after", day, "days")\n',
    tests: [{ expr: 'day', expect: '7' }],
    needs: [[/\bwhile\b/, 'use while stock > 0.']],
    hint: 'while stock > 0:\n    stock = stock - 4\n    day = day + 1',
    win: 'The loop kept going while there was rice: seven days.',
  },
  {
    goal: 'Keep the temperature readings, skip the broken 99, and stop at the first negative.',
    starter: 'readings = [31, 32, 99, 30, -5, 29]\nkept = []\n\nprint(kept)\n',
    tests: [{ expr: 'kept', expect: '[31, 32, 30]' }],
    needs: [
      [/\bcontinue\b/, 'use continue to skip the 99.'],
      [/\bbreak\b/, 'use break to stop at the negative.'],
    ],
    hint: 'for r in readings:\n    if r == 99:\n        continue\n    if r < 0:\n        break\n    kept.append(r)',
    win: 'continue skipped one reading; break ended the loop before 29.',
  },
]

export const loopsPlay = <LiveTrace id="track/python/loops" challenges={challenges} />
