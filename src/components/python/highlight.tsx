import type { ReactNode } from 'react'

const KW = new Set(['False', 'None', 'True', 'and', 'as', 'assert', 'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except', 'finally', 'for', 'from', 'if', 'import', 'in', 'is', 'lambda', 'not', 'or', 'pass', 'raise', 'return', 'try', 'while', 'with', 'yield'])
const BUILTIN = new Set(['print', 'type', 'len', 'int', 'float', 'str', 'bool', 'list', 'tuple', 'dict', 'set', 'id', 'input', 'range', 'round', 'sum', 'min', 'max', 'abs', 'sorted', 'isinstance'])
const TOKEN = /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g

export type Lang = 'python' | 'sql' | 'js' | 'rust' | 'go'
const LANGS: Record<Exclude<Lang, 'python'>, { kw: Set<string>; fn: Set<string>; comment: RegExp }> = {
  sql: {
    kw: new Set('SELECT FROM WHERE AND OR NOT IN IS NULL AS ON JOIN LEFT INNER OUTER GROUP BY ORDER HAVING LIMIT DESC ASC DISTINCT LIKE BETWEEN INSERT INTO VALUES UPDATE SET DELETE CREATE TABLE PRIMARY KEY CASE WHEN THEN ELSE END'.split(' ')),
    fn: new Set('COUNT SUM AVG MIN MAX ROUND LOWER UPPER LENGTH COALESCE'.split(' ')),
    comment: /^--/,
  },
  js: {
    kw: new Set('const let var function return if else for of in while break continue new class async await try catch finally throw typeof true false null undefined this'.split(' ')),
    fn: new Set('console log map filter reduce push Math Promise setTimeout JSON length'.split(' ')),
    comment: /^\/\//,
  },
  rust: {
    kw: new Set('fn let mut if else match loop while for in return struct enum impl pub use mod true false Some None Ok Err self Self ref move'.split(' ')),
    fn: new Set('println String Vec Option Result len push clone unwrap to_string format'.split(' ')),
    comment: /^\/\//,
  },
  go: {
    kw: new Set('package import func var const if else for range return go chan select case default struct type interface defer nil true false map make'.split(' ')),
    fn: new Set('fmt Println Printf Sprintf len append errors New sync WaitGroup Add Done Wait error string int'.split(' ')),
    comment: /^\/\//,
  },
}
const OTHER_TOKEN = /(\/\/[^\n]*|--[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`]*`)|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*!?)/g

/** Highlighting for the other track languages: keywords, library names, strings, numbers, comments. */
export function highlightAs(line: string, lang: Lang): ReactNode[] {
  if (lang === 'python') return highlight(line)
  const L = LANGS[lang]
  const out: ReactNode[] = []
  let last = 0
  let m: RegExpExecArray | null
  OTHER_TOKEN.lastIndex = 0
  while ((m = OTHER_TOKEN.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index))
    const [tok, com, str, num, word] = m
    const k = `${m.index}`
    const isCom = com && (lang === 'sql' ? com.startsWith('--') : com.startsWith('//'))
    if (isCom) out.push(<span key={k} className="com">{tok}</span>)
    else if (com) out.push(tok)
    else if (str) out.push(<span key={k} className="str">{tok}</span>)
    else if (num) out.push(<span key={k} className="num">{tok}</span>)
    else if (word && (L.kw.has(lang === 'sql' ? word.toUpperCase() : word))) out.push(<span key={k} className="kw">{tok}</span>)
    else if (word && (L.fn.has(lang === 'sql' ? word.toUpperCase() : word.replace(/!$/, '')) || word.endsWith('!'))) out.push(<span key={k} className="fn">{tok}</span>)
    else out.push(tok)
    last = m.index + tok.length
  }
  if (last < line.length) out.push(line.slice(last))
  return out
}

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
export function CodeBlock({ code, output, lang = 'python' }: { code: string; output?: string; lang?: Lang }) {
  const lines = code.replace(/\n$/, '').split('\n')
  return (
    <div className="code">
      <pre>
        {lines.map((l, i) => (
          <div key={i}>
            <span className="ln">{i + 1}</span>
            {highlightAs(l, lang)}
          </div>
        ))}
      </pre>
      {output && <div className="out">{output}</div>}
    </div>
  )
}
