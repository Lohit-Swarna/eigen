import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../../lib/quality'

type OrbitLike = { target: THREE.Vector3; update: () => void }

/**
 * Glides the camera (and the orbit target) to a new shot whenever `shot`
 * changes, then hands control back to the user.
 */
export function CameraRig({ position, target = [0, 0, 0], speed = 2.2 }: { position: [number, number, number]; target?: [number, number, number]; speed?: number }) {
  const camera = useThree((s) => s.camera)
  const controls = useThree((s) => s.controls) as unknown as OrbitLike | null
  const flying = useRef(true)
  const goalPos = useRef(new THREE.Vector3(...position))
  const goalTarget = useRef(new THREE.Vector3(...target))
  const key = position.join(',') + '|' + target.join(',')

  useEffect(() => {
    goalPos.current.set(...position)
    goalTarget.current.set(...target)
    flying.current = true
    if (prefersReducedMotion()) {
      camera.position.copy(goalPos.current)
      controls?.target.copy(goalTarget.current)
      controls?.update()
      flying.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  useFrame((_, dt) => {
    if (!flying.current) return
    const k = 1 - Math.exp(-speed * Math.min(dt, 0.05))
    camera.position.lerp(goalPos.current, k)
    if (controls) {
      controls.target.lerp(goalTarget.current, k)
      controls.update()
    } else camera.lookAt(goalTarget.current)
    const targetDone = !controls || controls.target.distanceTo(goalTarget.current) < 0.01
    if (camera.position.distanceTo(goalPos.current) < 0.01 && targetDone) flying.current = false
  })
  return null
}
