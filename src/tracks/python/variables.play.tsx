import { NameTags, type Challenge } from '../../components/play/NameTags'
import { At, Bus, C, T } from '../../components/picture/kit'

const num = (v: unknown) => (typeof v === 'number' ? v : null)

function Cup({ x, drink, label }: { x: number; drink?: string; label: string }) {
  const fill = drink === 'coffee' ? '#4b2e1e' : drink === 'tea' ? '#b5763a' : drink ? C.blueSoft : C.paper
  return (
    <g>
      <path d={`M${x} 270 h90 l-10 70 h-70 z`} fill={C.paper} stroke={C.ink} strokeWidth={1.4} />
      <At o={drink ? 1 : 0}>
        <path d={`M${x + 4} 282 h82 l-8 54 h-66 z`} fill={fill} />
      </At>
      <path d={`M${x + 90} 286 q22 4 6 30`} fill="none" stroke={C.ink} strokeWidth={1.4} />
      <T x={x + 45} y={362} size={12} c={C.ink3} mono>
        {label}
      </T>
      <T x={x + 45} y={262} size={13} c={C.ink2} mono>
        {drink ?? ''}
      </T>
    </g>
  )
}

const challenges: Challenge[] = [
  {
    goal: 'The bus has 40 seats. Three people get on. Make seats show what’s left, using seats itself.',
    starter: 'seats = 40\nprint(seats)\n',
    hint: 'Add a line: seats = seats - 3',
    check: (get, _s, code) => get('seats')?.v === 37 && /seats\s*(-=|=\s*seats\s*-)/.test(code),
    win: 'The tag moved to a new crate. The old 40 is gone.',
    scene: (get) => {
      const left = num(get('seats')?.v)
      const on = left === null ? 0 : Math.max(0, Math.min(8, 40 - left))
      return (
        <g>
          <Bus x={190} y={262} filled={on} />
          <T x={320} y={372} size={13} c={C.ink3}>
            {on ? `${on} on board` : 'the bus is waiting'}
          </T>
        </g>
      )
    },
  },
  {
    goal: 'Swap the drinks: left should hold coffee and right should hold tea. Use one line and no extra name.',
    starter: 'left = "tea"\nright = "coffee"\n',
    hint: 'left, right = right, left',
    check: (get, s, code) => get('left')?.v === 'coffee' && get('right')?.v === 'tea' && Object.keys(s.names).length === 2 && /(\w+)\s*,\s*(\w+)\s*=\s*\2\s*,\s*\1/.test(code),
    win: 'Python read both values first, then moved both tags at once.',
    scene: (get) => (
      <g>
        <Cup x={130} drink={get('left')?.v as string | undefined} label="left cup" />
        <Cup x={420} drink={get('right')?.v as string | undefined} label="right cup" />
      </g>
    ),
  },
  {
    goal: 'A ₹500 order. Work out total with 18% GST from price, then put a second tag, bill, on the same total.',
    starter: 'price = 500\n',
    hint: 'total = price + price * 18 // 100, then bill = total',
    check: (get, s) => get('total')?.v === 590 && s.names.total === s.names.bill,
    win: 'Two tags, one crate: bill = total doesn’t copy anything.',
    scene: (get) => {
      const p = num(get('price')?.v)
      const t = num(get('total')?.v)
      return (
        <g>
          <path d="M440 250 h170 v118 l-14 -8 -14 8 -14 -8 -14 8 -14 -8 -14 8 -14 -8 -14 8 -14 -8 -14 8 -14 -8 z" fill={C.paper} stroke={C.ink} strokeWidth={1.2} />
          <T x={525} y={274} size={12} c={C.ink3} mono>
            BILL
          </T>
          <T x={455} y={302} size={14} mono anchor="start">
            {`price  ${p ?? '—'}`}
          </T>
          <T x={455} y={326} size={14} mono anchor="start" c={t === 590 ? C.sage : C.ink}>
            {`total  ${t ?? '—'}`}
          </T>
        </g>
      )
    },
  },
]

export const variablesPlay = <NameTags id="track/python/variables" challenges={challenges} />
