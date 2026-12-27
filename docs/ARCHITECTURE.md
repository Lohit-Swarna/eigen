# Architecture

## Stack

| Concern | Choice | Why |
| --- | --- | --- |
| App | Vite + React 19 + TypeScript | Fast builds, code-splitting per chapter, strict types |
| 3D | three.js via React Three Fiber + drei | Declarative scenes that re-render from state; drei gives orbit controls, lines, HTML labels, performance helpers |
| Python | Pyodide, self-hosted under `/pyodide/` | Real CPython in the browser for the live labs; loaded only when a reader presses Run |
| Maths typesetting | KaTeX | Renders synchronously and fast; no layout jank while scrolling |
| State | React state + a tiny zustand store for graphics quality | Chapters are self-contained; only the quality mode is global |
| Routing | React Router with `HashRouter` | Deep links work on GitHub Pages without server rewrites |
| Tests | Vitest | Every engine that drives a visual is unit-tested (gradients checked against finite differences, etc.) |
| Hosting | GitHub Pages via GitHub Actions | Push to `main` = tested, built and deployed |

## Folders

```
src/
  App.tsx, main.tsx            entry, routes
  components/
    ChapterShell.tsx           the chapter engine (hero, scroll narrative, sticky stage, outro)
    Stage.tsx                  shared <Canvas>: paper background, adaptive DPR, no-WebGL fallback
    PlateSurface.tsx           Plate I on the home page: an engraved error surface
    Mark.tsx                   the Eigen mark (an eigenvector)
    python/                    TracePlayer + MemoryDiagram (traced Python), PythonLab (Pyodide), Terminal, CodeBlock
    Controls.tsx               Slider, Segmented, ControlBar
    Tex.tsx                    KaTeX wrapper
    three/CameraRig.tsx        glides the camera between per-scene shots
    three/Primitives.tsx       Arrow, grids, axes
  chapters/<id>/index.tsx      one folder per chapter; auto-registered (see registry.ts)
  chapters/registry.ts         import.meta.glob → lazy chapter components
  data/curriculum.ts           single source of truth: the book, its four parts, topics, statuses and lessons
  data/devlog.ts               daily development log
  lib/palette.ts               figure colours (mirror of the CSS tokens)
  lib/python/                  inspector.py (statement-by-statement memory tracer), Pyodide runtime
  archive/                     lessons outside the book's topics; not routed
  lib/math/*.ts                pure maths engines + *.test.ts
  lib/quality.ts               graphics quality store and WebGL detection
  pages/                       Home (masthead + contents), ChapterPage, ProgressPage, AboutPage, NotFound
scripts/generate-progress.ts   writes docs/PROGRESS.md from the data files
scripts/python_snapshots.py    pre-computes traced Python figures (snippets.json → snapshots.json)
scripts/copy-pyodide.mjs       copies the Pyodide runtime into public/pyodide before dev/build
```

## The chapter engine

A chapter is a React component that renders `<ChapterShell>` with:

- `steps`: an array of `{ title, body }` scenes. The body is prose plus `<Tex>` maths and `<Try>` prompts.
- `stage(active)`: a function from the active scene index to the 3D stage. The shell tracks which scene card is in the middle of the viewport (IntersectionObserver) and calls `stage` with its index, so the scene can switch camera shot, layers and parameters as the reader scrolls.
- `takeaways`, `exercises`: shown after the story with the textbook references from the curriculum.

Conventions every chapter follows:

1. **Story → play → formalise.** Open with a picture, then the notation, and end with a free-play lab scene with full controls.
2. **One camera shot per scene** via `<CameraRig position target />`; the user can still orbit.
3. **Real computation.** Visuals are driven by functions in `src/lib/math` (or a chapter-local `model.ts`) that have unit tests.
4. **Accessible.** The `<Stage label>` describes the scene; all controls are native inputs with labels; the narrative text carries the full explanation; reduced-motion users get instant camera moves.
5. **Performance.** Respect `useQuality().mode === 'lite'` (fewer segments). `<Stage>` also degrades automatically on slow frames.

## Tracks, practice and the reader's record

- `LessonShell` (in `src/components/ChapterShell.tsx`) is the reading engine. `ChapterShell` fills its heading and pager from the book curriculum; `TrackShell` (`src/components/TrackShell.tsx`) from `src/data/tracks.ts`.
- Track lessons: `src/tracks/<track>/<lesson>.tsx`, discovered by `src/tracks/registry.ts`; pages in `src/pages/TracksPage.tsx` and `src/pages/TrackPage.tsx`.
- Code that runs in the page: Python via Pyodide (`src/lib/python/runtime.ts`: `tracePython` for traced labs, `checkPython` for graded practice); SQL via sql.js (`src/lib/sql/engine.ts`, the wasm file is bundled by Vite); JavaScript in a sandboxed Web Worker with a 3-second limit (`src/lib/js/run.ts`).
- Languages the browser can't run use `StepThrough` (`src/components/StepThrough.tsx`): prepared steps drawn beside the code.
- `src/components/Practice.tsx` grades problems; `src/components/Check.tsx` is the multiple-choice check for book lessons.
- `src/lib/progress.ts` is the reader's record (zustand `persist`, localStorage `manifold-record`, version 2). Marks are computed by `award(allGroups())`, where `src/data/groups.ts` lists lesson ids per book and per track. Nothing leaves the browser.

## Rendering and performance

- `Stage` sets DPR `[1, 2]` or `[1, 1.25]` (lite), adds `PerformanceMonitor` + `AdaptiveDpr`, and paints the paper background. There is no post-processing.
- The first visit picks lite mode automatically on devices with ≤ 4 cores or ≤ 4 GB memory; the header toggle overrides and persists it.
- Each chapter is its own lazily loaded chunk, so adding chapters never slows the home page.
- Without WebGL, every stage shows a text fallback and the home page keeps the full curriculum list.

## Deployment

`.github/workflows/deploy.yml` runs on pushes and PRs to `main`: `npm ci` → `npm test` → `npm run build` (with `BASE_PATH=/<repo>/`) → upload Pages artifact → deploy (main only). `dist/404.html` is a copy of `index.html` as a safety net.

## Design decisions

- **Design:** see DESIGN.md. Light paper theme, one accent, figures as drawings.
- **Traced Python figures are pre-computed** with the same inspector that runs in Pyodide, so lessons load instantly and only the lab downloads Python.
- **React Three Fiber over Manim for the interactive layer.** Manim renders beautiful video but is not interactive. Students need to grab the parameters. Manim is on the roadmap for pre-rendered intro clips generated in CI.
- **Hand-rolled camera easing instead of GSAP for now.** Scenes only need damped camera moves; GSAP can be added for complex timelines without changing the chapter API.
- **Hash routing.** GitHub Pages can't rewrite paths; hash URLs keep every chapter linkable.
- **Data-driven curriculum.** One file feeds the map, home page, progress page and docs, so adding a chapter is a small, safe change.
