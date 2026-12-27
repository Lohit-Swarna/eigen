/** Phased roadmap shown on the Roadmap page and mirrored in docs/ROADMAP.md. */
export interface Phase {
  id: string
  title: string
  status: 'done' | 'active' | 'upcoming'
  goal: string
  items: string[]
}

export const phases: Phase[] = [
  {
    id: 'P0',
    title: 'Launch: the platform and five flagship chapters',
    status: 'done',
    goal: 'Prove the format: cinematic, interactive, mathematically honest chapters on a living knowledge map.',
    items: [
      '3D knowledge map of seven subjects and a growing list of planned chapters',
      'Scroll-driven chapter engine with sticky 3D stage, KaTeX and live controls',
      'Gradient descent, least squares, bias–variance, neural networks, attention',
      'Unit-tested math engines; CI that tests, builds and deploys to GitHub Pages on every push',
      'Quality modes, adaptive resolution and a no-WebGL fallback',
    ],
  },
  {
    id: 'P1',
    title: 'Foundations and statistics core',
    status: 'active',
    goal: 'Give every later chapter solid ground: linear algebra, calculus and probability, then inference.',
    items: [
      'Vectors, matrices as transformations, eigenvectors',
      'Gradients and the chain rule on computational graphs',
      'Probability as volume, CLT, maximum likelihood, confidence intervals, Bayesian updating',
      'Reusable visual primitives: vector fields, distributions, sampling animations',
    ],
  },
  {
    id: 'P2',
    title: 'Classical machine learning',
    status: 'upcoming',
    goal: 'Cover the ISLR / ESL canon as explorable worlds.',
    items: [
      'Logistic regression, ridge and lasso, cross-validation, k-NN',
      'Trees, random forests, boosting, SVMs and the kernel trick',
      'PCA, clustering, t-SNE/UMAP',
      'Bring-your-own-data sandbox (CSV upload, all in the browser)',
    ],
  },
  {
    id: 'P3',
    title: 'Deep learning in depth',
    status: 'upcoming',
    goal: 'Make the internals of modern networks visible and trainable in the browser.',
    items: [
      'How layers fold space; CNNs in 3D; RNNs and LSTMs',
      'Initialisation, normalisation, residual connections, double descent',
      'WebGPU-accelerated training for larger live demos',
    ],
  },
  {
    id: 'P4',
    title: 'Generative AI',
    status: 'upcoming',
    goal: 'From embeddings to diffusion, with real small models running client-side.',
    items: [
      'Embeddings as geometry; the transformer block by block; LLM training and RLHF',
      'Autoencoders and VAEs with latent-space walks; GANs; diffusion denoising',
      'Real pretrained small models in the browser (e.g. ONNX Runtime Web / Transformers.js)',
    ],
  },
  {
    id: 'P5',
    title: 'AI: search, planning and agents',
    status: 'upcoming',
    goal: 'The classical AI story through to modern agents.',
    items: ['BFS to A* in 3D mazes', 'Minimax and Monte Carlo tree search', 'Reinforcement learning value landscapes', 'Bayesian networks and LLM agents'],
  },
  {
    id: 'P6',
    title: 'Learning system',
    status: 'upcoming',
    goal: 'Turn chapters into a course people finish and remember.',
    items: [
      'Predict-then-reveal questions inside chapters and spaced-repetition review',
      'Local progress tracking and learning paths on the map',
      'Pre-rendered Manim intros and optional narrated audio',
      'Presenter mode for lecturers; embeddable chapters; translations',
    ],
  },
]
