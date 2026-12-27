import { Suspense } from 'react'
import { Link, useParams } from 'react-router-dom'
import { chapterComponents } from '../chapters/registry'
import { chapterById } from '../data/curriculum'
import { Footer } from './Home'

export default function ChapterPage() {
  const { id = '' } = useParams()
  const Comp = chapterComponents[id]
  const meta = chapterById(id)
  if (!Comp || !meta || meta.status !== 'live')
    return (
      <div className="doc">
        <h1>{meta ? meta.title : 'Chapter not found'}</h1>
        <p>{meta ? "This chapter is on the roadmap but hasn't been built yet." : "There's no chapter at this address."}</p>
        <Link className="btn primary" to="/">
          Back to the map
        </Link>
      </div>
    )
  return (
    <>
      <Suspense fallback={<div className="loading" style={{ height: '100vh' }}>Loading chapter</div>}>
        <Comp key={id} />
      </Suspense>
      <Footer />
    </>
  )
}
