/**
 * The curriculum: Andrew Park's "Data Science for Beginners", and nothing else.
 *
 * Source of the structure below: the publisher's description of the
 * "4 Books in 1" edition (Independently published, 2020; ISBN 9798604627273),
 * which names the four books and the topics each covers, in this order.
 * The printed table of contents has NOT been verified yet (contentsVerified).
 * Until it is, topics are not given book chapter numbers, and every lesson is
 * Manifold's own explanation of a topic the book covers — never the book's text.
 *
 * This file feeds the home page contents, chapter pages, the progress page and
 * docs/PROGRESS.md. Keep it free of runtime imports so Node can read it.
 */

export const book = {
  title: 'Data Science for Beginners',
  author: 'Andrew Park',
  edition: '4 Books in 1: Python Programming, Data Analysis, Machine Learning',
  isbn: '9798604627273',
  contentsVerified: false,
  structureSource: "publisher's description of the 4 Books in 1 edition",
} as const

export type BookNo = 1 | 2 | 3 | 4
export type Status = 'live' | 'next' | 'planned'

export interface Part {
  no: BookNo
  numeral: string
  title: string
  focus: string
}

export const parts: Part[] = [
  { no: 1, numeral: 'I', title: 'Python for Beginners', focus: 'The language itself: setting up, values and names, structures, functions, control flow, objects and errors.' },
  { no: 2, numeral: 'II', title: 'Python for Data Analysis', focus: 'What analysis is, how it proceeds step by step, the libraries that do the work, and charts.' },
  { no: 3, numeral: 'III', title: 'Python Machine Learning', focus: 'How machines learn from examples: training, regression and neural networks.' },
  { no: 4, numeral: 'IV', title: 'Python Data Science', focus: 'Data science in a business: algorithms and models, aggregation, databases and data mining.' },
]

export interface Lesson {
  /** folder name under src/chapters, also the URL: #/chapter/<id> */
  id: string
  title: string
  summary: string
  minutes: number
  /** ISO date (Asia/Kolkata) the lesson went live */
  released: string
}

export interface Topic {
  /** stable id, e.g. "b1-variables" */
  id: string
  book: BookNo
  /** the topic as the publisher's description names it (paraphrased, not quoted) */
  title: string
  status: Status
  lesson?: Lesson
}

const t = (id: string, book: BookNo, title: string, status: Status = 'planned', lesson?: Lesson): Topic => ({ id, book, title, status, lesson })

export const topics: Topic[] = [
  // ── Book I · Python for Beginners ───────────────────────────────────────
  t('b1-installing', 1, 'Installing Python', 'live', {
    id: 'python-setup',
    title: 'Getting Python running',
    summary: 'What Python is, how to install it, and your first lines of code, run right here in the page.',
    minutes: 8,
    released: '2026-12-27',
  }),
  t('b1-variables', 1, 'Data types and variables', 'live', {
    id: 'variables-and-types',
    title: 'Names, values and types',
    summary: 'A variable is a label tied to a value. Watch Python’s memory change as each line runs.',
    minutes: 14,
    released: '2026-12-27',
  }),
  t('b1-structures', 1, 'Data structures', 'live', {
    id: 'data-structures',
    title: 'Lists, tuples, dictionaries and sets',
    summary: "Four ways to hold many values, drawn in memory as Python builds and changes them.",
    minutes: 14,
    released: '2026-12-27',
  }),
  t('b1-functions-files', 1, 'Functions and files', 'live', {
    id: 'functions-and-files',
    title: 'Functions, and reading and writing files',
    summary: "Each call gets its own frame. Then a program writes a file and reads it back.",
    minutes: 14,
    released: '2026-12-27',
  }),
  t('b1-control-flow', 1, 'Conditionals and loops', 'live', {
    id: 'conditionals-and-loops',
    title: 'Choosing and repeating',
    summary: "if, for and while, traced line by line so you can watch the arrow jump and the totals grow.",
    minutes: 13,
    released: '2026-12-27',
  }),
  t('b1-oop', 1, 'Object-oriented programming', 'live', {
    id: 'classes-and-objects',
    title: 'Classes and objects',
    summary: "Blueprints, the objects made from them, their fields, methods and inheritance.",
    minutes: 13,
    released: '2026-12-27',
  }),
  t('b1-tools', 1, 'Essential tools', 'live', {
    id: 'essential-tools',
    title: 'The tools around Python',
    summary: "Virtual environments, pip, notebooks and Python’s own help, plus the standard library.",
    minutes: 9,
    released: '2026-12-27',
  }),
  t('b1-exceptions', 1, 'Exception handling', 'live', {
    id: 'exceptions',
    title: 'When things go wrong: exceptions',
    summary: "How Python reports a line that can’t run, and how try and except keep a program going.",
    minutes: 11,
    released: '2026-12-27',
  }),
  t('b1-decision-trees', 1, 'Applying Python: decision trees', 'live', {
    id: 'decision-trees',
    title: 'A first model: decision trees',
    summary: "A tree of yes-or-no questions learns to sort students, and shows what overfitting looks like.",
    minutes: 15,
    released: '2026-12-27',
  }),

  // ── Book II · Python for Data Analysis ─────────────────────────────────
  t('b2-what-is-analysis', 2, 'What data analysis is', 'live', {
    id: 'what-is-data-analysis',
    title: 'From records to an answer',
    summary: "Fourteen days of café sales move, group and stack themselves into a chart that answers one question.",
    minutes: 10,
    released: '2026-12-27',
  }),
  t('b2-five-steps', 2, 'The five steps of a data analysis', 'live', {
    id: 'analysis-steps',
    title: 'The steps of an analysis',
    summary: "Ask, collect, clean, analyse, share: one small survey taken through every step.",
    minutes: 12,
    released: '2026-12-27',
  }),
  t('b2-neural-networks', 2, 'Neural networks', 'live', {
    id: 'perceptron',
    title: 'A single neuron learns a line',
    summary: "Watch one artificial neuron correct its mistakes until a line separates two groups, and see where it fails.",
    minutes: 13,
    released: '2026-12-27',
  }),
  t('b2-libraries', 2, 'Seven Python libraries for data analysis', 'live', {
    id: 'data-analysis-libraries',
    title: 'The data analysis toolkit',
    summary: "What NumPy, pandas, SciPy and scikit-learn are each for, drawn and shown in code.",
    minutes: 11,
    released: '2026-12-27',
  }),
  t('b2-matplotlib', 2, 'Data visualisation with Matplotlib', 'live', {
    id: 'matplotlib-charts',
    title: 'Charts with Matplotlib',
    summary: "The parts of a chart, and when to use lines, bars, scatter plots and histograms.",
    minutes: 12,
    released: '2026-12-27',
  }),
  t('b2-applications', 2, 'Data analysis in real industries', 'live', {
    id: 'analysis-in-industry',
    title: 'Analysis at work: four industries',
    summary: "Retail, healthcare, banking and transport: one question, method and decision from each.",
    minutes: 10,
    released: '2026-12-27',
  }),

  // ── Book III · Python Machine Learning ─────────────────────────────────
  t('b3-what-is-ml', 3, 'Machine learning: concepts and applications', 'live', {
    id: 'what-is-machine-learning',
    title: 'Learning from examples',
    summary: "Hand-written rules against learned ones: neighbours vote on a new fruit, and k-means finds groups with no labels.",
    minutes: 13,
    released: '2026-12-27',
  }),
  t('b3-ml-dl-ai', 3, 'Machine learning, deep learning and AI compared', 'live', {
    id: 'ai-ml-dl',
    title: 'AI, machine learning and deep learning',
    summary: "Three nested rings, what sets each apart, and where everyday examples belong.",
    minutes: 9,
    released: '2026-12-27',
  }),
  t('b3-training', 3, 'Training models', 'live', {
    id: 'gradient-descent',
    title: 'How a model learns: descending the loss',
    summary: 'Training as rolling downhill on a surface of errors: slopes, step sizes, momentum and Adam.',
    minutes: 15,
    released: '2026-12-27',
  }),
  t('b3-regression', 3, 'Regression and linear regression', 'live', {
    id: 'least-squares',
    title: 'Linear regression, seen as a shadow',
    summary: 'Fitting a line by least squares is projecting your data onto the space of possible predictions.',
    minutes: 14,
    released: '2026-12-27',
  }),
  t('b3-lists-modules', 3, 'Lists and modules', 'live', {
    id: 'lists-and-modules',
    title: 'Lists and modules',
    summary: "List methods, comprehensions, nested lists, and the modules that bring in maths and randomness.",
    minutes: 11,
    released: '2026-12-27',
  }),
  t('b3-libraries', 3, 'Twelve essential machine learning libraries', 'live', {
    id: 'ml-libraries',
    title: 'The machine learning library map',
    summary: "Widely used libraries grouped by the job they do, with the shape of each one’s code.",
    minutes: 9,
    released: '2026-12-27',
  }),
  t('b3-ann', 3, 'Artificial neural networks', 'live', {
    id: 'neural-network',
    title: 'Inside an artificial neural network',
    summary: 'Signals flow forward, errors flow back, and a decision surface bends to fit the data.',
    minutes: 16,
    released: '2026-12-27',
  }),

  // ── Book IV · Python Data Science ──────────────────────────────────────
  t('b4-business', 4, 'Data science in business', 'live', {
    id: 'data-science-in-business',
    title: 'Data science in business',
    summary: "A churn model only becomes useful with a threshold and the costs of each mistake. Set them and watch the profit move.",
    minutes: 12,
    released: '2026-12-27',
  }),
  t('b4-why-python', 4, 'Why Python for data science', 'live', {
    id: 'why-python',
    title: 'Why Python for data science',
    summary: "Readable code, a large standard library, and an ecosystem that does heavy work fast, shown with traced programs.",
    minutes: 9,
    released: '2026-12-27',
  }),
  t('b4-structures-oop', 4, 'Data structures and object-oriented programming', 'live', {
    id: 'records-and-classes',
    title: 'Records, dataclasses and a Dataset class',
    summary: "From dictionaries to dataclasses to a small table class with its own methods, traced in memory.",
    minutes: 12,
    released: '2026-12-27',
  }),
  t('b4-algorithms', 4, 'Seven key algorithms and models', 'live', {
    id: 'key-algorithms',
    title: 'Key algorithms, side by side',
    summary: "Several classic methods learn a border on the same data, so you can see how each one thinks.",
    minutes: 12,
    released: '2026-12-27',
  }),
  t('b4-aggregation-db', 4, 'Data aggregation and databases', 'live', {
    id: 'aggregation-and-databases',
    title: 'Aggregation and databases',
    summary: "Group, reduce and join with SQL on a real database running in the page, beside the same steps in pandas.",
    minutes: 13,
    released: '2026-12-27',
  }),
  t('b4-mining', 4, 'Nine data mining techniques', 'live', {
    id: 'data-mining',
    title: 'Data mining techniques',
    summary: "Association rules, anomalies and sequences drawn, and a map of the other techniques in Manifold.",
    minutes: 13,
    released: '2026-12-27',
  }),
]

export const partOf = (no: BookNo) => parts.find((p) => p.no === no)!
export const topicByLesson = (lessonId: string) => topics.find((x) => x.lesson?.id === lessonId)
export const liveTopics = () => topics.filter((x) => x.status === 'live' && x.lesson)
/** Lessons in reading order (book order), used for previous / next links. */
export const readingOrder = () => topics.filter((x) => x.lesson && x.status === 'live')
/** Position of a topic inside its book, 1-based. */
export const topicIndex = (topic: Topic) => topics.filter((x) => x.book === topic.book).indexOf(topic) + 1
/** Lesson ids per book, for completion marks. */
export const lessonsByBook = (): Record<number, string[]> => {
  const out: Record<number, string[]> = { 1: [], 2: [], 3: [], 4: [] }
  for (const x of topics) if (x.lesson && x.status === 'live') out[x.book].push(x.lesson.id)
  return out
}
