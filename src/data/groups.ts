import { topics } from './curriculum'
import { recordId, tracks } from './tracks'

/**
 * Lesson ids per book and per track, for the marks in the reader's record.
 * Keys: book-1 … book-4 and track-<id>.
 */
export function allGroups(): Record<string, string[]> {
  const out: Record<string, string[]> = { 'book-1': [], 'book-2': [], 'book-3': [], 'book-4': [] }
  for (const x of topics) if (x.lesson && x.status === 'live') out[`book-${x.book}`].push(x.lesson.id)
  for (const t of tracks) if (t.lessons.length) out[`track-${t.id}`] = t.lessons.map((l) => recordId(t.id, l.id))
  return out
}
