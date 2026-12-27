import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { PlateSurface } from '../components/PlateSurface'
import { Stage } from '../components/Stage'
import { book, parts, topics } from '../data/curriculum'
import { tracks } from '../data/tracks'
import { useProgress } from '../lib/progress'

export function Home() {
  useEffect(() => {
    document.title = 'Eigen · A visual school for data science, AI and quantum computing'
  }, [])
  const first = topics.find((x) => x.lesson && x.status === 'live')
  const live = topics.filter((x) => x.status === 'live').length
  const record = useProgress((s) => s.lessons)
  const stateOf = (id?: string) => {
    const r = id ? record[id] : undefined
    if (!r) return null
    return r.completed ? 'read' : r.seen.length ? 'started' : null
  }
  return (
    <>
      <div className="frame">
        <section className="masthead" aria-labelledby="mast-h">
          <div>
            <div className="edition">
              <span className="label">A visual school for</span>
              <span style={{ fontSize: 17 }}>data science, AI, machine learning, deep learning and quantum computing</span>
            </div>
            <h1 id="mast-h">
              Hard ideas, <em>drawn</em> so you can see them work.
            </h1>
            <p className="lede">Eigen turns the field’s best books and its working languages into short, illustrated lessons. You read on the left. On the right, a live figure changes as you go, and in the final scene of every lesson the controls are yours.</p>
            <div className="actions">
              {first?.lesson && (
                <Link className="btn solid" to={`/chapter/${first.lesson.id}`}>
                  Start the first book <span className="arrow">→</span>
                </Link>
              )}
              <Link className="btn" to="/tracks">
                Language tracks
              </Link>
            </div>
          </div>
          <figure className="plate" style={{ margin: 0 }}>
            <div className="plate-canvas">
              <Stage label="Plate I: an error surface drawn as contour lines, with a red path showing a model learning by moving downhill." camera={{ position: [5.2, 4.2, 5.6], fov: 36 }}>
                <PlateSurface />
              </Stage>
            </div>
            <figcaption>
              <b>Plate I.</b> A model learning, drawn as a path down a surface of errors. The same surface appears in Book III, <em>Training models</em>. Drag to turn it.
            </figcaption>
          </figure>
        </section>

        <section className="section" id="contents" aria-labelledby="contents-h">
          <div className="section-head">
            <h2 id="contents-h">The library</h2>
            <div>
              <p>
                The first book on the shelf is <em>{book.title}</em> by {book.author}, in four parts read in order. All {live} of its {topics.length} topics have a lesson. More of the best books on AI, machine learning, deep learning and quantum computing will join it.
              </p>
              {!book.contentsVerified && (
                <p className="note" style={{ marginTop: 16 }}>
                  The topics below follow the publisher’s description of the {book.edition.split(':')[0]} edition. They will be matched to the printed table of contents, chapter by chapter.
                </p>
              )}
            </div>
          </div>
          {parts.map((p) => {
            const list = topics.filter((x) => x.book === p.no)
            return (
              <div className="book" key={p.no}>
                <div>
                  <div className="numeral">{p.numeral}</div>
                  <h3>{p.title}</h3>
                  <div className="blurb">{p.focus}</div>
                </div>
                <ol className="toc">
                  {list.map((x, i) => (
                    <li key={x.id}>
                      <span className="n">{String(i + 1).padStart(2, '0')}</span>
                      <span className="t">{x.lesson && x.status === 'live' ? <Link to={`/chapter/${x.lesson.id}`}>{x.lesson.title}</Link> : x.title}</span>
                      <span className="leader" aria-hidden="true" />
                      {(() => {
                        const st = x.status === 'live' ? stateOf(x.lesson?.id) : null
                        const text = st === 'read' ? 'Read' : st === 'started' ? 'Started' : x.status === 'live' ? 'Open' : x.status === 'next' ? 'Next' : 'In preparation'
                        return <span className={'s' + (x.status === 'live' ? ' open' : '') + (st ? ' ' + st : '')}>{text}</span>
                      })()}
                    </li>
                  ))}
                </ol>
              </div>
            )
          })}
        </section>

        <section className="section" aria-labelledby="tracks-home-h">
          <div className="section-head">
            <h2 id="tracks-home-h">Language tracks</h2>
            <p>
              Separate from the books: courses in programming languages. Each lesson starts from a real situation and ends with problems checked in the page. <Link to="/tracks">All tracks</Link>
            </p>
          </div>
          <div className="track-grid">
            {tracks
              .filter((t) => t.status === 'open')
              .map((t) => (
                <Link key={t.id} to={`/track/${t.id}`} className="track-card">
                  <div className="track-name">{t.name}</div>
                  <p>{t.lessons[0]?.title}</p>
                  <div className="track-meta">
                    <span>{t.lessons.length} lessons</span>
                    <span>{t.run === 'live' ? 'runs in the page' : 'stepped through'}</span>
                  </div>
                </Link>
              ))}
          </div>
        </section>

        <section className="section" aria-labelledby="method-h">
          <div className="section-head">
            <h2 id="method-h">How to read it</h2>
            <p>Every lesson is built the same way, so you always know where you are.</p>
          </div>
          <div className="columns">
            <div>
              <div className="num">01</div>
              <h3>A figure first</h3>
              <p>Each scene opens with a picture of the idea: a surface, a shadow, Python’s memory. The words point at it, so you know where to look.</p>
            </div>
            <div>
              <div className="num">02</div>
              <h3>Real computation</h3>
              <p>What you see is computed, not animated by hand. The network really trains, the line really fits, and the Python really runs in your browser.</p>
            </div>
            <div>
              <div className="num">03</div>
              <h3>Then the notation</h3>
              <p>Code and formulas arrive once the picture is clear, followed by exercises and a link back to the matching topic in its book.</p>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="frame inner">
        <div>
          <strong>Eigen</strong>
          <br />A visual school for data science, AI and quantum computing. Independent; not affiliated with the authors or publishers of the books it accompanies.
        </div>
        <div>
          Set in Newsreader and IBM Plex. Figures drawn live with three.js and SVG. Python runs in the browser with Pyodide.
        </div>
        <div>
          <Link to="/progress">Progress</Link> · <Link to="/about">About Eigen</Link>
        </div>
      </div>
    </footer>
  )
}
