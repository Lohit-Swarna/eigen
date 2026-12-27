import { useEffect } from 'react'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { accountsEnabled } from './account/client'
import { useAccount } from './account/store'
import { useProgress } from './progress'

/** How many lessons a visitor can open before signing in. Change it here. */
export const FREE_LESSONS: number = 2

interface FreeState {
  opened: string[]
  open: (id: string) => void
}

/** The lessons this browser has opened while signed out. */
export const useFree = create<FreeState>()(
  persist(
    (set, get) => ({
      opened: [],
      open: (id) => {
        if (!get().opened.includes(id)) set({ opened: [...get().opened, id] })
      },
    }),
    { name: 'eigen-free' },
  ),
)

export type Access = 'checking' | 'open' | 'locked'

/**
 * Whether a lesson may be shown. Signed-in readers see everything; a visitor
 * gets FREE_LESSONS lessons (and can go back to them), then is asked to sign in.
 * Without accounts set up, everything stays open.
 */
export function useLessonAccess(id: string): Access {
  const ready = useAccount((s) => s.ready)
  const user = useAccount((s) => s.user)
  const opened = useFree((s) => s.opened)
  const open = useFree((s) => s.open)
  const free = opened.includes(id) || opened.length < FREE_LESSONS
  const access: Access = !accountsEnabled || user ? 'open' : !ready ? 'checking' : free ? 'open' : 'locked'
  useEffect(() => {
    if (accountsEnabled && ready && !user && free) open(id)
  }, [ready, user, free, id, open])
  return access
}

/** How many of a lesson's practice problems are solved. */
export function useSolved(id: string, count: number, plays = 0) {
  return useProgress((s) => {
    let n = 0
    for (let i = 0; i < count; i++) if (s.practice[`${id}:p${i}`]) n++
    for (let i = 0; i < plays; i++) if (s.practice[`${id}:play${i}`]) n++
    return n
  })
}

/**
 * A lesson is finished only when the reader has reached its end and solved
 * every practice problem. Until then the next lesson stays locked.
 */
export function useFinishWhenSolved(id: string, title: string, practiceCount: number, endSeen: boolean, onFinish?: () => void, plays = 0) {
  const count = practiceCount + plays
  const solved = useSolved(id, practiceCount, plays)
  const complete = useProgress((s) => s.complete)
  const done = useProgress((s) => !!s.lessons[id]?.completed)
  useEffect(() => {
    if (!done && endSeen && solved >= count) {
      complete(id, title)
      onFinish?.()
    }
  }, [done, endSeen, solved, count, id, title, complete, onFinish])
  return { solved, done, total: count }
}

/** Lessons in a track open one at a time: each needs the one before it finished. */
export function lessonUnlocked(lessons: Record<string, { completed?: string }>, track: string, ids: string[], i: number) {
  return i <= 0 || !!lessons[`track/${track}/${ids[i - 1]}`]?.completed
}
