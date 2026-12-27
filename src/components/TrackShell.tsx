import { allGroups } from '../data/groups'
import { findTrackLesson, recordId } from '../data/tracks'
import { LessonShell, type LessonHead, type ShellProps } from './ChapterShell'

/** The lesson shell for a language track lesson: same reading engine, track heading and pager. */
export function TrackShell({ track, lesson, ...props }: Omit<ShellProps, 'id'> & { track: string; lesson: string }) {
  const found = findTrackLesson(track, lesson)
  if (!found) return null
  const { track: t, lesson: l, index } = found
  const prev = index > 0 ? t.lessons[index - 1] : null
  const next = index < t.lessons.length - 1 ? t.lessons[index + 1] : null
  const head: LessonHead = {
    running: [
      <>{t.name} track</>,
      <>
        Lesson {index + 1} of {t.lessons.length}
      </>,
    ],
    title: l.title,
    summary: l.summary,
    minutes: l.minutes,
    facts: [
      ['Situation', l.world],
      ['Code', t.runNote],
    ],
    figNo: `${t.name.slice(0, 2).toUpperCase()}${index + 1}`,
    prev: prev ? { to: `/track/${t.id}/${prev.id}`, title: prev.title } : null,
    next: next ? { to: `/track/${t.id}/${next.id}`, title: next.title } : { to: `/track/${t.id}`, title: `The ${t.name} track`, label: 'Back to' },
    source: (
      <>
        Manifold’s language tracks are separate from the book. Each lesson starts from a real situation, draws the idea, and ends with problems checked right here in the page. New lessons are added over time.
      </>
    ),
    groups: allGroups,
  }
  return <LessonShell {...props} id={recordId(t.id, l.id)} head={head} />
}
