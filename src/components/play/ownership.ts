/**
 * A small model of Rust's ownership rules for one String, `a`.
 * It follows the borrow checker's real rules (moves, shared and mutable
 * borrows that last until their last use) for the handful of steps the
 * playground offers. It is a teaching model, not the compiler.
 */
export type Op = 'move' | 'ref1' | 'ref2' | 'mut' | 'write' | 'read1' | 'read2' | 'readA'
export const OPS: Record<Op, { code: string; label: string }> = {
  ref1: { code: 'let r1 = &a;', label: 'Lend it to read (r1)' },
  ref2: { code: 'let r2 = &a;', label: 'Lend it to read (r2)' },
  read1: { code: 'println!("{}", r1);', label: 'r1 reads it' },
  read2: { code: 'println!("{}", r2);', label: 'r2 reads it' },
  mut: { code: 'let m = &mut a;', label: 'Lend it to write in (m)' },
  write: { code: 'm.push_str(" (signed)");', label: 'm writes in it' },
  readA: { code: 'println!("{}", a);', label: 'The owner reads it' },
  move: { code: 'let b = a;', label: 'Give it away to b' },
}
export interface Verdict {
  ok: boolean
  line?: number
  code?: string
  msg?: string
  plain?: string
}

export function check(ops: Op[]): Verdict {
  const found: Verdict[] = []
  const at = (o: Op) => ops.indexOf(o)
  const last = (names: Op[]) => Math.max(-1, ...ops.map((o, i) => (names.includes(o) ? i : -1)))
  const need: Partial<Record<Op, Op>> = { read1: 'ref1', read2: 'ref2', write: 'mut' }
  for (let i = 0; i < ops.length; i++) {
    const n = need[ops[i]]
    if (n && (at(n) < 0 || at(n) > i)) found.push({ ok: false, line: i + 3, code: 'E0425', msg: `cannot find value \`${OPS[n].code.split(' ')[1]}\` in this scope`, plain: 'That name doesn’t exist yet. Lend the book first.' })
  }
  const mv = at('move')
  if (mv >= 0) {
    const after = ops.findIndex((o, i) => i > mv && ['ref1', 'ref2', 'mut', 'readA'].includes(o))
    if (after >= 0) found.push({ ok: false, line: after + 3, code: 'E0382', msg: 'borrow of moved value: `a`', plain: 'a gave the book away to b, so a has nothing left to lend or read.' })
  }
  // Each borrow lasts from where it's made to its last use.
  const spans: { kind: '&' | '&mut'; from: number; to: number; name: string }[] = []
  if (at('ref1') >= 0) spans.push({ kind: '&', from: at('ref1'), to: Math.max(at('ref1'), last(['read1'])), name: 'r1' })
  if (at('ref2') >= 0) spans.push({ kind: '&', from: at('ref2'), to: Math.max(at('ref2'), last(['read2'])), name: 'r2' })
  if (at('mut') >= 0) spans.push({ kind: '&mut', from: at('mut'), to: Math.max(at('mut'), last(['write'])), name: 'm' })
  const m = spans.find((x) => x.kind === '&mut')
  if (m) {
    for (const x of spans) {
      if (x === m) continue
      if (x.from < m.from && x.to > m.from) found.push({ ok: false, line: m.from + 3, code: 'E0502', msg: 'cannot borrow `a` as mutable because it is also borrowed as immutable', plain: `${x.name} still needs to read the book later, so nobody may write in it yet.` })
      if (x.from > m.from && x.from < m.to) found.push({ ok: false, line: x.from + 3, code: 'E0502', msg: 'cannot borrow `a` as immutable because it is also borrowed as mutable', plain: 'm is still writing in the book, so it can’t be lent to read.' })
    }
    const ownerRead = ops.findIndex((o, i) => o === 'readA' && i > m.from && i < m.to)
    if (ownerRead >= 0) found.push({ ok: false, line: ownerRead + 3, code: 'E0502', msg: 'cannot borrow `a` as immutable because it is also borrowed as mutable', plain: 'The owner can’t read while m is still writing.' })
  }
  for (const x of spans) if (mv >= 0 && mv > x.from && mv < x.to) found.push({ ok: false, line: mv + 3, code: 'E0505', msg: 'cannot move out of `a` because it is borrowed', plain: 'You can’t give the book away while it’s lent out.' })
  // Missing names are found before any borrow checking; then the earliest problem comes first.
  found.sort((p, q) => Number(q.code === 'E0425') - Number(p.code === 'E0425') || (p.line ?? 0) - (q.line ?? 0))
  return found[0] ?? { ok: true }
}
