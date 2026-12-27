import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { accountsEnabled } from '../lib/account/client'
import { googleRedirect, renderGoogleButton } from '../lib/account/google'
import { returnAddress } from '../lib/account/client'
import { useAccount, type Provider } from '../lib/account/store'
import { useProgress } from '../lib/progress'
import { Footer } from './Home'

function GoogleGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.9 6.1C12.5 13.6 17.8 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.1 24.6c0-1.6-.1-3.1-.4-4.6H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.8c4.3-4 6.9-9.9 6.9-17.1z" />
      <path fill="#FBBC05" d="M10.6 28.6c-.5-1.4-.8-3-.8-4.6s.3-3.2.8-4.6l-7.9-6.1C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.8c-2.1 1.4-4.8 2.3-8.5 2.3-6.2 0-11.5-4.1-13.4-9.9l-7.9 6.1C6.6 42.6 14.6 48 24 48z" />
    </svg>
  )
}

function GitHubGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  )
}

export function SignInButtons() {
  const signIn = useAccount((s) => s.signIn)
  const withToken = useAccount((s) => s.signInWithGoogleToken)
  const go = (p: Provider) => () => void signIn(p)
  const slot = useRef<HTMLDivElement>(null)
  // Google's own button names this site on Google's screen; if it can't load,
  // fall back to the redirect through Supabase.
  const [googleButton, setGoogleButton] = useState<'loading' | 'ready' | 'failed'>('loading')
  useEffect(() => {
    if (!slot.current) return
    let live = true
    void renderGoogleButton(slot.current, 240, (token, nonce) => void withToken(token, nonce)).then((ok) => live && setGoogleButton(ok ? 'ready' : 'failed'))
    return () => {
      live = false
    }
  }, [withToken])
  return (
    <div className="signin-buttons">
      <div ref={slot} className="google-slot" hidden={googleButton === 'failed'} />
      {googleButton === 'failed' && (
        <button className="btn signin" onClick={() => void googleRedirect(window.location.hash || '#/account', returnAddress())}>
          <GoogleGlyph /> Continue with Google
        </button>
      )}
      <button className="btn signin" onClick={go('github')}>
        <GitHubGlyph /> Continue with GitHub
      </button>
    </div>
  )
}

const syncText: Record<string, string> = {
  off: 'Not saving to your account',
  syncing: 'Saving…',
  saved: 'Saved to your account',
  error: 'Couldn’t save just now; your progress is still kept in this browser',
}

export default function AccountPage() {
  useEffect(() => {
    document.title = 'Account · Eigen'
  }, [])
  const { ready, user, profile, sync, error, signOut } = useAccount()
  const p = useProgress()
  const lessons = Object.values(p.lessons).filter((l) => l.completed).length
  const solved = Object.values(p.practice).filter(Boolean).length

  return (
    <>
      <div className="frame doc">
        <div className="doc-grid">
          <span className="label">Account</span>
          <div className="body account">
            {!accountsEnabled ? (
              <>
                <h1>Your progress lives in this browser.</h1>
                <p>Signing in isn’t switched on for this copy of the site yet. Everything you read and solve is kept on this device.</p>
              </>
            ) : !ready ? (
              <p className="muted">Checking whether you’re signed in…</p>
            ) : !user ? (
              <>
                <h1>Keep your progress everywhere.</h1>
                <p>Sign in to save your lessons, practice and marks to an account, so they follow you from your laptop to your phone. What you’ve already done in this browser comes with you.</p>
                <SignInButtons />
                <p className="fine">
                  Eigen never sees or stores a password: Google or GitHub confirm who you are. Your account holds your name, email, picture and your reading record, and only you can read it.
                </p>
                {error && <p className="fine err">{error}</p>}
              </>
            ) : (
              <>
                <div className="who">
                  {profile?.avatar ? <img src={profile.avatar} alt="" width={56} height={56} referrerPolicy="no-referrer" /> : <span className="initial">{profile?.name.slice(0, 1)}</span>}
                  <div>
                    <h1>{profile?.name}</h1>
                    <p className="muted">
                      {profile?.email}
                      {profile?.provider && <> · signed in with {profile.provider === 'github' ? 'GitHub' : 'Google'}</>}
                    </p>
                  </div>
                </div>
                <dl className="facts">
                  <dt>Lessons finished</dt>
                  <dd>{lessons}</dd>
                  <dt>Problems solved</dt>
                  <dd>{solved}</dd>
                  <dt>Days read</dt>
                  <dd>{p.days.length}</dd>
                  <dt>Sync</dt>
                  <dd className={sync === 'error' ? 'err' : undefined}>{syncText[sync]}</dd>
                </dl>
                <p>
                  <Link to="/progress">See your full record</Link>
                </p>
                <button className="btn small" onClick={() => void signOut()}>
                  Sign out
                </button>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
