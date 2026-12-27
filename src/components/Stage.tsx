import { Canvas } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor } from '@react-three/drei'
import { Suspense, useState, type ReactNode } from 'react'
import { useQuality } from '../lib/quality'
import { paper2 } from '../lib/palette'

/**
 * The shared 3D figure: paper background, no post-processing, adaptive
 * resolution, and a text fallback when WebGL isn't available.
 */
export function Stage(props: { children: ReactNode; camera?: { position: [number, number, number]; fov?: number }; label: string; fallback?: ReactNode }) {
  const { mode, webgl } = useQuality()
  const [degraded, setDegraded] = useState(false)
  if (!webgl)
    return (
      <div className="stage-canvas">
        <div className="fallback" role="img" aria-label={props.label}>
          {props.fallback ?? <p>This figure needs 3D graphics, which your browser has turned off. The text beside it explains the same idea.</p>}
        </div>
      </div>
    )
  const lite = mode === 'lite' || degraded
  return (
    <div className="stage-canvas">
      <Canvas
        aria-label={props.label}
        role="img"
        dpr={lite ? [1, 1.25] : [1, 2]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ position: props.camera?.position ?? [6, 5, 8], fov: props.camera?.fov ?? 40, near: 0.1, far: 500 }}
      >
        <color attach="background" args={[paper2]} />
        <PerformanceMonitor onDecline={() => setDegraded(true)} flipflops={2} />
        <AdaptiveDpr pixelated={false} />
        <Suspense fallback={null}>{props.children}</Suspense>
      </Canvas>
    </div>
  )
}
