import { LiveTrace, type TraceChallenge } from '../../components/play/LiveTrace'
import { C, T } from '../../components/picture/kit'

const challenges: TraceChallenge[] = [
  {
    goal: 'A 15-year-old arrives with a parent. Let them in if they’re 18 or over, or with a parent.',
    starter: 'age = 15\nwith_parent = True\ncan_enter = age >= 18\nprint(can_enter)\n',
    tests: [{ expr: 'can_enter', expect: 'True' }],
    needs: [[/\bor\b/, 'use or, so either reason is enough.']],
    hint: 'can_enter = age >= 18 or with_parent',
    win: 'or needs just one side to be True.',
    scene: (get) => {
      const open = get('can_enter') === 'True'
      return (
        <g>
          <rect x={200} y={300} width={16} height={70} fill={C.ink2} />
          <rect x={424} y={300} width={16} height={70} fill={C.ink2} />
          <rect
            x={216}
            y={318}
            width={208}
            height={12}
            fill={open ? C.sage : C.red}
            style={{ transform: `rotate(${open ? -70 : 0}deg)`, transformOrigin: '216px 324px', transformBox: 'view-box', transition: 'transform .8s cubic-bezier(.2,.7,.2,1), fill .4s' }}
          />
          <T x={320} y={292} size={13} c={open ? C.sage : C.red}>
            {open ? 'gate open' : 'gate closed'}
          </T>
        </g>
      )
    },
  },
  {
    goal: 'Marks are 58. Use if, elif and else so grade is "distinction" (75+), "first class" (60+), "pass" (40+) or "fail".',
    starter: 'marks = 58\n\nprint(grade)\n',
    tests: [{ expr: 'grade', expect: '"pass"' }],
    needs: [
      [/\bif\b/, 'use if to test the marks.'],
      [/\belif\b/, 'use elif for the middle grades.'],
    ],
    hint: 'if marks >= 75:\n    grade = "distinction"\nelif marks >= 60:\n    grade = "first class"\nelif marks >= 40: …',
    win: 'Look at the line numbers: the branches that didn’t apply never ran.',
  },
  {
    goal: 'A food order of ₹340. Delivery is free from ₹500, ₹20 from ₹300, and ₹40 below that. Set fee.',
    starter: 'bill = 340\n\nprint("delivery", fee)\n',
    tests: [{ expr: 'fee', expect: '20' }],
    needs: [[/\bif\b/, 'use if so the fee works for any bill.']],
    hint: 'Check the biggest threshold first: if bill >= 500 … elif bill >= 300 …',
    win: 'Try bill = 600 or 120 and watch a different branch light up.',
  },
]

export const conditionsPlay = <LiveTrace id="track/python/conditions" challenges={challenges} />
