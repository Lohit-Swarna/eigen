import { create } from 'zustand'

export type QualityMode = 'high' | 'lite'

function detectWebGL(): boolean {
  if (typeof document === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

function initialMode(): QualityMode {
  const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('manifold-quality') : null
  if (saved === 'high' || saved === 'lite') return saved
  const nav = navigator as Navigator & { deviceMemory?: number }
  const weak = (nav.hardwareConcurrency ?? 8) <= 4 || (nav.deviceMemory ?? 8) <= 4
  return weak ? 'lite' : 'high'
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

interface QualityState {
  mode: QualityMode
  webgl: boolean
  setMode: (m: QualityMode) => void
}

export const useQuality = create<QualityState>((set) => ({
  mode: initialMode(),
  webgl: detectWebGL(),
  setMode: (mode) => {
    localStorage.setItem('manifold-quality', mode)
    set({ mode })
  },
}))
