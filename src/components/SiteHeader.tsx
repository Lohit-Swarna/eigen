import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Mark } from './Mark'
import { ThemeToggle } from './ThemeToggle'
import { accountsEnabled } from '../lib/account/client'
import { useAccount } from '../lib/account/store'

function AccountLink() {
  const profile = useAccount((s) => s.profile)
  if (!accountsEnabled) return null
  return (
    <NavLink to="/account" className={({ isActive }) => 'account-link' + (isActive ? ' active' : '')} aria-label={profile ? `Account: ${profile.name}` : 'Sign in'}>
      {profile ? profile.avatar ? <img src={profile.avatar} alt="" width={22} height={22} referrerPolicy="no-referrer" /> : <span className="initial">{profile.name.slice(0, 1)}</span> : 'Sign in'}
    </NavLink>
  )
}

function useReadProgress(active: boolean) {
  const [p, setP] = useState(0)
  useEffect(() => {
    if (!active) return
    const on = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      setP(max > 0 ? h.scrollTop / max : 0)
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [active])
  return active ? p : 0
}

export function SiteHeader() {
  const { pathname } = useLocation()
  const inChapter = pathname.startsWith('/chapter/') || pathname.split('/').length === 4
  const progress = useReadProgress(inChapter)
  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Eigen, home">
        <Mark />
        <span className="word">Eigen</span>
        <span className="sub">a visual school for data, AI and quantum</span>
      </Link>
      <nav className="nav" aria-label="Main">
        <NavLink to="/" end>
          Contents
        </NavLink>
        <NavLink to="/tracks" className={({ isActive }) => (isActive || pathname.startsWith('/track/') ? 'active' : undefined)}>
          Tracks
        </NavLink>
        <NavLink to="/progress">Progress</NavLink>
        <NavLink to="/about" className="hide-sm">
          About
        </NavLink>
        <AccountLink />
        <ThemeToggle />
      </nav>
      {inChapter && <span className="read-progress" style={{ width: `${progress * 100}%` }} aria-hidden="true" />}
    </header>
  )
}
