import { useSyncExternalStore } from 'react'

/**
 * Light or dark. Follows the device until the reader picks one; the pick is
 * remembered in this browser. index.html applies it before the first paint.
 */
export type Theme = 'light' | 'dark'
const KEY = 'eigen-theme'
const media = () => window.matchMedia('(prefers-color-scheme: dark)')

export function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme
  if (set === 'light' || set === 'dark') return set
  return media().matches ? 'dark' : 'light'
}

const listeners = new Set<() => void>()
const notify = () => listeners.forEach((l) => l())

export function setTheme(t: Theme) {
  document.documentElement.dataset.theme = t
  try {
    localStorage.setItem(KEY, t)
  } catch {
    /* private mode */
  }
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#141310' : '#f2efe7')
  notify()
}

export function useTheme(): Theme {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      const m = media()
      m.addEventListener('change', cb)
      return () => {
        listeners.delete(cb)
        m.removeEventListener('change', cb)
      }
    },
    currentTheme,
    () => 'light',
  )
}
