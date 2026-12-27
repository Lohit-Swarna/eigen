/**
 * Language tracks: short, practical courses in programming languages, separate
 * from the book curriculum. Each lesson opens on a real-world situation, draws
 * the language's core idea, runs code where the browser can, and ends with
 * practice problems checked in the page.
 *
 * This file is plain data (no imports) so scripts can read it.
 * To add a lesson: write src/tracks/<track>/<lesson>.tsx, then add it here.
 */
export type RunMode = 'live' | 'traced'

export interface TrackLesson {
  id: string
  title: string
  /** the real-world situation the lesson opens on */
  world: string
  summary: string
  minutes: number
  released: string
}

export interface Track {
  id: string
  name: string
  /** one line on what the language is for */
  tagline: string
  /** how code runs in the lessons: live in the page, or stepped through from prepared runs */
  run: RunMode
  runNote: string
  status: 'open' | 'planned'
  lessons: TrackLesson[]
}

export const tracks: Track[] = [
  {
    id: 'python',
    name: 'Python',
    tagline: 'The language of data work, scripts and automation.',
    run: 'live',
    runNote: 'Real Python 3 runs in the page.',
    status: 'open',
    lessons: [
      { id: 'text-cleaning', title: 'Cleaning names from a sign-up form', world: 'A college fest’s registration form, full of messy typing', summary: 'Strip, slice, split and f-strings, traced in memory, until three hundred messy names are badge-ready.', minutes: 12, released: '2026-12-27' },
      { id: 'counting-with-dicts', title: 'Counting votes with dictionaries', world: 'A class election counted from paper slips', summary: 'Tallies, Counter, ranking by value and a tally per classroom, step by step.', minutes: 11, released: '2026-12-27' },
    ],
  },
  {
    id: 'sql',
    name: 'SQL',
    tagline: 'The language for asking databases questions.',
    run: 'live',
    runNote: 'A real SQLite database runs in the page.',
    status: 'open',
    lessons: [
      { id: 'finding-trains', title: 'Reading a railway timetable', world: 'An enquiry counter answering “which train?” all day', summary: 'SELECT, WHERE, ORDER BY, LIKE and BETWEEN on a real timetable database in the page.', minutes: 12, released: '2026-12-27' },
      { id: 'joining-orders', title: 'Orders, customers and joins', world: 'A food delivery app’s orders and customers', summary: 'Watch orders find their customers by id, then JOIN, LEFT JOIN and group across tables.', minutes: 13, released: '2026-12-27' },
    ],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    tagline: 'The language of the web page you are reading.',
    run: 'live',
    runNote: 'Your browser runs the code directly.',
    status: 'open',
    lessons: [
      { id: 'cart-totals', title: 'A shopping cart that adds itself up', world: 'The cart on an online stationery shop', summary: 'Arrays of objects flow through filter, map and reduce into one total.', minutes: 10, released: '2026-12-27' },
      { id: 'waiting-for-food', title: 'Waiting without freezing', world: 'A food delivery page that keeps updating while it waits', summary: 'One thread, the event loop’s queues, and async/await, stepped through and then run.', minutes: 12, released: '2026-12-27' },
    ],
  },
  {
    id: 'rust',
    name: 'Rust',
    tagline: 'Fast, low-level code where the compiler guards your memory.',
    run: 'traced',
    runNote: 'Programs are stepped through from prepared runs; practice is checked in the page.',
    status: 'open',
    lessons: [
      { id: 'ownership', title: 'Ownership: one book, one borrower', world: 'A library where each book is with one person at a time', summary: 'Moves, borrows and mutable borrows drawn on the stack and heap, and the compiler error that guards them.', minutes: 13, released: '2026-12-27' },
      { id: 'maybe-and-errors', title: 'Maybe there’s a booking: Option and Result', world: 'A cinema app looking up seats and reading typed ages', summary: 'No null in Rust: Option, Result, match and the ? operator, stepped through.', minutes: 11, released: '2026-12-27' },
    ],
  },
  {
    id: 'go',
    name: 'Go',
    tagline: 'Simple, quick-to-build servers and tools, with concurrency built in.',
    run: 'traced',
    runNote: 'Programs are stepped through from prepared runs; practice is checked in the page.',
    status: 'open',
    lessons: [
      { id: 'ticket-counter', title: 'Two clerks, one queue: goroutines and channels', world: 'A railway booking office opening a second counter', summary: 'Goroutines take tickets from a channel, and a WaitGroup waits for them to finish.', minutes: 12, released: '2026-12-27' },
      { id: 'payments', title: 'A payment that can fail: structs and errors', world: 'A wallet app refusing a payment it can’t cover', summary: 'Structs, methods on pointers, and the if err != nil habit that keeps balances right.', minutes: 10, released: '2026-12-27' },
    ],
  },
  { id: 'typescript', name: 'TypeScript', tagline: 'JavaScript with types that catch mistakes before they run.', run: 'live', runNote: '', status: 'planned', lessons: [] },
  { id: 'java', name: 'Java', tagline: 'Large, long-lived systems in banks, phones and enterprises.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'c', name: 'C', tagline: 'The language underneath operating systems and devices.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'cpp', name: 'C++', tagline: 'Games, browsers and anything that must be very fast.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'r', name: 'R', tagline: 'Statistics and charts, by statisticians.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'kotlin', name: 'Kotlin', tagline: 'Modern Android apps and server code.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
  { id: 'swift', name: 'Swift', tagline: 'Apps for iPhone, iPad and Mac.', run: 'traced', runNote: '', status: 'planned', lessons: [] },
]

export const trackById = (id: string) => tracks.find((t) => t.id === id)
/** Lesson ids in the reading record are namespaced so they never clash with book lessons. */
export const recordId = (track: string, lesson: string) => `track/${track}/${lesson}`
export const findTrackLesson = (track: string, lesson: string) => {
  const t = trackById(track)
  const i = t ? t.lessons.findIndex((l) => l.id === lesson) : -1
  return t && i >= 0 ? { track: t, lesson: t.lessons[i], index: i } : null
}
