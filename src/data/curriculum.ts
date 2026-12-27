/**
 * The single source of truth for the curriculum.
 * The knowledge map, the home page, the progress page and docs/PROGRESS.md
 * (via `npm run progress`) are all generated from this file.
 *
 * Keep this file free of runtime imports so Node can read it directly.
 */

export type SubjectId = 'foundations' | 'statistics' | 'data-science' | 'ml' | 'dl' | 'ai' | 'genai'
export type Status = 'live' | 'next' | 'planned'

export interface Subject {
  id: SubjectId
  name: string
  tagline: string
  color: string
}

export interface Reference {
  /** key into `books` */
  book: keyof typeof books
  /** chapter or section, e.g. "Ch. 3 · Linear Regression" */
  where: string
}

export interface ChapterMeta {
  id: string
  title: string
  subject: SubjectId
  status: Status
  summary: string
  prerequisites: string[]
  foundations: Reference[]
  /** ISO date the chapter went live */
  released?: string
  minutes?: number
}

export const books = {
  islr: { title: 'An Introduction to Statistical Learning (2nd ed.)', authors: 'James, Witten, Hastie & Tibshirani' },
  esl: { title: 'The Elements of Statistical Learning (2nd ed.)', authors: 'Hastie, Tibshirani & Friedman' },
  prml: { title: 'Pattern Recognition and Machine Learning', authors: 'Bishop' },
  dlbook: { title: 'Deep Learning', authors: 'Goodfellow, Bengio & Courville' },
  homl: { title: 'Hands-On Machine Learning (3rd ed.)', authors: 'Géron' },
  aima: { title: 'Artificial Intelligence: A Modern Approach (4th ed.)', authors: 'Russell & Norvig' },
  sutton: { title: 'Reinforcement Learning: An Introduction (2nd ed.)', authors: 'Sutton & Barto' },
  udl: { title: 'Understanding Deep Learning', authors: 'Prince' },
  strang: { title: 'Introduction to Linear Algebra', authors: 'Strang' },
  wasserman: { title: 'All of Statistics', authors: 'Wasserman' },
  vaswani: { title: 'Attention Is All You Need (2017)', authors: 'Vaswani et al.' },
} as const

export const subjects: Subject[] = [
  { id: 'foundations', name: 'Foundations', tagline: 'The geometry, calculus and probability everything else is built on.', color: '#e9e5ff' },
  { id: 'statistics', name: 'Statistics', tagline: 'Reasoning under uncertainty: estimation, inference and models.', color: '#5ce1ff' },
  { id: 'data-science', name: 'Data Science', tagline: 'Seeing structure in real, messy, high-dimensional data.', color: '#5eead4' },
  { id: 'ml', name: 'Machine Learning', tagline: 'Algorithms that learn patterns from examples.', color: '#ffb86b' },
  { id: 'dl', name: 'Deep Learning', tagline: 'Layered networks that learn their own representations.', color: '#ff6b9a' },
  { id: 'genai', name: 'Generative AI', tagline: 'Models that write, draw and reason: transformers to diffusion.', color: '#c084fc' },
  { id: 'ai', name: 'Artificial Intelligence', tagline: 'Search, planning, reasoning and agents that act.', color: '#60a5fa' },
]

const c = (
  id: string,
  subject: SubjectId,
  title: string,
  summary: string,
  status: Status = 'planned',
  prerequisites: string[] = [],
  foundations: Reference[] = [],
  extra: Partial<ChapterMeta> = {},
): ChapterMeta => ({ id, subject, title, summary, status, prerequisites, foundations, ...extra })

export const chapters: ChapterMeta[] = [
  // ── Foundations ───────────────────────────────────────────────────────────
  c('vectors-and-spaces', 'foundations', 'Vectors, spans and subspaces', 'Vectors as arrows and as data; what it means for vectors to span a space.', 'next', [], [{ book: 'strang', where: 'Ch. 1–3' }, { book: 'dlbook', where: 'Ch. 2 · Linear Algebra' }]),
  c('matrices-as-maps', 'foundations', 'Matrices as transformations of space', 'Watch a matrix stretch, rotate and fold the whole plane.', 'next', ['vectors-and-spaces'], [{ book: 'strang', where: 'Ch. 2 & 8' }]),
  c('eigenvectors', 'foundations', 'Eigenvectors: the axes a matrix respects', 'Directions a transformation only stretches, and why they matter for PCA and dynamics.', 'planned', ['matrices-as-maps'], [{ book: 'strang', where: 'Ch. 6' }]),
  c('derivatives-gradients', 'foundations', 'Derivatives, gradients and the shape of functions', 'Slopes in many dimensions and the gradient as the direction of steepest ascent.', 'planned', [], [{ book: 'dlbook', where: 'Ch. 4 · Numerical Computation' }]),
  c('chain-rule-graphs', 'foundations', 'The chain rule on computational graphs', 'How derivatives flow through compositions: the seed of backpropagation.', 'planned', ['derivatives-gradients'], [{ book: 'dlbook', where: 'Ch. 6.5' }]),
  c('probability-as-volume', 'foundations', 'Probability as area and volume', 'Events as regions, densities as landscapes, conditioning as zooming in.', 'planned', [], [{ book: 'wasserman', where: 'Ch. 1–2' }, { book: 'dlbook', where: 'Ch. 3' }]),
  c('information-theory', 'foundations', 'Entropy, cross-entropy and KL divergence', 'Measuring surprise, and why classifiers minimise cross-entropy.', 'planned', ['probability-as-volume'], [{ book: 'dlbook', where: 'Ch. 3.13' }, { book: 'prml', where: 'Ch. 1.6' }]),

  // ── Statistics ────────────────────────────────────────────────────────────
  c('distributions-clt', 'statistics', 'Distributions and the central limit theorem', 'Why averages of almost anything look Gaussian, built up one sample at a time.', 'next', ['probability-as-volume'], [{ book: 'wasserman', where: 'Ch. 5' }]),
  c('least-squares', 'statistics', 'Least squares as projection', 'Linear regression is a shadow: the fitted values are the projection of y onto the space of your features.', 'live', ['vectors-and-spaces'], [{ book: 'islr', where: 'Ch. 3 · Linear Regression' }, { book: 'prml', where: 'Ch. 3.1.2 · Geometry of least squares' }, { book: 'esl', where: 'Ch. 3.2' }], { released: '2026-12-27', minutes: 14 }),
  c('maximum-likelihood', 'statistics', 'Maximum likelihood, visually', 'Sliding parameters until the data looks least surprising.', 'next', ['distributions-clt'], [{ book: 'prml', where: 'Ch. 1.2.4 & 2.3.4' }, { book: 'wasserman', where: 'Ch. 9' }]),
  c('confidence-intervals', 'statistics', 'Confidence intervals and the bootstrap', 'A hundred parallel experiments and what fraction of intervals catch the truth.', 'planned', ['distributions-clt'], [{ book: 'islr', where: 'Ch. 5.2 · The Bootstrap' }, { book: 'wasserman', where: 'Ch. 8' }]),
  c('hypothesis-testing', 'statistics', 'Hypothesis tests and p-values', 'What a p-value is, and what it is not, in one picture.', 'planned', ['distributions-clt'], [{ book: 'wasserman', where: 'Ch. 10' }, { book: 'islr', where: 'Ch. 13' }]),
  c('bayesian-updating', 'statistics', 'Bayesian updating', 'Priors meet likelihoods and become posteriors, live.', 'planned', ['maximum-likelihood'], [{ book: 'prml', where: 'Ch. 2.1–2.3' }]),
  c('multiple-regression', 'statistics', 'Multiple regression and confounding', 'Holding other variables fixed, in three dimensions.', 'planned', ['least-squares'], [{ book: 'islr', where: 'Ch. 3.2' }]),

  // ── Data Science ──────────────────────────────────────────────────────────
  c('high-dimensional-data', 'data-science', 'Seeing high-dimensional data', 'Projections, scatter matrices and the curse of dimensionality.', 'planned', ['vectors-and-spaces'], [{ book: 'esl', where: 'Ch. 2.5' }]),
  c('pca', 'data-science', 'PCA: the directions that matter', 'Spin a cloud of points until its shadow keeps the most information.', 'next', ['eigenvectors', 'least-squares'], [{ book: 'islr', where: 'Ch. 12.2' }, { book: 'prml', where: 'Ch. 12.1' }]),
  c('kmeans-gmm', 'data-science', 'k-means and Gaussian mixtures', 'Clustering as an alternating dance of assignments and centres.', 'planned', ['pca'], [{ book: 'islr', where: 'Ch. 12.4' }, { book: 'prml', where: 'Ch. 9' }]),
  c('feature-engineering', 'data-science', 'Features, scaling and leakage', 'Why scaling changes the shape of the loss surface, and how leakage cheats.', 'planned', ['gradient-descent'], [{ book: 'homl', where: 'Ch. 2' }]),
  c('tsne-umap', 'data-science', 't-SNE and UMAP', 'Non-linear maps of high-dimensional neighbourhoods.', 'planned', ['pca'], [{ book: 'homl', where: 'Ch. 8' }]),
  c('causal-inference', 'data-science', 'Correlation, confounding and causality', 'Causal graphs and what happens when you intervene.', 'planned', ['multiple-regression'], []),

  // ── Machine Learning ──────────────────────────────────────────────────────
  c('gradient-descent', 'ml', 'Gradient descent on a loss landscape', 'Roll a ball down a 3D error surface and discover learning rates, momentum and Adam.', 'live', ['derivatives-gradients'], [{ book: 'dlbook', where: 'Ch. 4.3 & Ch. 8.3–8.5' }, { book: 'homl', where: 'Ch. 4 · Training Models' }], { released: '2026-12-27', minutes: 15 }),
  c('bias-variance', 'ml', 'The bias–variance tradeoff', 'Train the same model in a hundred parallel worlds and watch error split into bias, variance and noise.', 'live', ['least-squares'], [{ book: 'islr', where: 'Ch. 2.2.2' }, { book: 'esl', where: 'Ch. 7.3' }, { book: 'prml', where: 'Ch. 3.2' }], { released: '2026-12-27', minutes: 14 }),
  c('logistic-regression', 'ml', 'Logistic regression and decision boundaries', 'A plane, a sigmoid and the probability landscape it carves.', 'next', ['gradient-descent', 'maximum-likelihood'], [{ book: 'islr', where: 'Ch. 4.3' }, { book: 'prml', where: 'Ch. 4.3' }]),
  c('regularization', 'ml', 'Ridge and lasso as constrained geometry', 'Ellipses meeting a disc or a diamond: why lasso gives exact zeros.', 'next', ['least-squares', 'bias-variance'], [{ book: 'islr', where: 'Ch. 6.2' }, { book: 'esl', where: 'Ch. 3.4' }]),
  c('cross-validation', 'ml', 'Cross-validation and model selection', 'Folding the data to estimate the error you cannot see.', 'planned', ['bias-variance'], [{ book: 'islr', where: 'Ch. 5.1' }]),
  c('knn', 'ml', 'Nearest neighbours and the curse of dimensionality', 'Voronoi cells, k, and why neighbours drift apart in high dimensions.', 'planned', ['bias-variance'], [{ book: 'islr', where: 'Ch. 2.2.3' }, { book: 'esl', where: 'Ch. 2.5' }]),
  c('decision-trees', 'ml', 'Decision trees', 'Axis-aligned cuts that grow into a tree.', 'planned', ['bias-variance'], [{ book: 'islr', where: 'Ch. 8.1' }]),
  c('ensembles', 'ml', 'Bagging, random forests and boosting', 'Many weak opinions averaged, or corrected in sequence.', 'planned', ['decision-trees'], [{ book: 'islr', where: 'Ch. 8.2' }, { book: 'esl', where: 'Ch. 10 & 15' }]),
  c('svm-kernels', 'ml', 'Support vector machines and the kernel trick', 'Lift the data into 3D and a curved boundary becomes a flat plane.', 'planned', ['logistic-regression'], [{ book: 'islr', where: 'Ch. 9' }, { book: 'prml', where: 'Ch. 6–7' }]),

  // ── Deep Learning ─────────────────────────────────────────────────────────
  c('neural-network', 'dl', 'Inside a neural network: forward pass and backprop', 'Watch signals flow forward, errors flow backward, and a decision surface learn to bend.', 'live', ['gradient-descent', 'chain-rule-graphs'], [{ book: 'dlbook', where: 'Ch. 6 · Deep Feedforward Networks' }, { book: 'prml', where: 'Ch. 5.3 · Error Backpropagation' }, { book: 'homl', where: 'Ch. 10' }], { released: '2026-12-27', minutes: 16 }),
  c('layers-fold-space', 'dl', 'How layers fold space', 'Each layer bends the plane until the classes come apart.', 'next', ['neural-network', 'matrices-as-maps'], [{ book: 'udl', where: 'Ch. 3–4' }]),
  c('cnn', 'dl', 'Convolutions in 3D', 'Filters sliding over images and the feature maps they build.', 'next', ['neural-network'], [{ book: 'dlbook', where: 'Ch. 9' }, { book: 'homl', where: 'Ch. 14' }]),
  c('training-dynamics', 'dl', 'Initialisation, normalisation and residuals', 'Why deep nets were hard to train and what fixed it.', 'planned', ['neural-network'], [{ book: 'dlbook', where: 'Ch. 8.4 & 8.7' }, { book: 'udl', where: 'Ch. 11' }]),
  c('regularization-dl', 'dl', 'Dropout, weight decay and double descent', 'Generalisation in over-parameterised networks.', 'planned', ['neural-network', 'bias-variance'], [{ book: 'dlbook', where: 'Ch. 7' }, { book: 'udl', where: 'Ch. 8–9' }]),
  c('rnn-lstm', 'dl', 'Sequences: RNNs and LSTMs', 'Memory carried through time, and the gates that protect it.', 'planned', ['neural-network'], [{ book: 'dlbook', where: 'Ch. 10' }, { book: 'homl', where: 'Ch. 15' }]),

  // ── Generative AI ─────────────────────────────────────────────────────────
  c('embeddings', 'genai', 'Embeddings: meaning as geometry', 'Words and images as points, analogies as arrows.', 'next', ['vectors-and-spaces'], [{ book: 'homl', where: 'Ch. 16' }]),
  c('attention', 'genai', 'Attention: how tokens talk to each other', 'Queries, keys and values in 3D: each token decides whom to listen to.', 'live', ['embeddings', 'neural-network'], [{ book: 'vaswani', where: '§3.2 · Scaled dot-product attention' }, { book: 'udl', where: 'Ch. 12 · Transformers' }, { book: 'homl', where: 'Ch. 16' }], { released: '2026-12-27', minutes: 14 }),
  c('transformer-block', 'genai', 'The transformer, block by block', 'Residual streams, multi-head attention and MLPs stacked into a language model.', 'next', ['attention'], [{ book: 'udl', where: 'Ch. 12' }]),
  c('autoencoders-vae', 'genai', 'Autoencoders and VAEs', 'Squeezing data through a bottleneck and walking its latent space.', 'planned', ['neural-network', 'information-theory'], [{ book: 'dlbook', where: 'Ch. 14 & 20.10.3' }, { book: 'udl', where: 'Ch. 17' }]),
  c('gans', 'genai', 'GANs: the adversarial game', 'A forger and a detective improving each other.', 'planned', ['neural-network'], [{ book: 'dlbook', where: 'Ch. 20.10.4' }, { book: 'udl', where: 'Ch. 15' }]),
  c('diffusion', 'genai', 'Diffusion models: from noise to image', 'Learning to reverse a slow walk into noise.', 'planned', ['autoencoders-vae'], [{ book: 'udl', where: 'Ch. 18' }]),
  c('llm-training', 'genai', 'How LLMs are trained', 'Next-token prediction, scale, instruction tuning and RLHF.', 'planned', ['transformer-block'], [{ book: 'udl', where: 'Ch. 12' }]),

  // ── AI ────────────────────────────────────────────────────────────────────
  c('search', 'ai', 'Search and planning: BFS to A*', 'Frontiers expanding through a 3D maze, guided by heuristics.', 'next', [], [{ book: 'aima', where: 'Ch. 3' }]),
  c('game-trees', 'ai', 'Game trees, minimax and MCTS', 'Thinking ahead, pruning, and sampling the future.', 'planned', ['search'], [{ book: 'aima', where: 'Ch. 5' }]),
  c('mdp-rl', 'ai', 'Reinforcement learning: values and policies', 'A value landscape forming over a gridworld as an agent learns.', 'planned', ['search'], [{ book: 'sutton', where: 'Ch. 3–6' }]),
  c('bayes-nets', 'ai', 'Bayesian networks', 'Beliefs flowing along a graph of causes.', 'planned', ['bayesian-updating'], [{ book: 'aima', where: 'Ch. 13' }, { book: 'prml', where: 'Ch. 8' }]),
  c('agents', 'ai', 'Agents that plan with language models', 'Tools, memory and planning loops.', 'planned', ['llm-training', 'search'], [{ book: 'aima', where: 'Ch. 2' }]),
]

export const chapterById = (id: string) => chapters.find((ch) => ch.id === id)
export const subjectById = (id: SubjectId) => subjects.find((s) => s.id === id)!
export const liveChapters = () =>
  chapters.filter((ch) => ch.status === 'live').sort((a, b) => (a.released ?? '').localeCompare(b.released ?? ''))
