import { Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { chapterComponents } from '../chapters/registry'
import { topicByLesson } from '../data/curriculum'
import { Footer } from './Home'

export default function ChapterPage() {
  const { id = '' } = useParams()
  const Comp = chapterComponents[id]
  const topic = topicByLesson(id)
  if (!Comp || !topic || topic.status !== 'live')
    return (
      <div className="frame doc">
        <div className="doc-grid">
          <span className="label">Not here yet</span>
          <div className="body">
            <h1>This lesson isn’t written yet.</h1>
            <p>New lessons are added in the book’s order, one a day.</p>
            <Link className="btn solid" to="/">
              Back to the contents
            </Link>
          </div>
        </div>
      </div>
    )
  return (
    <>
      <Suspense fallback={<div className="loading">Loading lesson</div>}>
        <Comp key={id} />
      </Suspense>
      <Footer />
    </>
  )
}
