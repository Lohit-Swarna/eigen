import { Aside, Try, type Step } from '../../components/ChapterShell'
import { StepThrough, type PreparedStep } from '../../components/StepThrough'
import { TrackShell } from '../../components/TrackShell'
import { indigo, ink, ink2, ink3, ochre, paper3, rule, vermilion } from '../../lib/palette'

interface Lane {
  name: string
  doing: string
  state: 'run' | 'wait' | 'done' | 'idle'
}
type S = PreparedStep & { lanes: Lane[]; chan: string; queue?: string[] }

function Counter({ s }: { s: S }) {
  const col = { run: ink, wait: ochre, done: ink3, idle: rule }
  return (
    <svg viewBox="0 0 660 260" role="img" aria-label="Goroutines as clerks, with a channel passing tickets between them">
      {s.lanes.map((l, i) => (
        <g key={l.name}>
          <text x={20} y={44 + i * 62} fontSize={13} fill={ink} className="mono">
            {l.name}
          </text>
          <rect x={130} y={24 + i * 62} width={250} height={34} fill={l.state === 'run' ? paper3 : '#faf8f3'} stroke={col[l.state]} strokeDasharray={l.state === 'wait' ? '4 3' : undefined} className="anim" />
          <text x={142} y={46 + i * 62} fontSize={12} fill={l.state === 'done' ? ink3 : ink} className="mono">
            {l.doing}
          </text>
          <text x={390} y={46 + i * 62} fontSize={11} fill={col[l.state]}>
            {l.state === 'run' ? 'running' : l.state === 'wait' ? 'waiting' : l.state === 'done' ? 'finished' : ''}
          </text>
        </g>
      ))}
      <text x={470} y={34} fontSize={12} fill={ink3} className="mono">
        CHANNEL queue
      </text>
      <rect x={470} y={44} width={170} height={48} fill="#faf8f3" stroke={indigo} />
      <text x={482} y={74} fontSize={14} fill={s.chan === 'closed' ? vermilion : indigo} className="mono">
        {s.chan || 'empty'}
      </text>
      <text x={470} y={120} fontSize={11} fill={ink2}>
        An unbuffered channel holds nothing:
      </text>
      <text x={470} y={136} fontSize={11} fill={ink2}>
        a send waits until someone receives.
      </text>
    </svg>
  )
}

const CODE = `func serve(clerk int, queue chan int, wg *sync.WaitGroup) {
	defer wg.Done()
	for ticket := range queue {
		fmt.Println("clerk", clerk, "serves ticket", ticket)
	}
}

func main() {
	queue := make(chan int)
	var wg sync.WaitGroup
	for c := 1; c <= 2; c++ {
		wg.Add(1)
		go serve(c, queue, &wg)
	}
	for t := 1; t <= 3; t++ {
		queue <- t
	}
	close(queue)
	wg.Wait()
}`

const M = (doing: string, state: Lane['state']): Lane => ({ name: 'main', doing, state })
const C = (n: number, doing: string, state: Lane['state']): Lane => ({ name: `clerk ${n}`, doing, state })
const STEPS: S[] = [
  { line: 9, note: 'main makes an empty channel', out: '', chan: '', lanes: [M('make(chan int)', 'run'), C(1, '', 'idle'), C(2, '', 'idle')] },
  { line: 13, note: 'go starts each clerk as a goroutine, running alongside main', out: '', chan: '', lanes: [M('starting clerks', 'run'), C(1, 'range queue', 'wait'), C(2, 'range queue', 'wait')] },
  { line: 16, note: 'main sends ticket 1; clerk 1 takes it', out: '', chan: '1 →', lanes: [M('queue <- 1', 'run'), C(1, 'got ticket 1', 'run'), C(2, 'range queue', 'wait')] },
  { line: 4, note: 'clerk 1 serves while clerk 2 takes ticket 2', out: 'clerk 1 serves ticket 1', chan: '2 →', lanes: [M('queue <- 2', 'run'), C(1, 'serving 1', 'run'), C(2, 'got ticket 2', 'run')] },
  { line: 4, note: 'Ticket 3 goes to whichever clerk is free first', out: 'clerk 1 serves ticket 1\nclerk 2 serves ticket 2\nclerk 1 serves ticket 3', chan: '3 →', lanes: [M('queue <- 3', 'run'), C(1, 'serving 3', 'run'), C(2, 'range queue', 'wait')] },
  { line: 18, note: 'close says no more tickets; both loops end', out: 'clerk 1 serves ticket 1\nclerk 2 serves ticket 2\nclerk 1 serves ticket 3', chan: 'closed', lanes: [M('close(queue)', 'run'), C(1, 'wg.Done()', 'done'), C(2, 'wg.Done()', 'done')] },
  { line: 19, note: 'Wait returns once both clerks have called Done', out: 'clerk 1 serves ticket 1\nclerk 2 serves ticket 2\nclerk 1 serves ticket 3', chan: 'closed', lanes: [M('wg.Wait() returns', 'done'), C(1, 'finished', 'done'), C(2, 'finished', 'done')] },
]

export default function TicketCounter() {
  const steps: Step[] = [
    {
      title: 'Several clerks, one queue',
      caption: 'Two goroutines take tickets from one channel',
      body: (
        <>
          <p>
            A railway booking office opens two counters for one queue. Each clerk calls the next ticket whenever they’re free. Go was designed for programs shaped like this: servers handling many requests at once.
          </p>
          <p>
            The program uses the <code>fmt</code> and <code>sync</code> packages; their import lines are left out of the figure. <code>go serve(…)</code> starts a <strong>goroutine</strong>, a function running alongside the rest of the program. Goroutines are cheap: a server can run hundreds of thousands of them.
          </p>
        </>
      ),
    },
    {
      title: 'Channels pass the work',
      caption: 'A send waits for a receive',
      body: (
        <>
          <p>
            Goroutines hand work to each other through a <strong>channel</strong>. <code>queue &lt;- t</code> sends a ticket; <code>for ticket := range queue</code> receives tickets until the channel is closed.
          </p>
          <p>
            This channel has no buffer, so each send waits until a clerk is ready to receive. The queue is the channel itself: no shared list, no locks.
          </p>
          <Aside>Go’s motto: don’t communicate by sharing memory; share memory by communicating.</Aside>
        </>
      ),
    },
    {
      title: 'Waiting for everyone to finish',
      caption: 'close, then WaitGroup',
      body: (
        <>
          <p>
            <code>close(queue)</code> tells the clerks there are no more tickets, so their loops end. A <code>sync.WaitGroup</code> counts running clerks: <code>Add(1)</code> for each, <code>Done()</code> as each finishes, and <code>Wait()</code> blocks main until the count is zero.
          </p>
          <p>Without the Wait, main could return first and the program would end with tickets still being served.</p>
          <Try>This is one possible run. Real runs may print the lines in a different order, because the clerks really do run at the same time.</Try>
        </>
      ),
    },
  ]
  const stage = (active: number) => <StepThrough key={active} code={CODE} steps={active === 0 ? STEPS.slice(0, 3) : active === 1 ? STEPS.slice(0, 5) : STEPS} lang="Go" hl="go" draw={(i) => <Counter s={STEPS[i]} />} />
  return (
    <TrackShell
      track="go"
      lesson="ticket-counter"
      steps={steps}
      stage={stage}
      hint="Step through one possible run"
      takeaways={[
        'go f() starts f as a goroutine that runs alongside the rest of the program.',
        'Channels pass values between goroutines; on an unbuffered channel a send waits for a receive.',
        'range over a channel receives until the channel is closed.',
        'sync.WaitGroup lets main wait until every goroutine has finished.',
        'Goroutines really run at the same time, so the order of their output can change between runs.',
      ]}
      practice={[
        {
          kind: 'choose',
          prompt: 'What happens if main forgets the line close(queue)?',
          options: ['Nothing changes', 'The clerks wait forever for more tickets, and wg.Wait() never returns', 'The tickets are served twice'],
          answer: 1,
          explain: 'range only stops when the channel is closed. Go detects that every goroutine is stuck and stops with “all goroutines are asleep - deadlock!”.',
        },
        {
          kind: 'lines',
          prompt: 'This program can end before any ticket is printed. Which line is missing its partner?',
          code: `func main() {\n\tqueue := make(chan int, 3)\n\tgo func() {\n\t\tfor t := range queue {\n\t\t\tfmt.Println("serving", t)\n\t\t}\n\t}()\n\tqueue <- 1\n\tclose(queue)\n}`,
          lang: 'go',
          answer: 3,
          explain: 'The goroutine started on line 3 is never waited for. With a buffered channel the sends don’t wait either, so main can return first. Add a WaitGroup (or a done channel).',
        },
        {
          kind: 'choose',
          prompt: 'On an unbuffered channel, when does queue <- 5 finish?',
          options: ['Immediately', 'When another goroutine receives the 5', 'When the channel is closed'],
          answer: 1,
          explain: 'Unbuffered channels hand values over directly, so the sender waits for a receiver.',
        },
      ]}
    />
  )
}
