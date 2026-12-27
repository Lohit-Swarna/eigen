import { useState, type ReactNode } from 'react'
import { allGroups } from '../data/groups'
import { runJs } from '../lib/js/run'
import { useProgress } from '../lib/progress'
import { checkPython } from '../lib/python/runtime'
import { openDb, run, sameResult } from '../lib/sql/engine'
import { CodeBlock, highlightAs, type Lang } from './python/highlight'
import { ResultTable } from './sql/SqlLab'

type Test = { expr: string; expect: string; label?: string } | { stdout: string; label?: string } | { raises: string; error: string; label?: string }

export type PracticeItem =
  | { kind: 'choose'; prompt: ReactNode; code?: string; lang?: Lang; options: ReactNode[]; answer: number; explain: ReactNode }
  | { kind: 'lines'; prompt: ReactNode; code: string; lang?: Lang; answer: number; explain: ReactNode }
  | { kind: 'python' | 'js'; prompt: ReactNode; starter: string; tests: Test[]; hint?: ReactNode }
  | { kind: 'sql'; prompt: ReactNode; setup: string; starter: string; expected: string; ordered?: boolean; hint?: ReactNode }

const LANG = { python: 'Python', js: 'JavaScript', sql: 'SQL' } as const

/** One graded practice problem. The first correct answer counts toward the reader's record. */
export function Practice({ id, n, item }: { id: string; n: number; item: PracticeItem }) {
  const solvedBefore = useProgress((s) => s.practice[id] === true)
  const solve = useProgress((s) => s.solve)
  const award = useProgress((s) => s.award)
  const [state, setState] = useState<'open' | 'right' | 'wrong'>('open')
  const mark = (ok: boolean) => {
    setState(ok ? 'right' : 'wrong')
    solve(id, ok)
    if (ok) award(allGroups())
  }
  return (
    <div className={'problem ' + state}>
      <div className="problem-head">
        <span className="label">
          Problem {n}
          {item.kind === 'choose' ? ' · predict' : item.kind === 'lines' ? ' · find the line' : ` · write ${LANG[item.kind]}`}
        </span>
        {(solvedBefore || state === 'right') && <span className="label solved">Solved</span>}
      </div>
      <div className="problem-q">{item.prompt}</div>
      {item.kind === 'choose' && <Choose item={item} onAnswer={mark} />}
      {item.kind === 'lines' && <Lines item={item} onAnswer={mark} />}
      {(item.kind === 'python' || item.kind === 'js') && <Code item={item} onAnswer={mark} />}
      {item.kind === 'sql' && <Sql item={item} onAnswer={mark} />}
    </div>
  )
}

function Choose({ item, onAnswer }: { item: Extract<PracticeItem, { kind: 'choose' }>; onAnswer: (ok: boolean) => void }) {
  const [tried, setTried] = useState<number[]>([])
  const picked = tried.includes(item.answer) ? item.answer : tried.length ? tried[tried.length - 1] : null
  const right = picked === item.answer
  return (
    <>
      {item.code && <CodeBlock code={item.code} lang={item.lang} />}
      <ol className="check-options">
        {item.options.map((o, i) => {
          const st = right ? (i === item.answer ? ' right' : ' dim') : tried.includes(i) ? ' wrong' : ''
          return (
            <li key={i}>
              <button
                type="button"
                className={'check-option' + st}
                disabled={right || tried.includes(i)}
                onClick={() => {
                  setTried([...tried, i])
                  onAnswer(i === item.answer)
                }}
              >
                <span className="mono">{String.fromCharCode(65 + i)}</span>
                <span>{o}</span>
              </button>
            </li>
          )
        })}
      </ol>
      {picked !== null && (
        <div className="check-explain">{right ? <><strong>Right.</strong> {item.explain}</> : <strong>Not quite. Think it through and try another.</strong>}</div>
      )}
    </>
  )
}

function Lines({ item, onAnswer }: { item: Extract<PracticeItem, { kind: 'lines' }>; onAnswer: (ok: boolean) => void }) {
  const [tried, setTried] = useState<number[]>([])
  const right = tried.includes(item.answer)
  const picked = right ? item.answer : tried.length ? tried[tried.length - 1] : null
  const lines = item.code.replace(/\n$/, '').split('\n')
  return (
    <>
      <div className="code pick-lines">
        <pre>
          {lines.map((l, i) => {
            const st = right && i + 1 === item.answer ? ' right' : !right && tried.includes(i + 1) ? ' wrong' : ''
            return (
              <button
                key={i}
                type="button"
                className={'pick-line' + st}
                disabled={right || tried.includes(i + 1)}
                onClick={() => {
                  setTried([...tried, i + 1])
                  onAnswer(i + 1 === item.answer)
                }}
              >
                <span className="ln">{i + 1}</span>
                {l ? highlightAs(l, item.lang ?? 'python') : ' '}
              </button>
            )
          })}
        </pre>
      </div>
      {picked !== null && (
        <div className="check-explain">
          {right ? <><strong>Right.</strong> {item.explain}</> : <strong>Not that line. Try another.</strong>}
        </div>
      )}
    </>
  )
}

function Editor({ value, onChange, onRun, label }: { value: string; onChange: (v: string) => void; onRun: () => void; label: string }) {
  return (
    <textarea
      className="code-editor problem-editor"
      rows={Math.min(14, Math.max(4, value.split('\n').length + 1))}
      value={value}
      spellCheck={false}
      aria-label={label}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={(e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') onRun()
        if (e.key === 'Tab') {
          e.preventDefault()
          const t = e.currentTarget
          const s = t.selectionStart
          onChange(value.slice(0, s) + '    ' + value.slice(t.selectionEnd))
          requestAnimationFrame(() => t.setSelectionRange(s + 4, s + 4))
        }
      }}
    />
  )
}

function Code({ item, onAnswer }: { item: Extract<PracticeItem, { kind: 'python' | 'js' }>; onAnswer: (ok: boolean) => void }) {
  const [code, setCode] = useState(item.starter)
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<{ stdout: string; error: string | null; tests: { ok: boolean; got: string }[] } | null>(null)
  const [hint, setHint] = useState(false)
  const check = async () => {
    setBusy(true)
    try {
      const r = item.kind === 'python' ? await checkPython(code, item.tests) : await runJs(code, item.tests.filter((t): t is Exclude<Test, { raises: string }> => !('raises' in t)))
      setRes(r)
      onAnswer(!r.error && r.tests.length > 0 && r.tests.every((t) => t.ok))
    } catch (e) {
      setRes({ stdout: '', error: String(e).slice(0, 160), tests: [] })
    }
    setBusy(false)
  }
  return (
    <div className="code problem-code">
      <Editor value={code} onChange={setCode} onRun={check} label={`${LANG[item.kind]} answer`} />
      <div className="code-bar">
        <span>{busy ? (item.kind === 'python' ? 'Checking… (Python loads the first time)' : 'Checking…') : 'Ctrl + Enter to check.'}</span>
        <span style={{ display: 'flex', gap: 8 }}>
          {item.hint && (
            <button className="btn small" onClick={() => setHint(true)}>
              Hint
            </button>
          )}
          <button className="btn small solid" onClick={check} disabled={busy}>
            Check →
          </button>
        </span>
      </div>
      {hint && item.hint && <div className="problem-hint">{item.hint}</div>}
      {res && (
        <div className="problem-result" aria-live="polite">
          {res.error && <div className="sql-error">{res.error}</div>}
          {res.stdout && <pre className="problem-out">{res.stdout}</pre>}
          {!res.error && (
            <ul className="problem-tests">
              {item.tests.map((t, i) => (
                <li key={i} className={res.tests[i]?.ok ? 'ok' : 'no'}>
                  <span className="mono">{res.tests[i]?.ok ? '✓' : '✕'}</span> {t.label ?? ('expr' in t ? <code>{t.expr}</code> : 'raises' in t ? <><code>{t.raises}</code> raises {t.error}</> : 'the printed output')}
                  {!res.tests[i]?.ok && res.tests[i] && <span className="got"> gave {res.tests[i].got || 'nothing'}</span>}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}

function Sql({ item, onAnswer }: { item: Extract<PracticeItem, { kind: 'sql' }>; onAnswer: (ok: boolean) => void }) {
  const [code, setCode] = useState(item.starter)
  const [busy, setBusy] = useState(false)
  const [res, setRes] = useState<{ error: string | null; set?: ReturnType<typeof run>['sets'][number]; ok: boolean } | null>(null)
  const [hint, setHint] = useState(false)
  const check = async () => {
    setBusy(true)
    try {
      const db = await openDb(item.setup)
      const mine = run(db, code)
      db.close()
      const ref = await openDb(item.setup)
      const want = run(ref, item.expected)
      ref.close()
      const set = mine.sets[mine.sets.length - 1]
      const ok = !mine.error && sameResult(set, want.sets[want.sets.length - 1], !!item.ordered)
      setRes({ error: mine.error, set, ok })
      onAnswer(ok)
    } catch (e) {
      setRes({ error: String(e).slice(0, 160), ok: false })
    }
    setBusy(false)
  }
  return (
    <div className="code problem-code">
      <Editor value={code} onChange={setCode} onRun={check} label="SQL answer" />
      <div className="code-bar">
        <span>{busy ? 'Checking…' : 'Ctrl + Enter to check.'}</span>
        <span style={{ display: 'flex', gap: 8 }}>
          {item.hint && (
            <button className="btn small" onClick={() => setHint(true)}>
              Hint
            </button>
          )}
          <button className="btn small solid" onClick={check} disabled={busy}>
            Check →
          </button>
        </span>
      </div>
      {hint && item.hint && <div className="problem-hint">{item.hint}</div>}
      {res && (
        <div className="problem-result" aria-live="polite">
          {res.error && <div className="sql-error">{res.error}</div>}
          {res.set && <ResultTable set={res.set} max={12} />}
          {!res.error && <div className={'problem-verdict ' + (res.ok ? 'ok' : 'no')}>{res.ok ? '✓ Matches the expected result.' : '✕ Not the expected rows yet.' + (item.ordered ? ' Order matters here.' : '')}</div>}
        </div>
      )}
    </div>
  )
}
