import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { Suspense, useState, type ReactNode } from 'react'
import { useQuality } from '../lib/quality'

/**
 * Shared 3D stage: picks pixel ratio and post-processing from the quality
 * mode, steps down automatically on slow frames, and shows a text fallback
 * when WebGL is unavailable.
 */
export function Stage(props: {
  children: ReactNode
  camera?: { position: [number, number, number]; fov?: number }
  label: string
  bloom?: number
  fallback?: ReactNode
}) {
  const { mode, webgl } = useQuality()
  const [degraded, setDegraded] = useState(false)
  if (!webgl)
    return (
      <div className="fallback" role="img" aria-label={props.label}>
        {props.fallback ?? <p>Your browser can't draw 3D graphics, so this scene is described in the text instead.</p>}
      </div>
    )
  const lite = mode === 'lite' || degraded
  return (
    <Canvas
      aria-label={props.label}
      role="img"
      dpr={lite ? [1, 1.25] : [1, 2]}
      gl={{ antialias: !lite, powerPreference: 'high-performance' }}
      camera={{ position: props.camera?.position ?? [6, 5, 8], fov: props.camera?.fov ?? 45, near: 0.1, far: 500 }}
    >
      <PerformanceMonitor onDecline={() => setDegraded(true)} flipflops={2} />
      <AdaptiveDpr pixelated={false} />
      <Suspense fallback={null}>{props.children}</Suspense>
      {!lite && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={props.bloom ?? 0.7} luminanceThreshold={0.55} luminanceSmoothing={0.25} mipmapBlur />
          <Vignette eskil={false} offset={0.25} darkness={0.65} />
        </EffectComposer>
      )}
    </Canvas>
  )
}
