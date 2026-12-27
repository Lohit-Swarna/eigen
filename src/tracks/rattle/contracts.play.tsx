import { Prover, type ProverChallenge } from '../../components/play/Prover'

const challenges: ProverChallenge[] = [
  {
    goal: 'A caller wants item i from a 5-item vector. at() requires index < length. Pick the check that proves it for every i.',
    goalText: 'i < 5',
    vars: [{ name: 'i', max: 9 }],
    holds: (e) => e.i < 5,
    choices: [
      { text: '', when: () => true },
      { text: 'if i <= 5', when: (e) => e.i <= 5 },
      { text: 'if i < 5', when: (e) => e.i < 5 },
      { text: 'if i != 0', when: (e) => e.i !== 0 },
    ],
    code: (check) => (check ? `${check} {\n    let item = v.at(i);\n}` : 'let item = v.at(i);'),
    hint: 'i <= 5 still lets i be 5, and a 5-item vector has no box 5.',
    win: 'Every i that gets through is below 5, so the read needs no check at run time.',
  },
  {
    goal: 'Two u8 numbers are added. The + needs a proof that the sum stays under 256. Pick a check that proves it.',
    goalText: 'a + b < 256',
    vars: [
      { name: 'a', max: 255 },
      { name: 'b', max: 255 },
    ],
    holds: (e) => e.a + e.b < 256,
    choices: [
      { text: '', when: () => true },
      { text: 'if a < 200 && b < 100', when: (e) => e.a < 200 && e.b < 100 },
      { text: 'if a <= 128 && b <= 128', when: (e) => e.a <= 128 && e.b <= 128 },
      { text: 'if a < 128 && b < 128', when: (e) => e.a < 128 && e.b < 128 },
    ],
    code: (check) => (check ? `${check} {\n    let total = a + b;\n}` : 'let total = a + b;'),
    hint: 'Find the biggest pair each check allows and add them up. 128 + 128 is 256.',
    win: 'The biggest pair it allows is 127 + 127 = 254, which fits.',
  },
  {
    goal: 'Now the guide’s trick: halve both first. Which check does (a / 2) + (b / 2) need?',
    goalText: 'a/2 + b/2 < 256',
    vars: [
      { name: 'a', max: 255 },
      { name: 'b', max: 255 },
    ],
    holds: (e) => Math.floor(e.a / 2) + Math.floor(e.b / 2) < 256,
    choices: [
      { text: 'if a < 128 && b < 128', when: (e) => e.a < 128 && e.b < 128 },
      { text: 'if a + b < 256', when: (e) => e.a + e.b < 256 },
      { text: '', when: () => true },
    ],
    code: (check) => (check ? `${check} {\n    let (left, right) = (a / 2, b / 2);\n    prove! { left + right < 256 };\n}` : 'let (left, right) = (a / 2, b / 2);\nprove! { left + right < 256 };'),
    hint: 'The biggest halves are 127 each. Does anything ever go wrong?',
    only: 2,
    closer: 'That proves it, but it also turns away pairs that would have been fine. Do you need a check at all?',
    win: 'No check at all: 127 + 127 always fits, so the fact holds for every pair.',
  },
]

export const contractsPlay = <Prover id="track/rattle/contracts" challenges={challenges} />
