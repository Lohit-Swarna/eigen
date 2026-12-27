import { OwnershipPlay, type OwnChallenge } from '../../components/play/OwnershipPlay'

const has = (ops: string[], ...want: string[]) => want.every((w) => ops.includes(w))

const challenges: OwnChallenge[] = [
  {
    goal: 'Let two friends read the book at the same time, and have both of them read it.',
    done: (ops, v) => v.ok && has(ops, 'ref1', 'ref2', 'read1', 'read2'),
    hint: 'Lend it to r1 and r2, then let r1 and r2 read.',
    win: 'Any number of & borrows can read at once.',
  },
  {
    goal: 'Make the compiler refuse: give the book away to b, then have the owner read it.',
    done: (_ops, v) => v.code === 'E0382',
    hint: 'Give it away to b, then The owner reads it.',
    win: 'After a move, the old name holds nothing. Rust stops you before it can run.',
  },
  {
    goal: 'Make the compiler refuse again: lend it to r1, then write in it while r1 still has to read.',
    done: (_ops, v) => v.code === 'E0502',
    hint: 'Lend it to read (r1), lend it to write in (m), m writes, then r1 reads.',
    win: 'A reader and a writer at the same time is exactly the bug Rust rules out.',
  },
  {
    goal: 'Now make it compile: r1 reads first, then m writes in it, then the owner reads the signed copy.',
    done: (ops, v) => v.ok && has(ops, 'ref1', 'read1', 'mut', 'write', 'readA'),
    hint: 'Order matters: r1 lends and reads, then m lends and writes, then the owner reads.',
    win: 'Once r1 was done, writing was safe. That’s ownership in one picture.',
  },
]

export const ownershipPlay = <OwnershipPlay id="track/rust/ownership" challenges={challenges} />
