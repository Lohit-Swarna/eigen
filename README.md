# Manifold · a visual university for data science and AI

**Live site:** https://lohit-swarna.github.io/manifold-academy/

Manifold teaches statistics, machine learning, deep learning, AI and generative AI as places you can walk around. Every chapter is a short, interactive film: scroll to move the story, drag to orbit the 3D scene, and change the numbers to watch the mathematics respond. Think 3Blue1Brown meets an explorable 3D world.

- **A living 3D knowledge map** of seven subjects, with every chapter placed by its prerequisites.
- **Scroll-driven chapters** with a sticky 3D stage, KaTeX equations, live controls and a free-play lab at the end.
- **Honest simulations**: optimisers really step, networks really train, projections really solve the normal equations, all in the browser from unit-tested code.
- **Grows every day**: see the [progress tracker](docs/PROGRESS.md) and the [roadmap](docs/ROADMAP.md).

## Chapters live

| Chapter | Subject |
| --- | --- |
| Gradient descent on a loss landscape | Machine learning |
| Least squares as projection | Statistics |
| The bias–variance tradeoff | Machine learning |
| Inside a neural network: forward pass and backprop | Deep learning |
| Attention: how tokens talk to each other | Generative AI |

The full, always-current list is in [docs/PROGRESS.md](docs/PROGRESS.md).

## Develop

```bash
npm ci            # install
npm run dev       # local dev server
npm test          # unit tests for the math engines
npm run build     # type-check and production build
npm run progress  # regenerate docs/PROGRESS.md from the curriculum
```

Requires Node 22.18 or newer.

## Docs

- [Architecture](docs/ARCHITECTURE.md): stack, folders, the chapter engine and design decisions
- [Roadmap](docs/ROADMAP.md): research, curriculum map and phases
- [Adding a chapter](docs/ADDING_A_CHAPTER.md): the exact steps for each new daily chapter
- [Progress](docs/PROGRESS.md): completed chapters, what's next and the daily log

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: install, test, type-check, build and deploy to GitHub Pages. For this to work the repository must be public (or on a plan that allows private Pages) and **Settings → Pages → Build and deployment → Source** must be set to **GitHub Actions**.

## Foundations and credits

Chapters build on the ideas in *An Introduction to Statistical Learning*, *The Elements of Statistical Learning*, Bishop's *Pattern Recognition and Machine Learning*, Goodfellow, Bengio & Courville's *Deep Learning*, Géron's *Hands-On Machine Learning*, Russell & Norvig's *AIMA*, Sutton & Barto, and Prince's *Understanding Deep Learning*. All explanations, code and visuals are original; no text or figures are copied.
