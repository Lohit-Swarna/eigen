# Roadmap

Manifold is a continuously growing visual university. The roadmap below never "finishes": when a phase is done, the curriculum map in `src/data/curriculum.ts` gains new chapters and the next phase starts.

## Research: what inspires this

| Project | What we take from it |
| --- | --- |
| 3Blue1Brown and Manim | Story-first explanations; one idea per scene; equations arrive after the picture |
| Distill.pub (e.g. *Communicating with Interactive Articles*) | Explorable explanations with figures that respond to the reader |
| Seeing Theory (Brown University) | Probability and statistics as direct manipulation |
| R2D3, *A Visual Introduction to Machine Learning* | Scroll-driven storytelling with a sticky visual |
| TensorFlow Playground | Train a real network in the browser and watch the decision boundary move |
| CNN Explainer, Transformer Explainer (Georgia Tech Polo Club) | Faithful, step-by-step views of real architectures |
| LLM Visualization (Brendan Bycroft) | 3D walk-through of a transformer's actual computation |
| Bret Victor's explorable explanations | Let readers change the assumptions and see consequences immediately |

Our twist: combine all of these in **3D**, in one connected **knowledge map**, with a consistent chapter format, grounded in the standard textbooks (ISLR, ESL, PRML, Goodfellow et al., Hands-On ML, AIMA, Sutton & Barto, Understanding Deep Learning), with all explanations and visuals original.

## Chapter format

1. **See:** a cinematic scene that poses the question.
2. **Play:** live parameters, honest simulation.
3. **Formalise:** the notation, tied to what was just seen.
4. **Lab:** a final free-play scene with every control.
5. **Remember:** takeaways, exercises, textbook pointers, and where the idea leads next on the map.

## Phases

### P0 · Launch (done, 2026-12-27)
- 3D knowledge map, chapter engine, quality modes, fallbacks
- Chapters: gradient descent, least squares as projection, bias–variance, neural network forward/backprop, attention
- Unit-tested math engines; CI/CD to GitHub Pages

### P1 · Foundations and statistics core (in progress)
Vectors and spans, matrices as transformations, eigenvectors, gradients, chain rule on graphs, probability as volume, entropy and KL, CLT, maximum likelihood, confidence intervals and the bootstrap, hypothesis tests, Bayesian updating, multiple regression.

### P2 · Classical machine learning
Logistic regression, ridge and lasso geometry, cross-validation, k-NN and the curse of dimensionality, decision trees, ensembles, SVMs and kernels, PCA, clustering, t-SNE/UMAP, causal thinking. Bring-your-own-data sandbox.

### P3 · Deep learning in depth
How layers fold space, CNNs in 3D, initialisation/normalisation/residuals, dropout and double descent, RNNs and LSTMs. WebGPU-accelerated training for bigger live demos.

### P4 · Generative AI
Embeddings as geometry, the full transformer block, LLM training (pretraining, instruction tuning, RLHF), autoencoders and VAEs, GANs, diffusion. Real small pretrained models running client-side (ONNX Runtime Web / Transformers.js).

### P5 · AI: search, planning, agents
BFS to A* in 3D mazes, minimax and MCTS, reinforcement learning value landscapes, Bayesian networks, LLM agents.

### P6 · Learning system
Predict-then-reveal questions, spaced-repetition review, local progress and learning paths on the map, Manim-rendered intros generated in CI, narrated audio, presenter mode for lecturers, embeddable chapters, translations.

## Technology roadmap

- **Now:** Vite, React, TypeScript, React Three Fiber, drei, postprocessing, KaTeX, Vitest, GitHub Actions → Pages.
- **Next:** shared visual primitives (vector fields, distributions, matrices as grids), shader-based surfaces reused across chapters, a `?embed` mode.
- **Later:** WebGPU compute for training, in-browser model inference, Manim pipeline for pre-rendered clips, optional narration.

The live, always-current list of chapters is in [PROGRESS.md](PROGRESS.md) and on the site's Progress page.
