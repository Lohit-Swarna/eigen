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
    date: '2026-12-29',
    title: 'Go: text, bytes and runes',
    lessons: ['track/go/text-and-runes'],
    notes: ['A badge printer that cuts a Tamil name in half shows why a Go string is bytes, what a rune is, and how to cut text safely. Every output is from real Go.'],
  },
  {
    date: '2026-12-28',
    title: 'AI Agents track',
    lessons: ['track/agents/what-are-agents'],
    notes: ['Nineteen picture lessons on AI agents, retold from Addy Osmani’s Agent Engineer course (Apache 2.0), with playgrounds for tools, context and prompt injection.'],
  },
  {
    date: '2026-12-27',
    title: 'Two free lessons, then sign in',
    lessons: [],
    notes: ['Visitors can open two lessons; the next one asks them to sign in with Google or GitHub, and their progress comes with them.'],
  },
  {
    date: '2026-12-27',
    title: 'Dark mode',
    lessons: [],
    notes: [
      'A dark theme with a switch in the header; it follows the device until the reader picks, and remembers the pick.',
      'Figures stay printed on light paper in both modes, like plates in a book.',
    ],
  },
  {
    date: '2026-12-27',
    title: 'Manifold becomes Eigen',
    lessons: [],
    notes: [
      'A new name and mark for a wider school: data science, AI, machine learning, deep learning and quantum computing, with many books and the language tracks.',
      'The mark is a circle stretched into an ellipse, with its eigenvector in red. Data Science for Beginners is now the first book in the library.',
      'Saved progress carries over; the web address stays the same for now.',
    ],
  },
  {
    date: '2026-12-27',
    title: 'Accounts: sign in with Google or GitHub',
    lessons: [],
    notes: [
      'An Account page with Continue with Google and Continue with GitHub, built on Supabase Auth; no passwords are stored.',
      'A database keeps each reader’s profile and reading record, locked so only they can read it; signing in merges this browser’s progress with the saved one.',
      'Switches on once the Supabase project and the two repository variables are set (docs/ACCOUNTS.md).',
    ],
  },
  {
    date: '2026-12-27',
    title: 'The Python track becomes a complete course',
    lessons: [
      'track/python/install-and-run',
      'track/python/variables',
      'track/python/numbers',
      'track/python/input-output',
      'track/python/conditions',
      'track/python/loops',
      'track/python/lists',
      'track/python/tuples-and-sets',
      'track/python/comprehensions',
      'track/python/functions',
      'track/python/arguments-and-scope',
      'track/python/modules-and-packages',
      'track/python/files',
      'track/python/errors',
      'track/python/classes',
      'track/python/inheritance',
      'track/python/iterators-and-generators',
      'track/python/decorators-and-context-managers',
      'track/python/dates-and-times',
      'track/python/testing',
      'track/python/type-hints-and-dataclasses',
      'track/python/final-project',
    ],
    notes: [
      'Twenty-four lessons in six parts plus a project: installing Python, variables, numbers and strings, through loops, collections, functions, modules, files, errors, classes, generators, decorators, dates, testing and type hints.',
      'Every lesson traces real Python line by line, has a lab to edit and run, and ends with practice problems tested in the page. Practice can now check that code raises the right error.',
      'The final project, an expense tracker, uses a piece from every part.',
      'Traced values no longer show memory addresses, so snapshot checks give the same result on every machine.',
    ],
  },
  {
    date: '2026-12-27',
    title: 'Language tracks: Python, SQL, JavaScript, Rust and Go',
    lessons: [
      'track/python/text-cleaning',
      'track/python/counting-with-dicts',
      'track/sql/finding-trains',
      'track/sql/joining-orders',
      'track/javascript/cart-totals',
      'track/javascript/waiting-for-food',
      'track/rust/ownership',
      'track/rust/maybe-and-errors',
      'track/go/ticket-counter',
      'track/go/payments',
    ],
    notes: [
      'A second kind of course, separate from the book: each lesson opens on a real situation, draws the idea, and ends with practice problems checked in the page.',
      'Python, SQL and JavaScript run for real in the browser and practice answers are tested; Rust and Go are stepped through from prepared runs, with prediction and find-the-line problems.',
      'Practice problems and finished tracks count toward the reading record and its marks.',
    ],
  },
  {
    date: '2026-12-27',
    title: 'Book IV complete: every topic in the book has a lesson',
    lessons: ['data-science-in-business', 'why-python', 'records-and-classes', 'key-algorithms', 'aggregation-and-databases', 'data-mining'],
    notes: [
      'A churn campaign with a profit curve; why Python, traced; records to dataclasses to a Dataset class; a gallery of classifiers on the same data; SQL running in the page; association rules, anomalies and sequences.',
      'SQLite now runs in the browser (sql.js), served from this site.',
    ],
  },
  {
    date: '2026-12-27',
    title: 'Book III complete',
    lessons: ['what-is-machine-learning', 'ai-ml-dl', 'lists-and-modules', 'ml-libraries'],
    notes: [
      'Every topic in Book III now has a lesson: nearest neighbours and k-means, the AI / ML / DL rings, lists and modules traced in memory, and a map of machine learning libraries.',
      'Fixed lesson figures being rebuilt differently between computers, which had stopped the last two deploys.',
    ],
  },
  {
    date: '2026-12-27',
    title: 'Book II complete',
    lessons: ['what-is-data-analysis', 'analysis-steps', 'perceptron', 'data-analysis-libraries', 'matplotlib-charts', 'analysis-in-industry'],
    notes: [
      'Every topic in Book II now has a lesson. Records move, group and stack into charts; a single neuron learns a line; Matplotlib’s chart types side by side.',
      'Where the book gives its own list (its five steps, its seven libraries, its industries), lessons say so and draw a common version without claiming it is the book’s.',
    ],
  },
  {
    date: '2026-12-27',
    title: 'Book I complete, and a reading record',
    lessons: ['data-structures', 'functions-and-files', 'conditionals-and-loops', 'classes-and-objects', 'essential-tools', 'exceptions', 'decision-trees'],
    notes: [
      'Every topic in Book I now has a lesson. The Python tracer steps line by line and draws each function call’s frame.',
      'A reading record kept in the browser: scenes seen, lessons finished, a daily streak, quick checks and eleven marks.',
      'Figures mark each scene change with a short rule that sweeps across the frame.',
    ],
  },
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
