# Adding the next lesson

Manifold is a visual companion to Andrew Park's *Data Science for Beginners* and follows it **in order**, one topic a day. This checklist is written so a fresh session with no other context can follow it.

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

**What not to do:** don't use other textbooks or curricula as sources, don't quote the book, and don't attribute examples or claims to the author. Each lesson is Manifold's own explanation of the book's topic. The "In the book" section that ChapterShell adds at the end of every lesson says exactly this.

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
