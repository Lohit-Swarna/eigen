import { useEffect, useState } from 'react'
import { allGroups } from '../../data/groups'
import { useProgress } from '../../lib/progress'

const BASE = `<style>
  body { font: 16px/1.5 system-ui, sans-serif; margin: 16px; color: #17160f; background: #faf8f3; }
  button { font: inherit; padding: 6px 14px; border: 1px solid #17160f; background: #fff; cursor: pointer; }
  .done { text-decoration: line-through; color: #86827a; }
  .hot { color: #c8401c; }
</style>`

/**
 * A tiny web page and its script, side by side. The page runs in a sandboxed
 * frame with no access to this site, so anything the script does stays inside.
 */
export function PageLab({ html, initial, autorun = true }: { html: string; initial: string; autorun?: boolean }) {
  const [code, setCode] = useState(initial)
  const [doc, setDoc] = useState<string | null>(null)
  const [n, setN] = useState(0)
  const ranCode = useProgress((s) => s.ranPython)
  const award = useProgress((s) => s.award)
  const build = (js: string) =>
    `<!doctype html><html><head>${BASE}</head><body>${html}<script>window.onerror=(m)=>{document.body.insertAdjacentHTML('beforeend','<p style="color:#c8401c;font:13px monospace">'+m+'</p>')};<\/script><script>${js.replace(/<\/script/gi, '<\\/script')}<\/script></body></html>`
  const go = (counts = true) => {
    setDoc(build(code))
    setN((k) => k + 1)
    if (counts) {
      ranCode()
      award(allGroups())
    }
  }
  useEffect(() => {
    setCode(initial)
    if (autorun) {
      setDoc(build(initial))
      setN((k) => k + 1)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initial, html, autorun])
  return (
    <div className="sql-lab page-lab">
      <div className="code" style={{ margin: 0, borderTop: 0, display: 'flex', flexDirection: 'column' }}>
        <textarea
          className="code-editor"
          rows={Math.min(16, Math.max(6, code.split('\n').length + 1))}
          value={code}
          spellCheck={false}
          aria-label="JavaScript for the page"
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') go()
          }}
        />
        <div className="code-bar">
          <span>The page on the right runs this script. Ctrl + Enter to run.</span>
          <button className="btn small solid" onClick={() => go()}>
            Run →
          </button>
        </div>
      </div>
      <div className="page-frame">
        <span className="label">the page</span>
        {doc ? <iframe key={n} title="Your page" sandbox="allow-scripts" srcDoc={doc} /> : <div className="sql-count">Press Run to load the page.</div>}
      </div>
    </div>
  )
}
