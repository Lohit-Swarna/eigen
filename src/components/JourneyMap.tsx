import { Link, useNavigate } from 'react-router-dom'
import type { Track } from '../data/tracks'
import { lessonUnlocked } from '../lib/access'
import { useProgress } from '../lib/progress'

const PER_ROW = 6
const COL = 160
const ROW = 150
const PAD_X = 120
const PAD_Y = 70

/**
 * A track drawn as a road: one stop per lesson, snaking left to right and
 * back. Finished stops are filled, the next one pulses, later ones are locked.
 */
export function JourneyMap({ track }: { track: Track }) {
  const lessons = useProgress((s) => s.lessons)
  const nav = useNavigate()
  const ids = track.lessons.map((l) => l.id)
  const n = ids.length
  const rows = Math.ceil(n / PER_ROW)
  const W = PAD_X * 2 + COL * (PER_ROW - 1)
  const H = PAD_Y * 2 + ROW * (rows - 1) + 30
  const at = (i: number) => {
    const r = Math.floor(i / PER_ROW)
    const c = i % PER_ROW
    const x = PAD_X + COL * (r % 2 === 0 ? c : PER_ROW - 1 - c)
    return { x, y: PAD_Y + ROW * r }
  }
  const done = ids.map((id) => !!lessons[`track/${track.id}/${id}`]?.completed)
  const open = ids.map((_, i) => lessonUnlocked(lessons, track.id, ids, i))
  const current = ids.findIndex((_, i) => open[i] && !done[i])
  const finished = done.filter(Boolean).length

  // the road: straight runs joined by half-circle turns at the ends of rows
  let d = ''
  for (let i = 0; i < n; i++) {
    const p = at(i)
    if (i === 0) d += `M ${p.x} ${p.y}`
    else {
      const q = at(i - 1)
      if (q.y === p.y) d += ` L ${p.x} ${p.y}`
      else {
        const side = q.x > W / 2 ? 1 : -1
        d += ` C ${q.x + side * 90} ${q.y}, ${p.x + side * 90} ${p.y}, ${p.x} ${p.y}`
      }
    }
  }
  const walked = current < 0 ? n - 1 : current

  return (
    <figure className="journey">
      <div className="journey-head">
        <span className="label">Your road through {track.name}</span>
        <span className="journey-count">
          {finished} of {n} finished
        </span>
        <span className="journey-bar" aria-hidden="true">
          <span style={{ width: `${(finished / n) * 100}%` }} />
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="journey-svg" role="list" aria-label={`${track.name} lessons as a road`}>
        <path d={d} className="road" />
        <path d={d} className="road-walked" pathLength={1} strokeDasharray={`${walked / Math.max(1, n - 1)} 1`} />
        {track.lessons.map((l, i) => {
          const p = at(i)
          const st = done[i] ? 'done' : i === current ? 'now' : open[i] ? 'open' : 'locked'
          const partStart = l.part && l.part !== track.lessons[i - 1]?.part
          const go = () => open[i] && nav(`/track/${track.id}/${l.id}`)
          return (
            <g
              key={l.id}
              className={'stop ' + st}
              transform={`translate(${p.x} ${p.y})`}
              role="listitem"
              tabIndex={open[i] ? 0 : -1}
              aria-label={`Lesson ${i + 1}: ${l.title}. ${st === 'done' ? 'Finished' : st === 'locked' ? 'Locked' : 'Open'}`}
              onClick={go}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && go()}
            >
              {partStart && (
                <text className="stop-part" y={-38}>
                  {l.part!.replace(/^Part \d+ · /, '')}
                </text>
              )}
              {st === 'now' && <circle r={30} className="pulse" />}
              <circle r={20} className="dot" />
              {st === 'locked' ? (
                <g className="lock">
                  <rect x={-6} y={-2} width={12} height={9} />
                  <path d="M -4 -2 v -3 a 4 4 0 0 1 8 0 v 3" />
                </g>
              ) : (
                <text className="stop-n" y={5}>
                  {st === 'done' ? '✓' : i + 1}
                </text>
              )}
              <text className="stop-t" y={42}>
                {short(l.title)}
              </text>
            </g>
          )
        })}
      </svg>
      {current >= 0 && (
        <figcaption className="journey-next">
          <span className="label">You’re here</span>
          <Link to={`/track/${track.id}/${ids[current]}`}>
            {current + 1}. {track.lessons[current].title} →
          </Link>
        </figcaption>
      )}
    </figure>
  )
}

/** Titles on the road are short: the part before a colon, trimmed. */
function short(t: string) {
  const s = t.split(/[:(,]/)[0].trim()
  if (s.length <= 20) return s
  const cut = s.slice(0, 20)
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/ (and|a|the|of|to)$/, '') + '…'
}
