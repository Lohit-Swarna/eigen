import { TracePlayer } from '../python/TracePlayer'
import type { Trace } from '../../lib/python/types'

/** The traced Python run of a snippet, for a scene's "Inside Python" tab. */
export function pyInside(snippets: Record<string, string>, snapshots: unknown, key: string) {
  const traces = snapshots as Record<string, Trace>
  return <TracePlayer key={key} code={snippets[key]} trace={traces[key]} />
}
