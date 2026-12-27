import { topics } from '../data/curriculum'
import { SHOW_BOOKS } from '../data/site'
import { recordId, tracks } from '../data/tracks'
import { MARKS, streakOf, today, useProgress } from '../lib/progress'
import { Seal } from './Seal'

const GLYPH: Record<string, string> = {
  'first-lesson': 'i',
  'first-run': '>_',
  'checks-5': '5',
  'checks-25': '25',
  'streak-3': '3d',
  'streak-7': '7d',
  'book-1': 'I',
  'book-2': 'II',
  'book-3': 'III',
  'book-4': 'IV',
  'whole-book': '∞',
  'practice-1': '✓',
  'practice-10': '10',
  'practice-30': '30',
  'track-python': 'Py',
  'track-sql': 'SQL',
  'track-javascript': 'JS',
  'track-rust': 'Rs',
  'track-go': 'Go',
}

/** Last twelve weeks as a register: one square per day, Monday at the top. */
function register(days: string[]) {
  const set = new Set(days)
  const now = new Date(today() + 'T00:00:00')
  const dow = (now.getDay() + 6) % 7
  const start = new Date(now.getTime() - (7 * 11 + dow) * 86400000)
  const out: { key: string; on: boolean; today: boolean; future: boolean }[] = []
  for (let i = 0; i < 84; i++) {
    const d = new Date(start.getTime() + i * 86400000)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    out.push({ key, on: set.has(key), today: key === today(), future: d > now })
  }
  return out
}

/** The reader's own record, kept in this browser. */
export function Record() {
  const s = useProgress()
  const ids = SHOW_BOOKS
    ? topics.filter((x) => x.status === 'live' && x.lesson).map((x) => x.lesson!.id)
    : tracks.filter((t) => t.status === 'open').flatMap((t) => t.lessons.map((l) => recordId(t.id, l.id)))
  const live = ids
  const finished = ids.filter((id) => s.lessons[id]?.completed).length
  const correct = Object.values(s.checks).filter(Boolean).length
  const solved = Object.values(s.practice ?? {}).filter(Boolean).length
  const { current, longest } = streakOf(s.days)
  return (
    <>
      <div className="figures">
        <div>
          <div className="v">
            {finished}
            <span className="of">/{live.length}</span>
          </div>
          <div className="k">lessons you have finished</div>
        </div>
        <div>
          <div className="v">{current}</div>
          <div className="k">days in a row, longest {longest}</div>
        </div>
        <div>
          <div className="v">{correct + solved}</div>
          <div className="k">checks and practice problems solved</div>
        </div>
        <div>
          <div className="v">{Object.keys(s.marks).length}</div>
          <div className="k">marks of {MARKS.length}</div>
        </div>
      </div>
      <div className="register" aria-label="Days you read in the last twelve weeks">
        {register(s.days).map((d) => (
          <span key={d.key} title={d.key} className={(d.on ? 'on' : '') + (d.today ? ' today' : '')} style={d.future ? { visibility: 'hidden' } : undefined} />
        ))}
      </div>
      <p className="label" style={{ margin: '0 0 8px' }}>
        Twelve weeks, one square a day
      </p>
      <div className="seals">
        {MARKS.map((m) => (
          <div className="seal" key={m.id}>
            <Seal glyph={GLYPH[m.id] ?? '·'} earned={!!s.marks[m.id]} />
            <div>
              <div className="t">{m.title}</div>
              <div className="d">{s.marks[m.id] ? `Earned ${s.marks[m.id]}` : m.detail}</div>
            </div>
          </div>
        ))}
      </div>
      <p style={{ color: 'var(--ink-3)', fontSize: 14 }}>
        Your record is kept in this browser, and saved to your account when you sign in.{' '}
        <button
          className="btn small"
          onClick={() => {
            if (window.confirm('Clear your reading record in this browser?')) s.reset()
          }}
        >
          Clear it
        </button>
      </p>
    </>
  )
}
