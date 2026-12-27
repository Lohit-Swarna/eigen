import { Line, OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { contourSegments } from '../lib/contours'
import { surfaces, trajectory } from '../lib/math/optimizers'
import { ink, rule, vermilion } from '../lib/palette'
import { prefersReducedMotion } from '../lib/quality'

/**
 * Plate I on the home page: an error surface engraved as contour lines,
 * with a path of gradient descent drawn into it. It is the same surface
 * and the same algorithm as the "Training models" lesson.
 */
export function PlateSurface() {
  const s = surfaces.wells
  const W = 3.2
  const H = 2.2
  const { fmin, fmax } = useMemo(() => {
    let lo = Infinity
    let hi = -Infinity
    for (let i = 0; i <= 60; i++)
      for (let j = 0; j <= 60; j++) {
        const v = s.f(-2.5 + (5 * i) / 60, -2.5 + (5 * j) / 60)
        lo = Math.min(lo, v)
        hi = Math.max(hi, v)
      }
    return { fmin: lo, fmax: hi }
  }, [s])
  const toW = (x: number, y: number, v: number): [number, number, number] => [(x / 2.5) * W, ((v - fmin) / (fmax - fmin)) * H, (-y / 2.5) * W]

  const { contours, grid } = useMemo(() => {
    const levels = 18
    const segs: number[] = []
    for (let k = 1; k < levels; k++) {
      const level = fmin + ((fmax - fmin) * k) / levels
      const raw = contourSegments(s.f, -2.5, 2.5, -2.5, 2.5, 90, level)
      for (let i = 0; i < raw.length; i += 2) segs.push(...toW(raw[i], raw[i + 1], level))
    }
    const g: number[] = []
    const n = 24
    for (let i = 0; i <= n; i++) {
      const a = -2.5 + (5 * i) / n
      for (let j = 0; j < 60; j++) {
        const b0 = -2.5 + (5 * j) / 60
        const b1 = -2.5 + (5 * (j + 1)) / 60
        g.push(...toW(a, b0, s.f(a, b0)), ...toW(a, b1, s.f(a, b1)))
        g.push(...toW(b0, a, s.f(b0, a)), ...toW(b1, a, s.f(b1, a)))
      }
    }
    const cg = new THREE.BufferGeometry()
    cg.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3))
    const gg = new THREE.BufferGeometry()
    gg.setAttribute('position', new THREE.Float32BufferAttribute(g, 3))
    return { contours: cg, grid: gg }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s, fmin, fmax])

  const path = useMemo(() => trajectory(s, [-2.1, 1.6], { kind: 'momentum', lr: 0.02, beta: 0.9 }, 420).map((p) => toW(p[0], p[1], s.f(p[0], p[1]) + 0.02)), [s]) // eslint-disable-line react-hooks/exhaustive-deps
  const [shown, setShown] = useState(prefersReducedMotion() ? path.length : 2)
  const t = useRef(0)
  const ball = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    if (prefersReducedMotion()) return
    t.current += dt * 60
    const total = path.length + 160
    if (t.current > total) t.current = 0
    const n = Math.max(2, Math.min(path.length, Math.floor(t.current)))
    if (n !== shown) setShown(n)
    const p = path[n - 1]
    ball.current?.position.set(p[0], p[1] + 0.05, p[2])
  })

  return (
    <>
      <OrbitControls makeDefault enablePan={false} enableZoom={false} autoRotate={!prefersReducedMotion()} autoRotateSpeed={0.45} enableDamping />
      <group position={[0, -0.9, 0]}>
        <lineSegments geometry={grid}>
          <lineBasicMaterial color={rule} transparent opacity={0.9} />
        </lineSegments>
        <lineSegments geometry={contours}>
          <lineBasicMaterial color={ink} transparent opacity={0.85} />
        </lineSegments>
        <Line points={path.slice(0, shown)} color={vermilion} lineWidth={2.2} />
        <mesh ref={ball} position={path[0]}>
          <sphereGeometry args={[0.06, 20, 20]} />
          <meshBasicMaterial color={vermilion} />
        </mesh>
      </group>
    </>
  )
}
