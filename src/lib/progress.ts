import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { tracks } from '../data/tracks'
import { SHOW_BOOKS } from '../data/site'

/**
 * The reader's record, kept in this browser (localStorage). When the reader
 * signs in, src/lib/account/store.ts also saves it to their account.
 */
export interface LessonRecord {
  seen: number[]
  total: number
  completed?: string
}

export interface MarkDef {
  id: string
  title: string
  detail: string
}

const ALL_MARKS: MarkDef[] = [
  { id: 'first-lesson', title: 'First lesson', detail: 'Read a lesson to the end.' },
  { id: 'first-run', title: 'First program', detail: 'Ran code in the browser.' },
  { id: 'practice-1', title: 'First solve', detail: 'Solved a practice problem.' },
  { id: 'practice-10', title: 'Ten solves', detail: 'Solved ten practice problems.' },
  { id: 'practice-30', title: 'Thirty solves', detail: 'Solved thirty practice problems.' },
  { id: 'checks-5', title: 'Five checks', detail: 'Answered five checks correctly.' },
  { id: 'checks-25', title: 'Twenty-five checks', detail: 'Answered twenty-five checks correctly.' },
  { id: 'streak-3', title: 'Three days', detail: 'Read on three days in a row.' },
  { id: 'streak-7', title: 'A full week', detail: 'Read on seven days in a row.' },
  { id: 'book-1', title: 'Book I', detail: 'Finished every lesson in Python for Beginners.' },
  { id: 'book-2', title: 'Book II', detail: 'Finished every lesson in Python for Data Analysis.' },
  { id: 'book-3', title: 'Book III', detail: 'Finished every lesson in Python Machine Learning.' },
  { id: 'book-4', title: 'Book IV', detail: 'Finished every lesson in Python Data Science.' },
  { id: 'whole-book', title: 'The whole book', detail: 'Finished every lesson on the book.' },
  ...tracks
    .filter((t) => t.status === 'open')
    .map((t) => ({ id: `track-${t.id}`, title: `${t.name} track`, detail: `Finished every ${t.name} lesson so far.` })),
]

/** Book marks are hidden while the books are off the site. */
export const MARKS = SHOW_BOOKS ? ALL_MARKS : ALL_MARKS.filter((m) => !m.id.startsWith('book-') && m.id !== 'whole-book')

export const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

export function streakOf(days: string[], now = today()): { current: number; longest: number } {
  const set = new Set(days)
  const dayMs = 86400000
  const toDate = (s: string) => new Date(s + 'T00:00:00')
  const key = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  let current = 0
  let d = toDate(now)
  if (!set.has(now)) d = new Date(d.getTime() - dayMs)
  while (set.has(key(d))) {
    current++
    d = new Date(d.getTime() - dayMs)
  }
  const sorted = [...set].sort()
  let longest = 0
  let run = 0
  let prev: Date | null = null
  for (const s of sorted) {
    const cur = toDate(s)
    run = prev && Math.round((cur.getTime() - prev.getTime()) / dayMs) === 1 ? run + 1 : 1
    longest = Math.max(longest, run)
    prev = cur
  }
  return { current, longest }
}

interface State {
  lessons: Record<string, LessonRecord>
  days: string[]
  checks: Record<string, boolean>
  practice: Record<string, boolean>
  pythonRuns: number
  marks: Record<string, string>
  toast: { title: string; detail: string; at: number } | null
  seeScene: (lesson: string, scene: number, total: number) => void
  complete: (lesson: string, title: string) => void
  answer: (id: string, correct: boolean) => void
  solve: (id: string, ok: boolean) => void
  ranPython: () => void
  award: (groups: Record<string, string[]>) => void
  dismiss: () => void
  reset: () => void
}

const markTitle = (id: string) => MARKS.find((m) => m.id === id)?.title ?? id

export const useProgress = create<State>()(
  persist(
    (set, get) => ({
      lessons: {},
      days: [],
      checks: {},
      practice: {},
      pythonRuns: 0,
      marks: {},
      toast: null,
      seeScene: (lesson, scene, total) => {
        const rec = get().lessons[lesson] ?? { seen: [], total }
        if (rec.seen.includes(scene) && rec.total === total) return
        const seen = rec.seen.includes(scene) ? rec.seen : [...rec.seen, scene].sort((a, b) => a - b)
        const d = today()
        set({ lessons: { ...get().lessons, [lesson]: { ...rec, seen, total } }, days: get().days.includes(d) ? get().days : [...get().days, d] })
      },
      complete: (lesson, title) => {
        const rec = get().lessons[lesson] ?? { seen: [], total: 0 }
        if (rec.completed) return
        set({ lessons: { ...get().lessons, [lesson]: { ...rec, completed: today() } }, toast: { title: 'Lesson finished', detail: title, at: Date.now() } })
      },
      answer: (id, correct) => {
        if (get().checks[id] === true) return
        set({ checks: { ...get().checks, [id]: correct } })
      },
      solve: (id, ok) => {
        if (get().practice[id] === true) return
        const d = today()
        set({ practice: { ...get().practice, [id]: ok }, days: get().days.includes(d) ? get().days : [...get().days, d] })
      },
      ranPython: () => set({ pythonRuns: get().pythonRuns + 1 }),
      award: (groups) => {
        const s = get()
        const earned: string[] = []
        const has = (id: string) => !!s.marks[id]
        const done = (id: string) => !!s.lessons[id]?.completed
        const correct = Object.values(s.checks).filter(Boolean).length
        const solved = Object.values(s.practice).filter(Boolean).length
        const books = Object.entries(groups).filter(([k]) => k.startsWith('book-')).flatMap(([, v]) => v)
        const { current } = streakOf(s.days)
        const want: [string, boolean][] = [
          ['first-lesson', Object.values(s.lessons).some((l) => l.completed)],
          ['first-run', s.pythonRuns > 0],
          ['checks-5', correct >= 5],
          ['checks-25', correct >= 25],
          ['streak-3', current >= 3],
          ['streak-7', current >= 7],
          ['practice-1', solved >= 1],
          ['practice-10', solved >= 10],
          ['practice-30', solved >= 30],
          ...Object.entries(groups).map(([k, ids]): [string, boolean] => [k, ids.length > 0 && ids.every(done)]),
          ['whole-book', books.length > 0 && books.every(done)],
        ]
        for (const [id, ok] of want) if (ok && !has(id) && MARKS.some((m) => m.id === id)) earned.push(id)
        if (!earned.length) return
        const marks = { ...s.marks }
        for (const id of earned) marks[id] = today()
        set({ marks, toast: { title: earned.length === 1 ? 'Mark earned' : `${earned.length} marks earned`, detail: earned.map(markTitle).join(' · '), at: Date.now() } })
      },
      dismiss: () => set({ toast: null }),
      reset: () => set({ lessons: {}, days: [], checks: {}, practice: {}, pythonRuns: 0, marks: {}, toast: null }),
    }),
    {
      name: 'manifold-record',
      version: 2,
      migrate: (old) => ({ practice: {}, ...(old as object) }) as State,
      partialize: (s) => ({ lessons: s.lessons, days: s.days, checks: s.checks, practice: s.practice, pythonRuns: s.pythonRuns, marks: s.marks }),
    },
  ),
)
