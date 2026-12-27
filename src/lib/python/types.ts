export interface PyObject {
  type: string
  repr?: string
  items?: string[]
  pairs?: [string, string][]
  len?: number
}

export interface TraceStep {
  /** last source line of the statement just run (0 = before anything ran) */
  line: number
  names: { name: string; ref: string }[]
  objects: Record<string, PyObject>
  stdout: string
  error: string | null
}

export interface Trace {
  steps: TraceStep[]
  error: string | null
}
