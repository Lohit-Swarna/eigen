import { useState } from 'react'

export interface NativeOut {
  stdout: string
  error: string | null
}

/** What a compiled program printed, or what the compiler said, shown as a terminal. */
export function Output({ out, lang }: { out: NativeOut; lang: 'rust' | 'go' }) {
  const cmd = lang === 'rust' ? 'cargo run' : 'go run main.go'
  return (
    <div className="term native-out">
      <div className="code-bar" style={{ borderTop: 0 }}>
        <span>{out.error && !out.stdout && !/^(fatal error|panic|thread)/.test(out.error) ? 'The compiler says' : 'When it runs'}</span>
        <span className="label">{lang === 'rust' ? 'rustc 1.x' : 'go 1.x'}</span>
      </div>
      <pre>
        <span className="native-cmd">$ {cmd}</span>
        {'\n'}
        {out.stdout}
        {out.error && <span className="native-err">{out.error}</span>}
      </pre>
    </div>
  )
}

const playground = (lang: 'rust' | 'go', code: string) =>
  lang === 'rust' ? `https://play.rust-lang.org/?version=stable&mode=debug&edition=2021&code=${encodeURIComponent(code)}` : 'https://go.dev/play/'

/**
 * A lab for compiled languages: the program, what it printed when we ran it
 * with the real compiler, and a way to run your own changes in the official
 * playground.
 */
export function NativeLab({ code, out, lang }: { code: string; out: NativeOut; lang: 'rust' | 'go' }) {
  const [text, setText] = useState(code)
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      /* clipboard not allowed: the text is still selectable */
    }
  }
  return (
    <div className="sql-lab native-lab">
      <div className="code" style={{ margin: 0, borderTop: 0, display: 'flex', flexDirection: 'column' }}>
        <textarea className="code-editor" rows={Math.min(18, Math.max(6, text.split('\n').length + 1))} value={text} spellCheck={false} aria-label={`${lang} code`} onChange={(e) => setText(e.target.value)} />
        <div className="code-bar">
          <span>{lang === 'rust' ? 'Rust compiles to a program, so it runs in the official playground.' : 'Go compiles to a program. Paste it into the official playground to run it.'}</span>
          <span style={{ display: 'flex', gap: 8 }}>
            <button className="btn small" onClick={() => void copy()}>
              {copied ? 'Copied' : 'Copy'}
            </button>
            <a className="btn small solid" href={playground(lang, text)} target="_blank" rel="noreferrer">
              Open playground ↗
            </a>
          </span>
        </div>
      </div>
      <Output out={out} lang={lang} />
    </div>
  )
}
