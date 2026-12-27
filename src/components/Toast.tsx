import { useEffect } from 'react'
import { useProgress } from '../lib/progress'

/** A quiet note at the foot of the page when a lesson is finished or a mark is earned. */
export function Toast() {
  const toast = useProgress((s) => s.toast)
  const dismiss = useProgress((s) => s.dismiss)
  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(dismiss, 4800)
    return () => window.clearTimeout(id)
  }, [toast, dismiss])
  if (!toast) return null
  return (
    <div className="toast" role="status" key={toast.at}>
      <span className="label signal">{toast.title}</span>
      <span>{toast.detail}</span>
      <button onClick={dismiss} aria-label="Dismiss">
        ×
      </button>
    </div>
  )
}
