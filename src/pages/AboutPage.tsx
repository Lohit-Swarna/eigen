import { useEffect } from 'react'
import { book, parts } from '../data/curriculum'
import { Footer } from './Home'

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About Eigen · Eigen'
  }, [])
  return (
    <>
      <div className="frame doc">
        <div className="doc-grid">
          <span className="label">About</span>
          <div className="body">
            <h1>A school you can see.</h1>
            <p>
              Eigen is a visual school for data science, AI, machine learning, deep learning and quantum computing. It takes the best books in the field and the languages people work in, and gives each topic a lesson built around a live figure. It doesn’t replace the books or reproduce them: the writing, the figures and the code are original, made to be read alongside them.
            </p>

            <h2>Why Eigen</h2>
            <p>
              Apply a matrix to a circle and it stretches into an ellipse. Almost every direction gets turned, except a few: the <em>eigenvectors</em>, which only grow or shrink. Find them and the whole transformation makes sense. The same idea runs through principal components in statistics, the training of neural networks and the states of a quantum computer. That’s the aim of every lesson here: find the direction that makes the idea simple, then draw it.
            </p>

            <h2>The first book: <em>{book.title}</em></h2>
            <p>By {book.author}, in four parts, followed in order.</p>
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
              Eigen is set like a textbook rather than an app: paper and ink, one red for whatever deserves your attention, hairline rules instead of boxes, and figures that are drawn rather than decorated. Reading text is set in Newsreader, interface in IBM Plex Sans, and numbers and code in IBM Plex Mono.
            </p>

            <h2>Status of the contents</h2>
            <p>
              The structure follows the publisher’s description of the {book.edition.split(':')[0]} edition (ISBN {book.isbn}). {book.contentsVerified ? 'It has been checked against the printed table of contents.' : 'It has not yet been checked line by line against the printed table of contents, so topics are listed without chapter numbers until it is.'}
            </p>
            <p style={{ fontSize: 15, color: 'var(--ink-3)' }}>Eigen is an independent project, not affiliated with the authors or publishers of the books it accompanies.</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
