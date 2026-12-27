import { Aside, Try, type Step } from '../../components/ChapterShell'
import { StepThrough, type PreparedStep } from '../../components/StepThrough'
import { TrackShell } from '../../components/TrackShell'
import { indigo, ink, ink2, ink3, paper3, rule, sage, vermilion } from '../../lib/palette'

type S = PreparedStep & { value: string; type: string; arms: string[]; taken: number }

function MatchFig({ s }: { s: S }) {
  return (
    <svg viewBox="0 0 660 250" role="img" aria-label={`A ${s.type} value checked against each arm of a match`}>
      <text x={30} y={34} fontSize={12} fill={ink3} className="mono">
        VALUE · {s.type}
      </text>
      <rect x={30} y={46} width={190} height={44} fill={s.value.startsWith('None') || s.value.startsWith('Err') ? '#f6e6df' : '#faf8f3'} stroke={s.value.startsWith('None') || s.value.startsWith('Err') ? vermilion : indigo} className="anim" />
      <text x={42} y={74} fontSize={15} fill={ink} className="mono">
        {s.value || '…'}
      </text>
      <text x={300} y={34} fontSize={12} fill={ink3} className="mono">
        MATCH ARMS · every case must be handled
      </text>
      {s.arms.map((a, i) => (
        <g key={a}>
          <rect x={300} y={46 + i * 52} width={330} height={40} fill={i === s.taken ? paper3 : '#faf8f3'} stroke={i === s.taken ? ink : rule} strokeWidth={i === s.taken ? 1.6 : 1} className="anim" />
          <text x={312} y={71 + i * 52} fontSize={13} fill={i === s.taken ? ink : ink2} className="mono">
            {a}
          </text>
          {i === s.taken && <path d={`M220 68 C 260 68, 260 ${66 + i * 52}, 298 ${66 + i * 52}`} fill="none" stroke={sage} strokeWidth={1.6} className="draw" style={{ ['--len' as string]: 140 }} />}
        </g>
      ))}
    </svg>
  )
}

const OPT = `fn find_seat(name: &str) -> Option<u32> {
    match name {
        "Asha" => Some(12),
        "Ravi" => Some(7),
        _ => None,
    }
}

fn main() {
    match find_seat("Meera") {
        Some(n) => println!("Seat {}", n),
        None => println!("No booking found"),
    }
}`
const ARMS1 = ['"Asha" => Some(12)', '"Ravi" => Some(7)', '_ => None']
const ARMS2 = ['Some(n) => println!("Seat {}", n)', 'None => println!("No booking found")']
const OPT_S: S[] = [
  { line: 10, note: 'Look up Meera’s seat', out: '', value: '"Meera"', type: '&str', arms: ARMS1, taken: -1 },
  { line: 5, note: 'No name matches, so the catch-all arm gives None', out: '', value: '"Meera"', type: '&str', arms: ARMS1, taken: 2 },
  { line: 10, note: 'The answer is an Option: here, None', out: '', value: 'None', type: 'Option<u32>', arms: ARMS2, taken: -1 },
  { line: 12, note: 'main must handle None, and does', out: 'No booking found', value: 'None', type: 'Option<u32>', arms: ARMS2, taken: 1 },
]

const RES = `fn main() {
    let typed = "42a";
    match typed.parse::<u32>() {
        Ok(age) => println!("Age {}", age),
        Err(e) => println!("Please enter a number: {}", e),
    }
}`
const ARMS3 = ['Ok(age) => println!("Age {}", age)', 'Err(e) => println!("Please enter …", e)']
const RES_S: S[] = [
  { line: 2, note: 'Someone typed 42a in the age box', out: '', value: '"42a"', type: '&str', arms: ARMS3, taken: -1 },
  { line: 3, note: 'parse returns a Result: Ok with a number, or Err with a reason', out: '', value: 'Err(ParseIntError)', type: 'Result<u32, ParseIntError>', arms: ARMS3, taken: -1 },
  { line: 5, note: 'The Err arm runs', out: 'Please enter a number: invalid digit found in string', value: 'Err(ParseIntError)', type: 'Result<u32, ParseIntError>', arms: ARMS3, taken: 1 },
]

const Q = `use std::num::ParseIntError;

fn total(a: &str, b: &str) -> Result<u32, ParseIntError> {
    let x = a.parse::<u32>()?;
    let y = b.parse::<u32>()?;
    Ok(x + y)
}

fn main() {
    println!("{:?}", total("20", "35"));
    println!("{:?}", total("20", "lots"));
}`
const ARMS4 = ['Ok(value) => keep going with value', 'Err(e) => return Err(e) at once']
const Q_S: S[] = [
  { line: 10, note: 'Both texts are numbers', out: '', value: '"20", "35"', type: '&str', arms: ARMS4, taken: -1 },
  { line: 4, note: '? unwraps Ok(20) and carries on', out: '', value: 'Ok(20)', type: 'Result<u32, _>', arms: ARMS4, taken: 0 },
  { line: 6, note: 'Both parsed: the function returns Ok(55)', out: 'Ok(55)', value: 'Ok(55)', type: 'Result<u32, _>', arms: ARMS4, taken: 0 },
  { line: 5, note: 'Second call: "lots" fails, and ? returns the Err straight away', out: 'Ok(55)\nErr(ParseIntError { kind: InvalidDigit })', value: 'Err(…)', type: 'Result<u32, _>', arms: ARMS4, taken: 1 },
]

export default function MaybeAndErrors() {
  const steps: Step[] = [
    {
      title: 'A booking that might not exist',
      caption: 'Option: Some(seat) or None',
      body: (
        <>
          <p>
            A cinema app looks up a seat by name. Sometimes there’s no booking. Many languages return a special “null” for that, and programs crash when someone forgets to check. Rust has no null. A function that might have no answer returns an <code>Option</code>: either <code>Some(value)</code> or <code>None</code>.
          </p>
          <p>
            To get the seat out, you must <code>match</code> on both cases. Leave out the <code>None</code> arm and the program won’t compile.
          </p>
        </>
      ),
    },
    {
      title: 'An operation that might fail',
      caption: 'Result: Ok(value) or Err(reason)',
      body: (
        <>
          <p>
            Turning typed text into a number can fail. <code>parse</code> returns a <code>Result</code>: <code>Ok</code> with the number, or <code>Err</code> carrying the reason. The same rule applies: you handle both.
          </p>
          <Aside>Errors in Rust are ordinary values you return and inspect, not exceptions that fly up the program unseen.</Aside>
        </>
      ),
    },
    {
      title: 'Passing errors up with ?',
      caption: 'The ? operator: unwrap, or return the error',
      body: (
        <>
          <p>
            Matching every Result gets long. Inside a function that itself returns a Result, <code>?</code> does the common thing: if the value is <code>Ok</code>, unwrap it and carry on; if it’s <code>Err</code>, return that error from the function at once.
          </p>
          <Try>Step to the second call and watch the function stop at line 5.</Try>
        </>
      ),
    },
  ]
  const stage = (active: number) => {
    const [code, ss, lang] = active === 0 ? [OPT, OPT_S, 'Rust'] : active === 1 ? [RES, RES_S, 'Rust'] : [Q, Q_S, 'Rust']
    return <StepThrough key={active} code={code} steps={ss} lang={lang} hl="rust" draw={(i) => <MatchFig s={ss[i]} />} />
  }
  return (
    <TrackShell
      track="rust"
      lesson="maybe-and-errors"
      steps={steps}
      stage={stage}
      hint="Step through the run"
      takeaways={[
        'Rust has no null: a value that may be missing is an Option, Some(value) or None.',
        'An operation that may fail returns a Result, Ok(value) or Err(reason).',
        'match must cover every case, so forgetting the missing or failed case won’t compile.',
        'Inside a function returning Result, ? unwraps Ok or returns the Err immediately.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does find_seat("Ravi") return?',
          options: [<code>7</code>, <code>Some(7)</code>, <code>Ok(7)</code>],
          answer: 1,
          explain: 'find_seat returns an Option<u32>, so a found seat comes wrapped in Some.',
        },
        {
          kind: 'lines',
          prompt: 'The compiler rejects this match. Which line shows the problem? (Hint: what’s missing?)',
          code: `fn main() {\n    let seat: Option<u32> = None;\n    match seat {\n        Some(n) => println!("Seat {}", n),\n    }\n}`,
          lang: 'rust',
          answer: 3,
          explain: 'The match on line 3 doesn’t cover None. Rust requires every case to be handled (error E0004).',
        },
        {
          kind: 'choose',
          prompt: 'In a function returning Result, what does x? do when x is Err(e)?',
          options: ['Crashes the program', 'Returns Err(e) from the function immediately', 'Replaces it with 0 and continues'],
          answer: 1,
          explain: '? passes the error up to the caller, who decides what to do with it.',
        },
        {
          kind: 'choose',
          prompt: 'What does this print?',
          code: `let n: Result<u32, _> = "7".parse::<u32>();\nprintln!("{:?}", n);`,
          lang: 'rust',
          options: ['7', 'Ok(7)', 'Some(7)'],
          answer: 1,
          explain: 'parse returns a Result, and {:?} prints it with its Ok wrapper.',
        },
      ]}
    />
  )
}
