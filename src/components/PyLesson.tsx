import type { ReactNode } from 'react'
import type { PracticeItem } from './Practice'
import { TrackShell } from './TrackShell'
import { traced, type TracedScene } from './python/traced'

/**
 * A Python track lesson from content alone: scenes (traced programs or figures),
 * a lab seeded with snippets.lab, a summary and practice.
 */
export function PyLesson(props: {
  lesson: string
  snippets: Record<string, string>
  snapshots: unknown
  scenes: TracedScene[]
  lab: { title?: string; caption?: string; body: ReactNode }
  takeaways: string[]
  practice: PracticeItem[]
  hint?: string
}) {
  const { steps, stage } = traced(props.snippets, props.snapshots, props.scenes, { title: props.lab.title ?? 'Your turn', caption: props.lab.caption ?? 'Edit it and run it', body: props.lab.body })
  return <TrackShell track="python" lesson={props.lesson} steps={steps} stage={stage} hint={props.hint ?? 'Click a line to step'} takeaways={props.takeaways} practice={props.practice} />
}
