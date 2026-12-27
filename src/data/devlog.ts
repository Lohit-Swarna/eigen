/**
 * Daily development log, newest first. Shown on the Progress page and in
 * docs/PROGRESS.md. Add one entry per working day.
 */
export interface DevlogEntry {
  date: string
  title: string
  chapters: string[]
  notes: string[]
}

export const devlog: DevlogEntry[] = [
  {
    date: '2026-12-27',
    title: 'Day 1 · Platform launch',
    chapters: ['gradient-descent', 'least-squares', 'bias-variance', 'neural-network', 'attention'],
    notes: [
      'Built the platform: 3D knowledge map, scroll-driven chapter engine, KaTeX math, quality modes and a 2D fallback.',
      'Hand-written, unit-tested math engines for optimisers, least squares, polynomial fits, a tiny neural network and attention.',
      'Continuous deployment to GitHub Pages through GitHub Actions on every push to main.',
    ],
  },
]
