import { Line } from '@react-three/drei'
import { useMemo } from 'react'
import * as THREE from 'three'

/** An arrow from `from` to `to` with a cone head. */
export function Arrow({
  from = [0, 0, 0],
  to,
  color = '#17160f',
  width = 3,
  head = 0.18,
  opacity = 1,
  dashed = false,
}: {
  from?: [number, number, number]
  to: [number, number, number]
  color?: string
  width?: number
  head?: number
  opacity?: number
  dashed?: boolean
}) {
  const { shaftEnd, quat, len } = useMemo(() => {
    const a = new THREE.Vector3(...from)
    const b = new THREE.Vector3(...to)
    const dir = b.clone().sub(a)
    const len = dir.length()
    const n = len > 1e-9 ? dir.clone().normalize() : new THREE.Vector3(0, 1, 0)
    const h = Math.min(head, len * 0.4)
    const shaftEnd = b.clone().sub(n.clone().multiplyScalar(h))
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n)
    return { shaftEnd, quat, len }
  }, [from, to, head])
  if (len < 1e-6) return null
  const h = Math.min(head, len * 0.4)
  return (
    <group>
      <Line points={[from, shaftEnd.toArray()]} color={color} lineWidth={width} transparent opacity={opacity} dashed={dashed} dashSize={0.12} gapSize={0.08} />
      <mesh position={[to[0] - (to[0] - shaftEnd.x) / 2, to[1] - (to[1] - shaftEnd.y) / 2, to[2] - (to[2] - shaftEnd.z) / 2]} quaternion={quat}>
        <coneGeometry args={[h * 0.45, h, 18]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} toneMapped={false} />
      </mesh>
    </group>
  )
}

/** Soft floor grid that fades out with distance. */
export function FloorGrid({ size = 20, y = 0, color = '#d4cfc1' }: { size?: number; y?: number; color?: string }) {
  return <gridHelper args={[size, size, color, color]} position={[0, y, 0]} material-transparent material-opacity={0.35} />
}

export function Axes({ length = 3, labels = true }: { length?: number; labels?: boolean }) {
  void labels
  return (
    <group>
      <Arrow to={[length, 0, 0]} color="#4a4740" width={1.5} head={0.14} opacity={0.75} />
      <Arrow to={[0, length, 0]} color="#4a4740" width={1.5} head={0.14} opacity={0.75} />
      <Arrow to={[0, 0, length]} color="#4a4740" width={1.5} head={0.14} opacity={0.75} />
    </group>
  )
}
