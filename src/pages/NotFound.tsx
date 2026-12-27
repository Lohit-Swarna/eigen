import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="frame doc">
      <div className="doc-grid">
        <span className="label">404</span>
        <div className="body">
          <h1>No page here.</h1>
          <Link className="btn solid" to="/">
            Back to the contents
          </Link>
        </div>
      </div>
    </div>
  )
}
