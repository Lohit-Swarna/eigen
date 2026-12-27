# Manifold

**A visual companion to Andrew Park's *Data Science for Beginners*.**
Live: https://lohit-swarna.github.io/manifold-academy/

Manifold follows the book's four parts (Python for Beginners, Python for Data Analysis, Python Machine Learning, Python Data Science) in order and gives each topic a short illustrated lesson: narrative on the left, a live figure on the right that changes scene by scene, and a final scene where the reader takes the controls. Python runs in the browser, so code can be edited and run inside the lesson.

Manifold is independent and not affiliated with the author or publisher. Its writing, figures and code are original, made to be read alongside the book.

## Status

See [docs/PROGRESS.md](docs/PROGRESS.md) for lessons done and the next topic. The book's structure and how it was sourced is in [docs/BOOK_CONTENTS.md](docs/BOOK_CONTENTS.md).

## Develop

```bash
npm ci
npm run dev        # http://localhost:5173/manifold-academy/
npm test           # maths and model tests
npm run build      # type-check, snapshot check, production build
npm run progress   # regenerate docs/PROGRESS.md
python3 scripts/python_snapshots.py   # recompute traced Python figures
```

Requires Node 22.18+ and Python 3.

## Docs

- [Adding the next lesson](docs/ADDING_A_CHAPTER.md)
- [Design system](docs/DESIGN.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: install, test, build and deploy to GitHub Pages.
