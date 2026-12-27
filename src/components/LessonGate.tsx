import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { FREE_LESSONS, useLessonAccess } from '../lib/access'
import { SignInButtons } from '../pages/AccountPage'

/** Shows the lesson, or a sign-in panel once the free lessons are used. */
export function LessonGate({ id, title, children }: { id: string; title?: string; children: ReactNode }) {
  const access = useLessonAccess(id)
  if (access === 'checking') return <div className="loading">Loading lesson</div>
  if (access === 'open') return <>{children}</>
  const n = FREE_LESSONS === 1 ? 'free lesson' : `${FREE_LESSONS} free lessons`
  return (
    <div className="frame doc">
      <div className="doc-grid">
        <span className="label">Sign in to continue</span>
        <div className="body account gate">
          {title && <p className="label gate-next">Next: {title}</p>}
          <h1>You’ve read your {n}.</h1>
          <p>Sign in to keep going. It’s free, it takes one click, and everything you’ve done so far comes with you to your account.</p>
          <SignInButtons />
          <p className="fine">
            Eigen never sees or stores a password: Google or GitHub confirm who you are. You can still go back to the lessons you’ve already opened, or <Link to="/">see the contents</Link>.
          </p>
        </div>
      </div>
    </div>
  )
}
