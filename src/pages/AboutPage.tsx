import { useEffect } from 'react'
import { book, parts } from '../data/curriculum'
import { Footer } from './Home'

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About this edition · Manifold'
  }, [])
  return (
    <>
      <div className="frame doc">
        <div className="doc-grid">
          <span className="label">About this edition</span>
          <div className="body">
            <h1>One book, drawn out.</h1>
            <p>
              Manifold is a visual companion to <em>{book.title}</em> by {book.author}. It follows the book’s four parts in order and gives each topic a lesson built around a live figure. It doesn’t replace the book or reproduce it: the writing, the figures and the code are original, made to be read alongside it.
            </p>

            <h2>The four books</h2>
            <table>
              <tbody>
                {parts.map((p) => (
                  <tr key={p.no}>
                    <td className="mono" style={{ width: 40 }}>
                      {p.numeral}
                    </td>
                    <td>
                      <strong style={{ fontWeight: 500 }}>{p.title}</strong>
                      <br />
                      <span style={{ color: 'var(--ink-3)' }}>{p.focus}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h2>What a lesson is</h2>
            <p>Each lesson is a run of short scenes. The text explains one idea per scene, and the figure beside it is redrawn for that scene: a camera move, a new layer, different numbers. The last scene hands you the controls. Where Python helps, the code runs in your browser so you can change it and run it again.</p>

            <h2>The design</h2>
            <p>
              Manifold is set like a textbook rather than an app: paper and ink, one red for whatever deserves your attention, hairline rules instead of boxes, and figures that are drawn rather than decorated. Reading text is set in Newsreader, interface in IBM Plex Sans, and numbers and code in IBM Plex Mono.
            </p>

            <h2>Status of the contents</h2>
            <p>
              The structure follows the publisher’s description of the {book.edition.split(':')[0]} edition (ISBN {book.isbn}). {book.contentsVerified ? 'It has been checked against the printed table of contents.' : 'It has not yet been checked line by line against the printed table of contents, so topics are listed without chapter numbers until it is.'}
            </p>
            <p style={{ fontSize: 15, color: 'var(--ink-3)' }}>Manifold is an independent project, not affiliated with the author or publisher.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
