import { GoCounter, type CounterChallenge } from '../../components/play/GoCounter'

const challenges: CounterChallenge[] = [
  {
    goal: 'Serve all 12 tickets. Right now the clerks never hear that the queue is finished. Fix it and press Run.',
    done: (s) => s.close && s.wait,
    hint: 'Tick close(queue). A range loop over a channel only ends when the channel is closed.',
    win: 'close told every clerk “no more tickets”, so their loops ended and wg.Wait() could return.',
  },
  {
    goal: 'The office is busy. Serve all 12 tickets in 3 rounds or fewer.',
    done: (s) => s.close && s.wait && Math.ceil(12 / s.clerks) <= 3,
    hint: 'More clerks means more tickets each round. 12 tickets in 3 rounds needs 4 clerks.',
    win: 'Four goroutines, one queue: the work split itself up.',
  },
  {
    goal: 'Untick wg.Wait() and press Run. What does main do when it doesn’t wait?',
    done: (s) => s.close && !s.wait,
    hint: 'Untick wg.Wait(), keep close(queue) ticked, and run it.',
    win: 'main printed “served: 0” and quit, taking every clerk with it. That’s why you wait.',
  },
]

export const ticketCounterPlay = <GoCounter id="track/go/ticket-counter" challenges={challenges} start={{ clerks: 2, close: false, wait: true }} />
