import { Aside, Try, type Step } from '../../components/ChapterShell'
import { StepThrough, type PreparedStep } from '../../components/StepThrough'
import { TrackShell } from '../../components/TrackShell'
import { indigo, ink, ink2, ink3, paper3, rule, vermilion } from '../../lib/palette'

type S = PreparedStep & { balance: number; err: string | null; call?: string }

function Wallet({ s }: { s: S }) {
  return (
    <svg viewBox="0 0 660 230" role="img" aria-label="An account balance and the error returned by a payment">
      <text x={30} y={34} fontSize={12} fill={ink3} className="mono">
        acct · Account struct
      </text>
      <rect x={30} y={44} width={250} height={110} fill="#faf8f3" stroke={ink} />
      <text x={44} y={78} fontSize={13} fill={ink2} className="mono">
        Owner
      </text>
      <text x={266} y={78} textAnchor="end" fontSize={14} fill={ink} className="mono">
        "Asha"
      </text>
      <line x1={30} x2={280} y1={98} y2={98} stroke={rule} />
      <text x={44} y={130} fontSize={13} fill={ink2} className="mono">
        Balance
      </text>
      <text x={266} y={132} textAnchor="end" fontSize={22} fill={indigo} className="mono" key={s.balance}>
        <tspan className="fade">{s.balance}</tspan>
      </text>
      <text x={340} y={34} fontSize={12} fill={ink3} className="mono">
        {s.call ?? 'returned error'}
      </text>
      <rect x={340} y={44} width={290} height={50} fill={s.err ? '#f6e6df' : paper3} stroke={s.err ? vermilion : rule} className="anim" />
      <text x={354} y={75} fontSize={14} fill={s.err ? vermilion : ink2} className="mono">
        {s.err ?? 'nil (no error)'}
      </text>
    </svg>
  )
}

const CODE = `type Account struct {
	Owner   string
	Balance int
}

func (a *Account) Pay(amount int) error {
	if amount > a.Balance {
		return errors.New("insufficient balance")
	}
	a.Balance -= amount
	return nil
}

func main() {
	acct := Account{Owner: "Asha", Balance: 500}
	if err := acct.Pay(200); err != nil {
		fmt.Println("failed:", err)
	}
	if err := acct.Pay(400); err != nil {
		fmt.Println("failed:", err)
	}
	fmt.Println(acct.Owner, acct.Balance)
}`
const STEPS: S[] = [
  { line: 15, note: 'A struct groups the account’s fields', out: '', balance: 500, err: null, call: 'no call yet' },
  { line: 10, note: 'Pay(200): enough money, so the balance drops', out: '', balance: 300, err: null, call: 'acct.Pay(200)' },
  { line: 11, note: 'Pay returns nil: no error', out: '', balance: 300, err: null, call: 'acct.Pay(200)' },
  { line: 8, note: 'Pay(400): too much, so Pay returns an error and changes nothing', out: '', balance: 300, err: 'insufficient balance', call: 'acct.Pay(400)' },
  { line: 20, note: 'main checks err != nil and reports it', out: 'failed: insufficient balance', balance: 300, err: 'insufficient balance', call: 'acct.Pay(400)' },
  { line: 22, note: 'The account is still consistent', out: 'failed: insufficient balance\nAsha 300', balance: 300, err: null, call: 'done' },
]

export default function Payments() {
  const steps: Step[] = [
    {
      title: 'A payment that can fail',
      caption: 'A struct with an owner and a balance',
      body: (
        <>
          <p>
            A UPI-style wallet app moves money many times a second, and some payments must fail: not enough balance, a blocked account, a bank that doesn’t answer. In Go, failure is part of a function’s signature.
          </p>
          <p>
            First the data. A <code>struct</code> groups named fields into one type, here an <code>Account</code> with an <code>Owner</code> and a <code>Balance</code>.
          </p>
        </>
      ),
    },
    {
      title: 'Errors are returned values',
      caption: 'Pay returns error: nil when it worked',
      body: (
        <>
          <p>
            <code>Pay</code> is a <strong>method</strong> on <code>*Account</code>: the <code>*</code> means it works on the real account, not a copy, so it can change the balance. It returns an <code>error</code>, which is <code>nil</code> when all went well.
          </p>
          <p>
            Notice the order inside Pay: check first, change second. A failed payment leaves the balance exactly as it was.
          </p>
          <Aside>Go has no exceptions for ordinary failures. The error comes back like any other value, so you can see every place it can happen.</Aside>
        </>
      ),
    },
    {
      title: 'if err != nil',
      caption: 'Check every error where it happens',
      body: (
        <>
          <p>
            The line you’ll write most in Go is <code>if err != nil</code>. It sits right after the call, so the handling is next to the thing that failed: report it, retry, or return it to your own caller.
          </p>
          <Try>Step to line 20 to see the second payment refused.</Try>
        </>
      ),
    },
  ]
  const stage = (active: number) => <StepThrough key={active} code={CODE} steps={active === 0 ? STEPS.slice(0, 1) : active === 1 ? STEPS.slice(0, 4) : STEPS} lang="Go" hl="go" draw={(i) => <Wallet s={STEPS[i]} />} />
  return (
    <TrackShell
      track="go"
      lesson="payments"
      steps={steps}
      stage={stage}
      hint="Step through the payments"
      takeaways={[
        'A struct groups named fields into one type.',
        'A method on *T works on the real value and can change it.',
        'Functions that can fail return an error as their last result; nil means success.',
        'Check with if err != nil right after the call, and check before you change anything.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What does the program print last?',
          options: ['Asha 500', 'Asha 300', 'Asha -100'],
          answer: 1,
          explain: 'The first payment of 200 succeeds; the 400 payment is refused before the balance changes.',
        },
        {
          kind: 'lines',
          prompt: 'In this version a refused payment still takes the money. Which line is in the wrong place?',
          code: `func (a *Account) Pay(amount int) error {\n\ta.Balance -= amount\n\tif a.Balance < 0 {\n\t\treturn errors.New("insufficient balance")\n\t}\n\treturn nil\n}`,
          lang: 'go',
          answer: 2,
          explain: 'The balance is changed before the check, so the error comes back after the damage is done. Check first, then subtract.',
        },
        {
          kind: 'choose',
          prompt: 'Pay is written as func (a Account) Pay(…), without the *. What happens to acct.Balance after a successful Pay(200)?',
          options: ['It drops by 200', 'It stays the same, because Pay changed a copy', 'It doesn’t compile'],
          answer: 1,
          explain: 'A method on Account (not *Account) receives a copy, so changes inside it are lost.',
        },
      ]}
    />
  )
}
