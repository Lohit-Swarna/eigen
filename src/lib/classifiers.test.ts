import { describe, expect, it } from 'vitest'
import { accuracyOf, dataset, linear, naiveBayes, nearest, tree } from './classifiers'

describe('classifiers', () => {
  const blobs = dataset('blobs', 200, 1)
  const rings = dataset('rings', 200, 2)
  it('a line separates blobs well', () => expect(accuracyOf(linear(blobs), blobs)).toBeGreaterThan(0.85))
  it('a line fails on rings, neighbours and trees do not', () => {
    expect(accuracyOf(linear(rings), rings)).toBeLessThan(0.75)
    expect(accuracyOf(nearest(5)(rings), rings)).toBeGreaterThan(0.9)
    expect(accuracyOf(tree(6)(rings), rings)).toBeGreaterThan(0.9)
  })
  it('naive Bayes handles rings through different spreads', () => expect(accuracyOf(naiveBayes(rings), rings)).toBeGreaterThan(0.85))
})
