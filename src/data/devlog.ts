/**
 * Daily development log, newest first. Shown on the Progress page and in
 * docs/PROGRESS.md. Add one entry per working day.
 */
export interface DevlogEntry {
  date: string
  title: string
  lessons: string[]
  notes: string[]
}

export const devlog: DevlogEntry[] = [
  {
    date: '2026-12-27',
    title: 'Redesign, and a curriculum built on one book',
    lessons: ['python-setup', 'variables-and-types'],
    notes: [
      'New identity: paper, ink and a single vermilion signal colour; Newsreader, IBM Plex Sans and Plex Mono; hairline rules instead of cards.',
      'The curriculum now follows Andrew Park’s Data Science for Beginners only, organised by its four books and the topics the publisher lists for each.',
      'Live Python in the browser (Pyodide). New lessons: Getting Python running, and Names, values and types.',
      'Kept and restyled the lessons that match the book: training models, linear regression and artificial neural networks.',
    ],
  },
  {
    date: '2026-12-27',
    title: 'Platform launch',
    lessons: ['gradient-descent', 'least-squares', 'neural-network'],
    notes: ['Chapter engine, tested maths engines and continuous deployment to GitHub Pages.'],
  },
]
