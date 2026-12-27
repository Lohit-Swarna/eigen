import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="doc">
      <h1>Off the map.</h1>
      <p>That page doesn't exist (yet). New chapters land regularly.</p>
      <Link className="btn primary" to="/">
        Back to the map
      </Link>
    </div>
  )
}
