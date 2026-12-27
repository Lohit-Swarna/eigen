import { NavLink, Link } from 'react-router-dom'
import { useQuality } from '../lib/quality'

export function Logo() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5ce1ff" />
          <stop offset=".55" stopColor="#a78bfa" />
          <stop offset="1" stopColor="#ff6b9a" />
        </linearGradient>
      </defs>
      <path d="M8 46 C 20 10, 28 12, 32 32 S 44 54, 56 18" fill="none" stroke="url(#lg)" strokeWidth="6" strokeLinecap="round" />
      <circle cx="32" cy="32" r="4.5" fill="#fff" />
    </svg>
  )
}

export function SiteHeader() {
  const { mode, setMode, webgl } = useQuality()
  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Manifold home">
        <Logo />
        Manifold
      </Link>
      <nav className="nav" aria-label="Main">
        <NavLink to="/" end>
          Map
        </NavLink>
        <NavLink to="/roadmap" className="hide-sm">
          Roadmap
        </NavLink>
        <NavLink to="/progress">Progress</NavLink>
        {webgl && (
          <button
            className="navbtn quality-toggle"
            onClick={() => setMode(mode === 'high' ? 'lite' : 'high')}
            title="Switch between cinematic and lightweight graphics"
            aria-label={`Graphics: ${mode === 'high' ? 'cinematic' : 'lite'}. Click to switch.`}
          >
            <span className="dot" style={{ background: mode === 'high' ? 'var(--violet)' : 'var(--text-3)' }} />
            {mode === 'high' ? 'Cinematic' : 'Lite'}
          </button>
        )}
      </nav>
    </header>
  )
}
