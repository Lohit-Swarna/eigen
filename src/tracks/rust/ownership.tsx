import { Aside, Try, type Step } from '../../components/ChapterShell'
import { MemoryBoxes, type HeapBox, type Slot } from '../../components/MemoryBoxes'
import { StepThrough, type PreparedStep } from '../../components/StepThrough'
import { TrackShell } from '../../components/TrackShell'

type S = PreparedStep & { stack: Slot[]; heap: HeapBox[]; frames?: { name: string; from: number }[] }

const MOVE = `fn main() {
    let book = String::from("Malgudi Days");
    let reader = book;
    println!("{}", reader);
}`
const MOVE_S: S[] = [
  { line: 2, note: 'book owns a string on the heap', out: '', stack: [{ name: 'book', to: 'h1', note: 'owner' }], heap: [{ id: 'h1', text: '"Malgudi Days"' }] },
  { line: 3, note: 'Ownership moves to reader; book can no longer be used', out: '', stack: [{ name: 'book', moved: true, note: 'moved out' }, { name: 'reader', to: 'h1', note: 'owner' }], heap: [{ id: 'h1', text: '"Malgudi Days"' }] },
  { line: 4, note: 'reader prints the book', out: 'Malgudi Days', stack: [{ name: 'book', moved: true, note: 'moved out' }, { name: 'reader', to: 'h1', note: 'owner' }], heap: [{ id: 'h1', text: '"Malgudi Days"' }] },
  { line: 5, note: 'reader goes out of scope; the string is freed', out: 'Malgudi Days', stack: [], heap: [] },
]

const ERR = `fn main() {
    let book = String::from("Malgudi Days");
    let reader = book;
    println!("{}", book);
}`
const ERR_S: S[] = [
  { line: 2, note: 'book owns the string', stack: [{ name: 'book', to: 'h1', note: 'owner' }], heap: [{ id: 'h1', text: '"Malgudi Days"' }] },
  { line: 3, note: 'Ownership moves to reader', stack: [{ name: 'book', moved: true, note: 'moved out' }, { name: 'reader', to: 'h1', note: 'owner' }], heap: [{ id: 'h1', text: '"Malgudi Days"' }] },
  {
    line: 4,
    error: true,
    note: 'error[E0382]: borrow of moved value: `book`. It never runs.',
    out: 'the program does not compile',
    stack: [{ name: 'book', moved: true, note: 'used after the move' }, { name: 'reader', to: 'h1', note: 'owner' }],
    heap: [{ id: 'h1', text: '"Malgudi Days"' }],
  },
]

const BORROW = `fn letters(b: &String) -> usize {
    b.len()
}

fn main() {
    let book = String::from("Malgudi Days");
    let n = letters(&book);
    println!("{} has {} characters", book, n);
}`
const BORROW_S: S[] = [
  { line: 6, note: 'book owns the string', out: '', stack: [{ name: 'book', to: 'h1', note: 'owner' }], heap: [{ id: 'h1', text: '"Malgudi Days"' }], frames: [{ name: 'main', from: 0 }] },
  {
    line: 2,
    note: '&book lends it: b may read, book keeps ownership',
    out: '',
    stack: [{ name: 'book', to: 'h1', note: 'owner' }, { name: 'b', to: 'book', borrow: 'shared', note: 'shared borrow' }],
    heap: [{ id: 'h1', text: '"Malgudi Days"' }],
    frames: [
      { name: 'main', from: 0 },
      { name: 'letters', from: 1 },
    ],
  },
  { line: 7, note: 'The loan ends when letters returns 12', out: '', stack: [{ name: 'book', to: 'h1', note: 'owner' }, { name: 'n', value: '12' }], heap: [{ id: 'h1', text: '"Malgudi Days"' }], frames: [{ name: 'main', from: 0 }] },
  { line: 8, note: 'book is still usable', out: 'Malgudi Days has 12 characters', stack: [{ name: 'book', to: 'h1', note: 'owner' }, { name: 'n', value: '12' }], heap: [{ id: 'h1', text: '"Malgudi Days"' }], frames: [{ name: 'main', from: 0 }] },
]

const MUT = `fn main() {
    let mut shelf = vec![String::from("Malgudi Days")];
    let r = &mut shelf;
    r.push(String::from("Godan"));
    println!("{} books", shelf.len());
}`
const MUT_S: S[] = [
  { line: 2, note: 'shelf owns a vector of one book', out: '', stack: [{ name: 'shelf', to: 'v', note: 'owner, mutable' }], heap: [{ id: 'v', text: '["Malgudi Days"]' }] },
  { line: 3, note: 'A mutable borrow: only r may touch shelf for now', out: '', stack: [{ name: 'shelf', to: 'v', note: 'owner, lent out' }, { name: 'r', to: 'shelf', borrow: 'mut', note: 'exclusive borrow' }], heap: [{ id: 'v', text: '["Malgudi Days"]' }] },
  { line: 4, note: 'Through r, a second book is added', out: '', stack: [{ name: 'shelf', to: 'v', note: 'owner, lent out' }, { name: 'r', to: 'shelf', borrow: 'mut', note: 'exclusive borrow' }], heap: [{ id: 'v', text: '["Malgudi Days", "Godan"]' }] },
  { line: 5, note: 'r is no longer used, so shelf is free again', out: '2 books', stack: [{ name: 'shelf', to: 'v', note: 'owner' }], heap: [{ id: 'v', text: '["Malgudi Days", "Godan"]' }] },
]

const fig = (steps: S[]) => (i: number) => <MemoryBoxes stack={steps[i].stack} heap={steps[i].heap} frames={steps[i].frames} />

export default function Ownership() {
  const steps: Step[] = [
    {
      title: 'One owner per book',
      caption: 'Ownership moves from book to reader',
      body: (
        <>
          <p>
            A library has one rule that keeps its books safe: each book is with exactly one person at a time. Rust applies the same rule to memory. Every value has one <strong>owner</strong>, and when the owner goes away, the value is freed. No garbage collector, no forgotten frees.
          </p>
          <p>
            <code>let reader = book;</code> doesn’t copy the string. It hands it over, a <strong>move</strong>. Afterwards <code>book</code> still exists as a name, but it no longer owns anything.
          </p>
        </>
      ),
    },
    {
      title: 'The compiler checks the rule',
      caption: 'Using book after the move: rejected',
      body: (
        <>
          <p>
            Try to read <code>book</code> after the move and the program never runs. The compiler stops it with error E0382, <em>borrow of moved value</em>. In C, a similar mistake compiles and may crash much later.
          </p>
          <Aside>This is the bargain Rust offers: fight the compiler a little up front, and whole families of memory bugs can’t happen at run time.</Aside>
        </>
      ),
    },
    {
      title: 'Lending with &',
      caption: 'A shared borrow: read, but don’t keep',
      body: (
        <>
          <p>
            Most of the time you want to lend, not give away. <code>&amp;book</code> is a <strong>borrow</strong>: the function may read the string, and ownership stays with <code>book</code>. When the function returns, the loan ends.
          </p>
          <p>Any number of shared borrows can exist at once, like several people reading the reference copy in the reading room.</p>
        </>
      ),
    },
    {
      title: 'Lending to change: &mut',
      caption: 'One mutable borrow at a time',
      body: (
        <>
          <p>
            <code>&amp;mut</code> lends something so it can be changed. The rule: while a mutable borrow is alive, nobody else may use the value at all. That one rule stops two parts of a program changing the same data at once.
          </p>
          <Try>Click line 4 and line 5 to see the loan end the moment r is no longer used.</Try>
        </>
      ),
    },
  ]
  const stage = (active: number) => {
    if (active === 0) return <StepThrough key="a" code={MOVE} steps={MOVE_S} lang="Rust" hl="rust" draw={fig(MOVE_S)} />
    if (active === 1) return <StepThrough key="b" code={ERR} steps={ERR_S} lang="The compiler" hl="rust" draw={fig(ERR_S)} />
    if (active === 2) return <StepThrough key="c" code={BORROW} steps={BORROW_S} lang="Rust" hl="rust" draw={fig(BORROW_S)} />
    return <StepThrough key="d" code={MUT} steps={MUT_S} lang="Rust" hl="rust" draw={fig(MUT_S)} />
  }
  return (
    <TrackShell
      track="rust"
      lesson="ownership"
      steps={steps}
      stage={stage}
      hint="Step through the run"
      takeaways={[
        'Every value has exactly one owner; when the owner goes out of scope, the value is freed.',
        'Assigning a String to another name moves it; the old name can’t be used afterwards.',
        'The compiler enforces these rules, so the mistakes never reach run time.',
        '&value lends for reading; many shared borrows may exist at once.',
        '&mut value lends for changing; while it’s alive, nothing else may use the value.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'Does this compile?',
          code: `let a = String::from("tea");\nlet b = a;\nprintln!("{}", a);`,
          lang: 'rust',
          options: ['Yes, it prints tea', 'No: a was moved into b', 'Yes, but it prints nothing'],
          answer: 1,
          explain: 'let b = a moves the String; a can’t be used afterwards. b = a.clone() would make a real copy.',
        },
        {
          kind: 'lines',
          prompt: 'The compiler rejects this. On which line is the rule broken?',
          code: `fn main() {\n    let mut cart = vec![1, 2];\n    let first = &cart[0];\n    cart.push(3);\n    println!("{}", first);\n}`,
          lang: 'rust',
          answer: 4,
          explain: 'first is a shared borrow still in use on line 5, so cart can’t be changed on line 4: push needs a mutable borrow.',
        },
        {
          kind: 'choose',
          prompt: 'Which signature lets a function read a String without taking ownership of it?',
          options: [<code>fn show(s: String)</code>, <code>fn show(s: &amp;String)</code>, <code>fn show(s: &amp;mut String)</code>],
          answer: 1,
          explain: 'A shared reference lends for reading. Taking String would move it in; &mut is for changing it.',
        },
        {
          kind: 'choose',
          prompt: 'Integers are small and copied, not moved. What does this print?',
          code: `let x = 5;\nlet y = x;\nprintln!("{} {}", x, y);`,
          lang: 'rust',
          options: ['5 5', 'A compile error: x was moved', '5 0'],
          answer: 0,
          explain: 'Simple types such as integers implement Copy, so y gets its own 5 and x stays usable.',
        },
      ]}
    />
  )
}
