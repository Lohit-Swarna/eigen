import { describe, expect, it } from 'vitest'
import { check } from './ownership'

describe('ownership model', () => {
  it('allows many readers', () => expect(check(['ref1', 'ref2', 'read1', 'read2']).ok).toBe(true))
  it('refuses use after a move', () => expect(check(['move', 'readA']).code).toBe('E0382'))
  it('refuses writing while a reader still needs it', () => expect(check(['ref1', 'mut', 'write', 'read1']).code).toBe('E0502'))
  it('allows writing after the reader is done', () => expect(check(['ref1', 'read1', 'mut', 'write', 'readA']).ok).toBe(true))
  it('refuses a move while lent', () => expect(check(['ref1', 'move', 'read1']).code).toBe('E0505'))
  it('needs a name before using it', () => expect(check(['read1']).code).toBe('E0425'))
})
