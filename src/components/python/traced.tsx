import type { ReactNode } from 'react'
import { PythonLab, TracePlayer } from './TracePlayer'
import type { Trace } from '../../lib/python/types'
import type { Step } from '../ChapterShell'

/** One scene of a traced lesson: a program from snippets.json and the words beside it. */
export interface TracedScene {
  key: string
  title: string
  caption?: string
  body: ReactNode
}

/**
 * Builds the steps and the figure for a lesson whose figures are traced Python
 * programs. The last scene is always the lab, seeded with snippets.lab.
 */
export function traced(snippets: Record<string, string>, snapshots: unknown, scenes: TracedScene[], lab: { title: string; caption?: string; body: ReactNode }) {
  const traces = snapshots as Record<string, Trace>
  const steps: Step[] = [...scenes.map(({ title, caption, body }) => ({ title, caption, body })), lab]
  const stage = (active: number) => {
    if (active >= scenes.length) return <PythonLab initial={snippets.lab} />
    const key = scenes[active].key
    return <TracePlayer key={key} code={snippets[key]} trace={traces[key]} />
  }
  return { steps, stage }
}
