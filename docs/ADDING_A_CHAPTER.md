# Adding the next lesson

Eigen's first book is Andrew Park's *Data Science for Beginners*, followed **in order**, one topic a day. Other books join the library as their own curricula. This checklist is written so a fresh session with no other context can follow it.

**Repo:** `Lohit-Swarna/manifold-academy` · **Live site:** https://lohit-swarna.github.io/manifold-academy/ · **Branch:** `main` (every push deploys)

## 0. Orient (2 minutes)

```bash
git pull
npm ci
head -40 docs/PROGRESS.md        # "Next to build" names the topic
cat docs/BOOK_CONTENTS.md         # the book's structure and the rules while it is provisional
cat docs/DESIGN.md                # the visual rules every lesson follows
ls src/chapters                   # existing lessons: never rebuild these
```

**Which topic:** the first topic in `src/data/curriculum.ts` (book order) whose `status` is not `'live'`. `docs/PROGRESS.md` shows it under "Next to build". Don't skip ahead and don't invent topics. If `book.contentsVerified` is `false`, treat topic titles as provisional: no chapter numbers, no made-up sub-sections.

**What not to do:** don't mix other books into a book's lessons (each book is followed on its own), don't quote the book, and don't attribute examples or claims to the author. Each lesson is Eigen's own explanation of the book's topic. The "In the book" section that ChapterShell adds at the end of every lesson says exactly this.

## 1. Plan the lesson (6–8 scenes)

Story → see → formalise → practise:
1. A first scene that shows the idea as a picture.
2. Scenes that each add one idea, each with its own figure state.
3. A final **lab** scene where the reader takes the controls (sliders or a live Python editor).
4. A summary, 3–4 exercises, and Python where it helps.

Pick the figure type that explains the topic best:
- **Python tracing** (Book I topics especially): put programs in `src/chapters/<id>/snippets.json`, run `python3 scripts/python_snapshots.py` to pre-compute `snapshots.json`, and show them with `TracePlayer` (code + memory diagram). End with `PythonLab` for live, editable Python (Pyodide, served from our own site). See `src/chapters/variables-and-types`.
- **Terminal figure:** `Terminal` from `src/components/python/Terminal.tsx` (see `python-setup`).
- **3D scene:** `<Stage>` + React Three Fiber + `<CameraRig>` per scene (see `gradient-descent`, `least-squares`, `neural-network`). Maths lives in `src/lib/math` with tests.
- **SVG plate:** a drawn diagram in the palette from `src/lib/palette.ts`.

## 2. Build it

Create `src/chapters/<lesson-id>/index.tsx`. The folder name is the lesson id and the URL (`#/chapter/<lesson-id>`). It is discovered automatically; there is no import to add.

```tsx
import { ChapterShell, Aside, Try, type Step } from '../../components/ChapterShell'

export default function MyLesson() {
  const steps: Step[] = [
    { title: 'A picture of the idea', caption: 'What the figure shows', body: <p>…</p> },
    // …
  ]
  const stage = (active: number) => /* the figure for scene `active` */ null
  return <ChapterShell id="my-lesson" steps={steps} stage={stage} takeaways={[…]} exercises={[…]} hint="Drag to turn" />
}
```

Follow `docs/DESIGN.md`: palette colours only (import from `src/lib/palette.ts`), no glows or gradients, mono labels in figures (`className="fig-label"` for drei `<Html>`), one vermilion highlight for what changed. Respect `useQuality().mode === 'lite'` in 3D scenes.

## 3. Register it

In `src/data/curriculum.ts`, on the topic you built:
- set `status: 'live'` and add the `lesson` object: `{ id, title, summary, minutes, released: 'YYYY-MM-DD' }` (date in Asia/Kolkata);
- set the following topic's status to `'next'`.

In `src/data/devlog.ts`, add a new entry at the **top**: `{ date, title, lessons: ['<lesson-id>'], notes: [...] }`.

Then:

```bash
npm run progress                       # regenerates docs/PROGRESS.md
python3 scripts/python_snapshots.py    # only if you added or changed snippets.json
```

## 4. Check

```bash
npm test         # maths engines and models
npm run build    # type-check, snapshot freshness check, production build
npm run dev      # open http://localhost:5173/manifold-academy/#/chapter/<lesson-id>
```

Scroll through every scene, try the lab, and open the home page and one older lesson to make sure nothing else broke.

## 5. Ship

```bash
git add -A
git commit -m "Lesson: <book numeral> · <topic title>"
git push origin main
```

Confirm the "Build and deploy to GitHub Pages" run succeeded (`gh api "repos/Lohit-Swarna/manifold-academy/actions/runs?per_page=1"`) and the lesson URL loads.

## When the printed contents arrive

Update `src/data/curriculum.ts` to match the printed table of contents exactly (rename or split topics, add chapter numbers to titles if useful), set `book.contentsVerified = true`, update `docs/BOOK_CONTENTS.md`, keep existing lesson ids, then run `npm run progress`.

## Quick checks and practice (every lesson)

- Book lessons end with **Check yourself**: pass `checks={[{ question, options, answer, explain }]}` to `ChapterShell`. Two or three per lesson. They are recorded in the reader's browser and count toward marks.
- Track lessons end with **Practice**: pass `practice={[…]}` (see `src/components/Practice.tsx`). Kinds:
  - `choose`: predict the output or pick the right statement (works for every language).
  - `lines`: click the line with the bug.
  - `python` / `js`: the reader writes code; each test is an expression evaluated after their program (`{ expr, expect }`) or the printed output (`{ stdout }`). Python runs in Pyodide, JavaScript in a sandboxed worker.
  - `sql`: the reader's query is compared with a reference query on the same setup (`ordered: true` when row order matters).
- **Verify every graded answer before shipping**: run a correct solution against the tests (Python: exec `CHECKER` from `src/lib/python/runtime.ts` with `python3`; SQL and JS: `node` with `sql.js` and an `AsyncFunction`, as the runners do), and check that a wrong one fails.

## When every topic has a lesson

All 28 book topics are live, so `docs/PROGRESS.md` no longer names a book topic. Each day, do **one** of these, in this order of preference:

1. **A new track lesson** for the track with the fewest lessons (PROGRESS.md names it), or open the next planned track. See “Adding a track lesson” below.
2. **Deepen a book lesson**: the oldest lesson without a `checks` section gets 2–3 checks; or a figure that's unclear gets fixed. Don't rebuild a finished lesson.
3. **Chapter numbers**: when photos of the printed contents arrive, do “When the printed contents arrive” above first, before anything else.

## Adding a track lesson

Language tracks are separate from the book: never attribute them to it. Data lives in `src/data/tracks.ts`; each lesson is one file, `src/tracks/<track>/<lesson-id>.tsx`, discovered automatically and routed at `#/track/<track>/<lesson-id>`.

**The format (keep it; it's what makes the tracks different from tutorial sites):**
1. Open on a **real situation**, set in everyday life: a railway counter, a delivery app, a class election, a wallet payment. The `world` field says it in one line.
2. **Draw the language's idea** before the syntax: memory boxes (`MemoryBoxes`), lanes, flowing items. One vermilion highlight for what changed.
3. **Run it**:
   - Python: snippets in `src/tracks/python/<lesson>.snippets.json` → `python3 scripts/python_snapshots.py` → `traced(...)` + `PythonLab`.
   - SQL: `SqlLab` with a setup script (`autorun` for figures).
   - JavaScript: `JsLab` (sandboxed worker, top-level `await` works).
   - Compiled languages (Rust, Go, and planned Java, C, C++, Kotlin, Swift): `StepThrough` with prepared steps `{ line, note, out, error? }` and a `draw(i)` figure. Every step must match what the real compiler or program does: if you can't run the language here, keep programs small enough to check by reading, and say “one possible run” wherever output order isn't fixed.
4. **Practice**: 3–4 problems, mixing predict, find-the-line and (where runnable) write-the-code. Verify answers as above.

Wrap the lesson in `TrackShell track="<id>" lesson="<lesson-id>"`, add `{ id, title, world, summary, minutes, released }` to that track's `lessons` in `src/data/tracks.ts`, add a devlog entry (lesson ids as `track/<track>/<lesson-id>`), then `npm run progress`, test, build, ship as above.

To open a planned track: set its `status: 'open'`, write a `runNote`, add its first two lessons, add its glyph to `GLYPH` in `src/components/Record.tsx`, and add its keywords to `highlightAs` in `src/components/python/highlight.tsx`.

## A Python track lesson with `PyLesson`

Most Python track lessons use `src/components/PyLesson.tsx`: write `<id>.snippets.json`, run `python3 scripts/python_snapshots.py`, then a `.tsx` that passes the scenes (each a snippet `key`, or a static `figure` such as a terminal), a lab, takeaways and practice. Practice tests can be `{expr, expect}`, `{stdout}` or `{raises, error}`. Register the lesson in `tracks.ts` with its `part`; lessons are grouped by part on the track page.
