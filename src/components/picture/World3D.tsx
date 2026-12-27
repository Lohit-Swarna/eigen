import { ContactShadows, Edges, Html, Line, OrbitControls, RoundedBox } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useMemo, useRef, type ReactNode } from 'react'
import type { Group } from 'three'
import type { Frame, Obj } from './frames'
import { C } from './kit'

/** The 640 × 400 stage becomes a table top, 16 × 10 units, seen from above and in front. */
const S = 40
const X = (x: number) => (x - 320) / S
const Z = (y: number) => (y - 200) / S

interface Placed {
  id: string
  o: Obj
  shown: boolean
}

/** Glides a group to its target and fades it, every frame. */
function Glide({ to, shown, children, lift = 0 }: { to: [number, number, number]; shown: boolean; children: ReactNode; lift?: number }) {
  const g = useRef<Group>(null)
  const born = useRef(false)
  useFrame((_, dt) => {
    const n = g.current
    if (!n) return
    if (!born.current) {
      n.position.set(to[0], to[1] + (shown ? 0 : 2), to[2])
      born.current = true
    }
    const k = 1 - Math.pow(0.0015, dt)
    n.position.x += (to[0] - n.position.x) * k
    n.position.y += (to[1] + (shown ? 0 : lift || 1.5) - n.position.y) * k
    n.position.z += (to[2] - n.position.z) * k
    const s = n.scale.x + ((shown ? 1 : 0.001) - n.scale.x) * k
    n.scale.setScalar(s)
    n.visible = s > 0.01
  })
  return <group ref={g}>{children}</group>
}

function label(text: ReactNode, cls: string, shown = true) {
  return (
    <Html center className={'w3-label ' + cls + (shown ? '' : ' gone')} distanceFactor={12} zIndexRange={[20, 0]}>
      {text}
    </Html>
  )
}

function Thing({ o, shown }: { o: Obj; shown: boolean }) {
  switch (o.k) {
    case 'crate': {
      const w = (o.w ?? 120) / S
      const d = (o.h ?? 84) / S
      const h = Math.min(1.1, 0.35 + d * 0.35)
      return (
        <group position={[w / 2, h / 2, d / 2]}>
          <RoundedBox args={[w, h, d]} radius={0.05} castShadow>
            <meshStandardMaterial color={o.fill ?? C.paper} roughness={0.85} />
            <Edges color={C.ink} threshold={20} />
          </RoundedBox>
          <group position={[0, h / 2 + 0.02, 0]}>{label(o.value, 'w3-value' + (dark(o.fill) ? ' on-dark' : ''), shown)}</group>
          {o.kind && <group position={[0, -h / 2, d / 2 + 0.25]}>{label(o.kind, 'w3-kind', shown)}</group>}
        </group>
      )
    }
    case 'token': {
      const r = (o.r ?? 18) / S
      return (
        <group>
          <mesh position={[0, 0.12, 0]} castShadow>
            <cylinderGeometry args={[r, r, 0.24, 40]} />
            <meshStandardMaterial color={o.fill ?? C.paper} roughness={0.6} />
            <Edges color={C.ink} threshold={30} />
          </mesh>
          {o.label != null && <group position={[0, 0.3, 0]}>{label(o.label, 'w3-token', shown)}</group>}
        </group>
      )
    }
    case 'tag':
      return (
        <group>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.025, 0.025, 1.2, 8]} />
            <meshStandardMaterial color={C.ink} />
          </mesh>
          <group position={[0, 1.3, 0]}>{label(o.text, 'w3-tag', shown)}</group>
        </group>
      )
    case 'text':
      return <group position={[0, 0.05, 0]}>{label(o.text, 'w3-text' + (o.mono ? ' mono' : ''), shown)}</group>
    case 'bubble':
      return <group position={[0, 1.6, 0]}>{label(o.text, 'w3-bubble', shown)}</group>
    case 'rect': {
      const w = o.w / S
      const d = o.h / S
      return o.fill && o.fill !== 'none' ? (
        <mesh position={[w / 2, 0.03, d / 2]} receiveShadow>
          <boxGeometry args={[w, 0.06, d]} />
          <meshStandardMaterial color={o.fill} roughness={1} />
          <Edges color={C.ink} />
        </mesh>
      ) : (
        <Line points={[[0, 0.02, 0], [w, 0.02, 0], [w, 0.02, d], [0, 0.02, d], [0, 0.02, 0]]} color={C.ink} lineWidth={1.2} dashed={!!o.dash} dashSize={0.15} gapSize={0.1} />
      )
    }
    case 'cell': {
      const w = o.w / S
      const d = o.h / S
      const h = o.head ? 0.22 : 0.12
      return (
        <group position={[w / 2, h / 2, d / 2]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[w * 0.96, h, d * 0.9]} />
            <meshStandardMaterial color={o.fill ?? C.paper} roughness={0.9} />
            <Edges color={o.head ? C.ink : C.ink3} />
          </mesh>
          <group position={[0, h / 2 + 0.01, 0]}>{label(o.value, 'w3-cell', shown)}</group>
        </group>
      )
    }
    default:
      return null
  }
}

/** Dark fills get light text. */
const dark = (c?: string) => !!c && /^#[0-9a-f]{6}$/i.test(c) && parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) + parseInt(c.slice(5, 7), 16) < 300

function place(o: Obj): [number, number, number] {
  if (o.k === 'arrow') return [0, 0, 0]
  if (o.k === 'art') return [X(o.x ?? 0), 0, Z(o.y ?? 0)]
  return [X(o.x), 0, Z(o.y)]
}

function Arrow3({ o, shown }: { o: Extract<Obj, { k: 'arrow' }>; shown: boolean }) {
  if (!shown) return null
  const a: [number, number, number] = [X(o.x1), 0.4, Z(o.y1)]
  const b: [number, number, number] = [X(o.x2), 0.4, Z(o.y2)]
  const mid: [number, number, number] = [(a[0] + b[0]) / 2, 1.0, (a[2] + b[2]) / 2]
  return <Line points={[a, mid, b]} color={o.c ?? C.ink} lineWidth={2} dashed={!!o.dash} dashSize={0.2} gapSize={0.12} />
}

/** The same scene as the picture, as objects on a table you can turn. */
export default function World3D({ frames, beat, label: aria }: { frames: Frame[]; beat: number; label: string }) {
  const placed: Placed[] = useMemo(() => {
    const f = frames[Math.min(beat, frames.length - 1)]
    const ids: string[] = []
    const last: Record<string, Obj> = {}
    for (const fr of frames) for (const id of Object.keys(fr)) if (!ids.includes(id)) ids.push(id)
    for (let k = 0; k <= Math.min(beat, frames.length - 1); k++) for (const [id, o] of Object.entries(frames[k])) last[id] = o
    return ids.map((id) => ({ id, o: f[id] ?? last[id] ?? frames.find((x) => x[id])![id], shown: !!f[id] }))
  }, [frames, beat])
  return (
    <div className="w3" role="img" aria-label={aria + ', in 3D'}>
      <Canvas flat shadows dpr={[1, 2]} camera={{ position: [0, 9, 10.5], fov: 42 }}>
        <color attach="background" args={['#f3f0e8']} />
        <ambientLight intensity={1.6} />
        <directionalLight position={[5, 10, 6]} intensity={1.1} castShadow shadow-mapSize={[1024, 1024]} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <planeGeometry args={[80, 60]} />
          <meshBasicMaterial color="#f3f0e8" />
        </mesh>
        <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={24} blur={2.2} far={4} />
        {placed.map(({ id, o, shown }) =>
          o.k === 'arrow' ? (
            <Arrow3 key={id} o={o} shown={shown} />
          ) : (
            <Glide key={id} to={place(o)} shown={shown}>
              <Thing o={o} shown={shown} />
            </Glide>
          ),
        )}
        <OrbitControls enablePan={false} minPolarAngle={0.2} maxPolarAngle={1.3} minDistance={7} maxDistance={22} target={[0, 0, 0.5]} />
      </Canvas>
      <p className="w3-hint">Drag to turn the table.</p>
    </div>
  )
}
