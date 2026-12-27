# Roadmap

Eigen (formerly Manifold) is a visual school for data science, AI, machine learning, deep learning and quantum computing. Its library holds the best books in the field, each followed in its own order, plus language tracks. The first book is Andrew Park's *Data Science for Beginners*. Every topic of that first book now has a lesson; next come more books (AI, machine learning, deep learning, quantum computing, chosen with the owner) and fuller language tracks. The live status is in [PROGRESS.md](PROGRESS.md) and the structure in [BOOK_CONTENTS.md](BOOK_CONTENTS.md).

## Phases

| Phase | Scope | Status |
| --- | --- | --- |
| Platform | Lesson engine, design system, live Python in the browser, CI deploy | done |
| Book I · Python for Beginners | 9 topics, from installing Python to applying it to decision trees | in progress |
| Book II · Python for Data Analysis | 6 topics: the analysis process, libraries, Matplotlib, industry applications | to do |
| Book III · Python Machine Learning | 7 topics; training models, regression and neural networks already have lessons | partly done |
| Book IV · Python Data Science | 6 topics: business use, algorithms, aggregation, databases, data mining | to do |
| Contents check | Match every topic to the printed table of contents | waiting for the contents pages |

## Platform improvements, alongside the daily lessons

- Python libraries in the lab (NumPy, pandas and Matplotlib via Pyodide packages) once Book II needs them.
- Predict-then-run questions inside lessons, and exercise checking for the Python exercises.
- Local reading progress on the contents page.
- A print stylesheet so any lesson can be printed as a handout.

## Status, 27 Dec 2026

- **The book:** every one of the 28 topics has a lesson. Next for the book: chapter numbers once the printed contents are checked, then more checks and exercises per lesson.
- **Language tracks:** Python is a complete course (24 lessons in six parts plus a final project, `part` field in `tracks.ts`). SQL, JavaScript, Rust and Go are open with two lessons each and should grow into the same shape: install, basics, control flow, collections, functions, real programs, a project. Planned next: TypeScript, Java, C, C++, R, Kotlin, Swift. Aim for 6–8 lessons per open track before opening many new ones.
- **Reading record:** progress, streaks, quick checks, practice problems and marks, all kept in the reader's browser.
