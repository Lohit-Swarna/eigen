import { describe, expect, it } from 'vitest'

const snippets = import.meta.glob('./{rust,go}/*.snippets.json', { eager: true, import: 'default' }) as Record<string, Record<string, string>>
const outs = import.meta.glob('./{rust,go}/*.out.json', { eager: true, import: 'default' }) as Record<string, Record<string, { stdout: string; error?: string }>>

describe('native lesson outputs', () => {
  for (const [path, snips] of Object.entries(snippets)) {
    it(`${path} has a compiled output for every snippet`, () => {
      const out = outs[path.replace('snippets', 'out')]
      expect(out).toBeTruthy()
      expect(Object.keys(out).sort()).toEqual(Object.keys(snips).sort())
      expect(out.lab.error ?? '').toBe('')
    })
  }
})
