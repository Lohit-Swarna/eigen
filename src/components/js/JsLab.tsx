import { useEffect, useState } from 'react'
import { allGroups } from '../../data/groups'
import { runJs, type JsResult } from '../../lib/js/run'
import { useProgress } from '../../lib/progress'

/** An editor whose code runs in a sandboxed worker; console.log output appears below. */
export function JsLab({ initial, autorun }: { initial: string; autorun?: boolean }) {
  const [code, setCode] = useState(initial)
  const [res, setRes] = useState<JsResult | null>(null)
  const [busy, setBusy] = useState(false)
  const ranCode = useProgress((s) => s.ranPython)
  const award = useProgress((s) => s.award)
  const go = async (text = code, counts = true) => {
    setBusy(true)
    const r = await runJs(text)
    setRes(r)
    setBusy(false)
    if (counts) {
      ranCode()
      award(allGroups())
    }
  }
  useEffect(() => {
    if (autorun) void go(initial, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autorun, initial])
  return (
    <div className="sql-lab">
      <div className="code" style={{ margin: 0, borderTop: 0, display: 'flex', flexDirection: 'column' }}>
        <textarea className="code-editor" rows={Math.min(16, Math.max(6, code.split('\n').length + 1))} value={code} spellCheck={false} aria-label="JavaScript code" onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') void go()
          if (e.key === 'Tab') {
            e.preventDefault()
            const t = e.currentTarget
            const s = t.selectionStart
            setCode(code.slice(0, s) + '  ' + code.slice(t.selectionEnd))
            requestAnimationFrame(() => t.setSelectionRange(s + 2, s + 2))
          }
        }} />
        <div className="code-bar">
          <span>{busy ? 'Running…' : 'Runs in your browser, walled off from the page. Ctrl + Enter to run.'}</span>
          <button className="btn small solid" onClick={() => void go()} disabled={busy}>
            Run →
          </button>
        </div>
      </div>
      <div className="sql-out" aria-live="polite">
        <span className="label">console</span>
        {res?.error && <div className="sql-error">{res.error}</div>}
        {res && <pre className="problem-out">{res.stdout || (res.error ? '' : '(nothing logged)')}</pre>}
        {!res && <div className="sql-count">Press Run to see what the program logs.</div>}
      </div>
    </div>
  )
}
