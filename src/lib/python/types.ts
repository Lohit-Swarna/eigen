export interface PyObject {
  type: string
  repr?: string
  items?: string[]
  pairs?: [string, string][]
  /** attributes of an instance of a user-defined class: [name, ref] */
  fields?: [string, string][]
  len?: number
  /** The kind's name to show, when it isn't Python's (e.g. "array" in JavaScript). */
  label?: string
}

export interface Frame {
  /** "Global" or "name()" */
  name: string
  names: { name: string; ref: string }[]
}

export interface TraceStep {
  /** line about to run ('line'), the function's last line ('return'), or 0 at the end */
  line: number
  event: 'line' | 'return' | 'end'
  frames: Frame[]
  objects: Record<string, PyObject>
  stdout: string
  error: string | null
  returns?: string
  func?: string
}

export interface Trace {
  steps: TraceStep[]
  error: string | null
  /** Set when only the first N steps were drawn; the program still ran to the end. */
  truncated?: number
}
