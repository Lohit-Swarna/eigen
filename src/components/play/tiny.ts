/**
 * A tiny Python subset for the name-tag playground: assignments, += and -=,
 * tuple swaps, print, and arithmetic on numbers, text and True/False.
 * It records the state after every line so the picture can replay it.
 */
export type Val = { id: number; v: number | string | boolean; kind: 'int' | 'float' | 'str' | 'bool' }
export type Snap = { line: number; names: Record<string, number>; vals: Val[]; out: string[] }
export type Run = { snaps: Snap[]; error?: { line: number; msg: string } }

type Tok = { t: 'num' | 'str' | 'name' | 'op'; s: string }

function lex(src: string): Tok[] {
  const out: Tok[] = []
  let i = 0
  while (i < src.length) {
    const c = src[i]
    if (c === ' ' || c === '\t') {
      i++
      continue
    }
    if (c === '#') break
    if (/[0-9.]/.test(c)) {
      let j = i
      while (j < src.length && /[0-9._]/.test(src[j])) j++
      out.push({ t: 'num', s: src.slice(i, j).replace(/_/g, '') })
      i = j
      continue
    }
    if (c === '"' || c === "'") {
      const j = src.indexOf(c, i + 1)
      if (j < 0) throw new Error('This text is missing its closing quote.')
      out.push({ t: 'str', s: src.slice(i + 1, j) })
      i = j + 1
      continue
    }
    if (/[A-Za-z_]/.test(c)) {
      let j = i
      while (j < src.length && /[A-Za-z0-9_]/.test(src[j])) j++
      out.push({ t: 'name', s: src.slice(i, j) })
      i = j
      continue
    }
    const two = src.slice(i, i + 2)
    if (['//', '+=', '-=', '*=', '**'].includes(two)) {
      out.push({ t: 'op', s: two })
      i += 2
      continue
    }
    if ('+-*/%=(),'.includes(c)) {
      out.push({ t: 'op', s: c })
      i++
      continue
    }
    throw new Error(`The playground doesn’t understand "${c}" yet.`)
  }
  return out
}

const kindOf = (v: number | string | boolean, float = false): Val['kind'] => (typeof v === 'string' ? 'str' : typeof v === 'boolean' ? 'bool' : float || !Number.isInteger(v) ? 'float' : 'int')

export function show(x: Val): string {
  if (x.kind === 'str') return JSON.stringify(x.v).replace(/^"|"$/g, '"')
  if (x.kind === 'bool') return x.v ? 'True' : 'False'
  if (x.kind === 'float') return Number.isInteger(x.v) ? `${x.v}.0` : String(+(x.v as number).toPrecision(12))
  return String(x.v)
}
const plain = (x: Val) => (x.kind === 'str' ? String(x.v) : show(x))

export function run(code: string): Run {
  const names: Record<string, number> = {}
  const vals: Val[] = []
  const out: string[] = []
  let next = 1
  const snaps: Snap[] = []
  const make = (v: number | string | boolean, float = false): Val => {
    const x = { id: next++, v, kind: kindOf(v, float) }
    vals.push(x)
    return x
  }
  const byId = (id: number) => vals.find((x) => x.id === id)!

  const lines = code.split('\n')
  for (let n = 0; n < lines.length; n++) {
    const line = n + 1
    try {
      const toks = lex(lines[n])
      if (!toks.length) continue
      let p = 0
      const peek = () => toks[p]
      const eat = (s?: string) => {
        const t = toks[p++]
        if (!t || (s && t.s !== s)) throw new Error(s ? `Expected "${s}" here.` : 'This line ends too soon.')
        return t
      }
      const atom = (): Val => {
        const t = eat()
        if (t.t === 'num') return make(Number(t.s), t.s.includes('.'))
        if (t.t === 'str') return make(t.s)
        if (t.t === 'name') {
          if (t.s === 'True' || t.s === 'False') return make(t.s === 'True')
          if (!(t.s in names)) throw new Error(`There’s no tag called ${t.s} yet.`)
          return byId(names[t.s])
        }
        if (t.s === '(') {
          const v = expr()
          eat(')')
          return v
        }
        if (t.s === '-') {
          const v = atom()
          if (typeof v.v !== 'number') throw new Error('You can only make a number negative.')
          return make(-v.v, v.kind === 'float')
        }
        throw new Error(`"${t.s}" can’t go here.`)
      }
      const bin = (a: Val, op: string, b: Val): Val => {
        const A = a.v
        const B = b.v
        if (op === '+' && typeof A === 'string' && typeof B === 'string') return make(A + B)
        if (op === '*' && typeof A === 'string' && typeof B === 'number' && Number.isInteger(B)) return make(A.repeat(Math.max(0, B)))
        if (typeof A === 'string' || typeof B === 'string') throw new Error(`Python can’t ${op === '+' ? 'add' : 'combine'} text and a number. Convert one with str() or int().`)
        const x = Number(A)
        const y = Number(B)
        const f = a.kind === 'float' || b.kind === 'float'
        if ((op === '/' || op === '//' || op === '%') && y === 0) throw new Error('You can’t divide by zero.')
        if (op === '+') return make(x + y, f)
        if (op === '-') return make(x - y, f)
        if (op === '*') return make(x * y, f)
        if (op === '**') return make(x ** y, f)
        if (op === '/') return make(x / y, true)
        if (op === '//') return make(Math.floor(x / y), f)
        return make(((x % y) + y) % y, f)
      }
      const power = (): Val => {
        const a = atom()
        if (peek()?.s === '**') {
          eat()
          return bin(a, '**', power())
        }
        return a
      }
      const term = (): Val => {
        let a = power()
        while (peek() && ['*', '/', '//', '%'].includes(peek().s)) a = bin(a, eat().s, power())
        return a
      }
      const expr = (): Val => {
        let a = term()
        while (peek() && ['+', '-'].includes(peek().s)) a = bin(a, eat().s, term())
        return a
      }
      const list = (): Val[] => {
        const xs = [expr()]
        while (peek()?.s === ',') {
          eat()
          xs.push(expr())
        }
        return xs
      }

      if (toks[0].t === 'name' && toks[0].s === 'print' && toks[1]?.s === '(') {
        p = 2
        const args = peek()?.s === ')' ? [] : list()
        eat(')')
        out.push(args.map(plain).join(' '))
      } else {
        // targets
        const targets: string[] = []
        while (p < toks.length && toks[p].t === 'name') {
          targets.push(toks[p++].s)
          if (peek()?.s === ',') p++
          else break
        }
        const op = peek()?.s
        if (!targets.length || !op || !['=', '+=', '-=', '*='].includes(op)) throw new Error('Each line should look like name = value, or print(...).')
        eat()
        const rhs = list()
        if (op !== '=') {
          if (targets.length !== 1) throw new Error(`${op} works on one name at a time.`)
          if (!(targets[0] in names)) throw new Error(`There’s no tag called ${targets[0]} yet.`)
          rhs[0] = bin(byId(names[targets[0]]), op[0], rhs[0])
        }
        if (p < toks.length) throw new Error(`Python didn’t expect "${toks[p].s}" here.`)
        if (targets.length !== rhs.length) throw new Error(`${targets.length} ${targets.length === 1 ? 'name' : 'names'} but ${rhs.length} ${rhs.length === 1 ? 'value' : 'values'}.`)
        // Python reads every value first, then moves the tags together.
        targets.forEach((t, k) => (names[t] = rhs[k].id))
      }
    } catch (e) {
      return { snaps, error: { line, msg: (e as Error).message } }
    }
    snaps.push({ line, names: { ...names }, vals: vals.filter((x) => Object.values(names).includes(x.id)).map((x) => ({ ...x })), out: [...out] })
  }
  return { snaps }
}
