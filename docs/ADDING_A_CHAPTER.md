# Adding a chapter

This is the checklist for each new chapter (one per day). It is written so a fresh session with no other context can follow it.

**Repo:** `Lohit-Swarna/manifold-academy` · **Live site:** https://lohit-swarna.github.io/manifold-academy/ · **Default branch:** `main` (pushing to it deploys)

## 0. Get oriented (2 minutes)

```bash
git pull
npm ci
cat docs/PROGRESS.md | head -60     # what's live, what's next, the daily log
ls src/chapters                      # existing chapters (never rewrite these unless fixing a bug)
```

Pick the chapter to build: the first unchecked item under **Up next** in `docs/PROGRESS.md` whose prerequisites are live or simple enough to explain inline. If nothing fits, pick a `planned` chapter. Find its entry (id, title, subject, prerequisites, textbook references) in `src/data/curriculum.ts`.

## 1. Write the maths engine first

- Put pure functions in `src/lib/math/<topic>.ts` (or `src/chapters/<id>/model.ts` for chapter-specific models).
- Add tests next to them in a `*.test.ts` file: check gradients with finite differences, known closed-form answers, invariants (probabilities sum to 1, residuals orthogonal, etc.).
- Reuse what exists: `linalg.ts` (solve, least squares, projections), `polynomial.ts`, `optimizers.ts`, `mlp.ts`, `attention.ts`, `random.ts` (seeded RNG + Gaussian).

## 2. Build the chapter

Create `src/chapters/<id>/index.tsx`. **The folder name must equal the chapter id in the curriculum**; the registry discovers it automatically (no import to add).

Skeleton (copy the structure of an existing chapter such as `gradient-descent`):

```tsx
import { OrbitControls } from '@react-three/drei'
import { ChapterShell, Try, type Step } from '../../components/ChapterShell'
import { ControlBar, Slider } from '../../components/Controls'
import { Stage } from '../../components/Stage'
import { Tex } from '../../components/Tex'
import { CameraRig } from '../../components/three/CameraRig'

export default function MyChapter() {
  const steps: Step[] = [
    { title: 'A question worth asking', body: <p>…</p> },
    // 6–9 scenes: story → play → formalise → lab
  ]
  const stage = (active: number) => (
    <>
      <Stage label="Text description of what the scene shows" camera={{ position: [6, 5, 8] }}>
        <color attach="background" args={['#06070e']} />
        <OrbitControls makeDefault enableDamping />
        <CameraRig position={SHOTS[active].cam} target={SHOTS[active].target} />
        {/* scene content that depends on `active` */}
      </Stage>
      {active === steps.length - 1 && <ControlBar label="Lab controls">{/* Sliders */}</ControlBar>}
    </>
  )
  return <ChapterShell id="my-chapter" steps={steps} stage={stage} takeaways={[…]} exercises={[…]} />
}
```

Quality bar (match the existing chapters):
- 6–9 scenes; the first is a picture, not a definition; the last is a free-play **lab** with all controls.
- One camera shot per scene (`CameraRig`); a `stage-hud` readout of the live numbers; a `stage-legend` when colours need explaining.
- Every visual comes from the tested engine. Equations in KaTeX (`<Tex>` inline, `<Tex block>` display; long equations use `aligned` so they fit the card).
- Colours: cyan `#5ce1ff`, violet `#a78bfa`/`#c084fc`, rose `#ff6b9a`, amber `#ffb86b`, teal `#5eead4` on background `#06070e`. Use `meshBasicMaterial` with `color.multiplyScalar(>1)` and `toneMapped={false}` for things that should glow.
- Respect lite mode: `useQuality((s) => s.mode === 'lite')` → fewer segments/points.
- Original words only. Cite textbooks in the curriculum entry, never copy their text or figures.

## 3. Register it in the data

In `src/data/curriculum.ts`:
- Set the chapter's `status: 'live'`, and add `{ released: 'YYYY-MM-DD', minutes: N }` (date in Asia/Kolkata).
- Promote one or two `planned` chapters to `next`, and **add new planned chapters** so the map keeps growing (keep prerequisites pointing at existing ids).

In `src/data/devlog.ts`, add a new entry at the **top**: `{ date, title: 'Day N · <chapter title>', chapters: ['<id>'], notes: [...] }`.

Then regenerate the tracker:

```bash
npm run progress
```

## 4. Check

```bash
npm test          # all engine tests pass
npm run build     # type-check + production build must succeed
npm run dev       # open http://localhost:5173/manifold-academy/#/chapter/<id> and scroll every scene
```

Make sure existing chapters still load (home page map, and at least one older chapter).

## 5. Ship

```bash
git add -A
git commit -m "Day N: <chapter title>"
git push origin main
```

Then confirm the **Build and deploy to GitHub Pages** workflow run succeeded (`gh api repos/Lohit-Swarna/manifold-academy/actions/runs?per_page=1`) and the live chapter URL loads: `https://lohit-swarna.github.io/manifold-academy/#/chapter/<id>`.

## Never

- Never rebuild or restyle completed chapters wholesale; improve them in small, separate commits.
- Never break an existing chapter's id (URLs are shared by students).
- Never skip tests or disable the type-check to get a green build.
