import type { ReactNode } from 'react'

const KW = new Set(['False', 'None', 'True', 'and', 'as', 'assert', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'if', 'import', 'in', 'is', 'lambda', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield'])
const BUILTIN = new Set(['print', 'type', 'len', 'int', 'float', 'str', 'bool', 'list', 'tuple', 'dict', 'set', 'id', 'input', 'range', 'round', 'sum', 'min', 'max', 'abs', 'sorted', 'isinstance'])
const TOKEN = /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g

/** A tiny Python highlighter: keywords, built-ins, strings, numbers and comments. */
export function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  TOKEN.lastIndex = 0
  while ((m = TOKEN.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index))
    const [tok, com, str, num, word] = m
    const k = `${m.index}`
    if (com) out.push(<span key={k} className="com">{tok}</span>)
    else if (str) out.push(<span key={k} className="str">{tok}</span>)
    else if (num) out.push(<span key={k} className="num">{tok}</span>)
    else if (word && KW.has(word)) out.push(<span key={k} className="kw">{tok}</span>)
    else if (word && BUILTIN.has(word)) out.push(<span key={k} className="fn">{tok}</span>)
    else out.push(tok)
    last = m.index + tok.length
  }
  if (last < line.length) out.push(line.slice(last))
  return out
}

/** A static, highlighted code block for lesson text. */
export function CodeBlock({ code, output }: { code: string; output?: string }) {
  const lines = code.replace(/\n$/, '').split('\n')
  return (
    <div className="code">
      <pre>
        {lines.map((l, i) => (
          <div key={i}>
            <span className="ln">{i + 1}</span>
            {highlight(l)}
          </div>
        ))}
      </pre>
      {output && <div className="out">{output}</div>}
    </div>
  )
}
