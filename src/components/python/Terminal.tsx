import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../../lib/quality'

export interface TermLine {
  kind: 'cmd' | 'out' | 'note'
  text: string
  /** prompt shown before a command, e.g. "$" or ">>>" */
  prompt?: string
}

/** A terminal drawn as a figure, typing its lines out once, then holding. */
export function Terminal({ title, lines }: { title: string; lines: TermLine[] }) {
  const [shown, setShown] = useState(prefersReducedMotion() ? lines.length : 0)
  useEffect(() => {
    setShown(prefersReducedMotion() ? lines.length : 0)
  }, [lines])
  useEffect(() => {
    if (shown >= lines.length) return
    const id = window.setTimeout(() => setShown((s) => s + 1), lines[shown]?.kind === 'cmd' ? 650 : 320)
    return () => window.clearTimeout(id)
  }, [shown, lines])
  return (
    <div className="term" style={{ height: '100%', display: 'flex', flexDirection: 'column', fontFamily: 'var(--mono)', fontSize: 15 }}>
      <div className="code-bar" style={{ borderTop: 0, borderBottom: '1px solid var(--rule)' }}>
        <span>{title}</span>
      </div>
      <pre style={{ margin: 0, padding: '28px 28px', lineHeight: 1.8, overflow: 'auto', flex: 1, whiteSpace: 'pre-wrap' }}>
        {lines.slice(0, shown).map((l, i) => (
          <div key={i} style={{ color: l.kind === 'out' ? 'var(--ink-2)' : l.kind === 'note' ? 'var(--ink-3)' : 'var(--ink)' }}>
            {l.kind === 'cmd' && <span style={{ color: 'var(--vermilion)', marginRight: 10 }}>{l.prompt ?? '$'}</span>}
            {l.kind === 'note' ? `# ${l.text}` : l.text}
          </div>
        ))}
        {shown < lines.length && <span style={{ display: 'inline-block', width: 8, height: 16, background: 'var(--ink)', verticalAlign: 'middle' }} />}
      </pre>
    </div>
  )
}
