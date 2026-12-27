import { Html, Line, OrbitControls, Sparkles, Stars } from '@react-three/drei'
import { useFrame, useThree } from '@react-three/fiber'
import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { chapters, subjects, type ChapterMeta, type SubjectId } from '../data/curriculum'
import { useQuality } from '../lib/quality'
import { CameraRig } from './three/CameraRig'

export type MapSelection = { kind: 'subject'; id: SubjectId } | { kind: 'chapter'; id: string } | null

const RING = ['statistics', 'data-science', 'ml', 'dl', 'genai', 'ai'] as const

/** Positions for every subject and chapter in the galaxy. */
export function useLayout() {
  return useMemo(() => {
    const subjectPos = new Map<SubjectId, THREE.Vector3>()
    subjectPos.set('foundations', new THREE.Vector3(0, 0, 0))
    RING.forEach((id, i) => {
      const a = (i / RING.length) * Math.PI * 2 + 0.3
      subjectPos.set(id, new THREE.Vector3(Math.cos(a) * 9.5, Math.sin(i * 1.7) * 1.4, Math.sin(a) * 9.5))
    })
    const chapterPos = new Map<string, THREE.Vector3>()
    for (const s of subjects) {
      const list = chapters.filter((c) => c.subject === s.id)
      const center = subjectPos.get(s.id)!
      list.forEach((ch, k) => {
        const a = k * 2.39996 + (s.id === 'foundations' ? 0.5 : 0)
        const r = (s.id === 'foundations' ? 2.3 : 1.5) + 0.32 * Math.sqrt(k + 1)
        chapterPos.set(ch.id, new THREE.Vector3(center.x + Math.cos(a) * r, center.y + (k % 2 ? 0.5 : -0.5) * (0.4 + k * 0.08), center.z + Math.sin(a) * r))
      })
    }
    return { subjectPos, chapterPos }
  }, [])
}

const subjectColor = (id: SubjectId) => subjects.find((s) => s.id === id)!.color

function SubjectNode({ id, pos, active, onSelect, lite }: { id: SubjectId; pos: THREE.Vector3; active: boolean; onSelect: () => void; lite: boolean }) {
  const s = subjects.find((x) => x.id === id)!
  const ring = useRef<THREE.Mesh>(null)
  const core = id === 'foundations'
  useFrame((_, dt) => {
    if (ring.current) ring.current.rotation.z += dt * 0.3
  })
  return (
    <group position={pos}>
      <mesh
        onClick={(e) => {
          e.stopPropagation()
          onSelect()
        }}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = '')}
      >
        <sphereGeometry args={[core ? 0.85 : 0.55, lite ? 20 : 40, lite ? 20 : 40]} />
        <meshBasicMaterial color={new THREE.Color(s.color).multiplyScalar(active ? 2.2 : 1.5)} toneMapped={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[core ? 1.5 : 1.05, 24, 24]} />
        <meshBasicMaterial color={s.color} transparent opacity={0.07} depthWrite={false} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[core ? 1.25 : 0.85, 0.012, 8, 96]} />
        <meshBasicMaterial color={s.color} transparent opacity={0.6} toneMapped={false} />
      </mesh>
      <Html center distanceFactor={undefined} zIndexRange={[10, 0]} style={{ pointerEvents: 'none' }}>
        <div className="map-label subject" style={{ color: s.color, transform: `translate(-50%, ${core ? -210 : -170}%)` }}>
          {s.name}
        </div>
      </Html>
    </group>
  )
}

function ChapterNode({
  ch,
  pos,
  hovered,
  selected,
  onHover,
  onSelect,
}: {
  ch: ChapterMeta
  pos: THREE.Vector3
  hovered: boolean
  selected: boolean
  onHover: (h: boolean) => void
  onSelect: () => void
}) {
  const color = subjectColor(ch.subject)
  const live = ch.status === 'live'
  const r = live ? 0.24 : ch.status === 'next' ? 0.15 : 0.1
  const halo = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    if (halo.current) {
      const s = 1 + Math.sin(clock.elapsedTime * 2 + pos.x) * 0.12
      halo.current.scale.setScalar(s)
    }
  })
  const intensity = live ? 2.4 : ch.status === 'next' ? 1.1 : 0.55
  return (
    <group position={pos}>
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover(true)
          document.body.style.cursor = 'pointer'
        }}
        onPointerOut={() => {
          onHover(false)
          document.body.style.cursor = ''
        }}
        onClick={(e) => {
          e.stopPropagation()
          onSelect()
        }}
      >
        <sphereGeometry args={[r * (hovered || selected ? 1.35 : 1), 20, 20]} />
        <meshBasicMaterial color={new THREE.Color(color).multiplyScalar(hovered || selected ? intensity * 1.4 : intensity)} toneMapped={false} />
      </mesh>
      {live && (
        <mesh ref={halo}>
          <sphereGeometry args={[r * 2.1, 20, 20]} />
          <meshBasicMaterial color={color} transparent opacity={0.12} depthWrite={false} />
        </mesh>
      )}
      {(live || hovered || selected) && (
        <Html center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <div className="map-label chapter">{ch.title}</div>
        </Html>
      )}
    </group>
  )
}

/** On wide screens, shift the rendered view right so the galaxy sits beside the hero text. */
function ViewShift({ amount }: { amount: number }) {
  const { camera, size } = useThree()
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera
    if (size.width > 900 && amount !== 0) cam.setViewOffset(size.width, size.height, -size.width * amount, 0, size.width, size.height)
    else cam.clearViewOffset()
    cam.updateProjectionMatrix()
  }, [camera, size, amount])
  return null
}

export function KnowledgeMap({ selection, onSelect }: { selection: MapSelection; onSelect: (s: MapSelection) => void }) {
  const { subjectPos, chapterPos } = useLayout()
  const lite = useQuality((s) => s.mode === 'lite')
  const [hover, setHover] = useState<string | null>(null)
  const group = useRef<THREE.Group>(null)

  const edges = useMemo(() => {
    const out: { a: THREE.Vector3; b: THREE.Vector3; ca: string; cb: string; ids: [string, string] }[] = []
    for (const ch of chapters)
      for (const p of ch.prerequisites) {
        const pre = chapters.find((c) => c.id === p)
        if (!pre) continue
        out.push({ a: chapterPos.get(p)!, b: chapterPos.get(ch.id)!, ca: subjectColor(pre.subject), cb: subjectColor(ch.subject), ids: [p, ch.id] })
      }
    return out
  }, [chapterPos])

  const focusId = hover ?? (selection?.kind === 'chapter' ? selection.id : null)

  let shot: { position: [number, number, number]; target: [number, number, number] } = { position: [0, 9, 24], target: [0, 0, 0] }
  if (selection) {
    const p = selection.kind === 'chapter' ? chapterPos.get(selection.id)! : subjectPos.get(selection.id)!
    const dir = p.clone().setY(0)
    if (dir.length() < 0.1) dir.set(0, 0, 1)
    dir.normalize()
    const dist = selection.kind === 'chapter' ? 5 : 8
    shot = {
      position: [p.x + dir.x * dist, p.y + dist * 0.45, p.z + dir.z * dist],
      target: [p.x, p.y, p.z],
    }
  }

  return (
    <>
      <color attach="background" args={['#05060b']} />
      <fog attach="fog" args={['#05060b', 22, 60]} />
      <Stars radius={80} depth={40} count={lite ? 1500 : 5000} factor={3.2} saturation={0.4} fade speed={0.6} />
      {!lite && <Sparkles count={160} scale={[30, 10, 30]} size={2.2} speed={0.25} opacity={0.5} color="#a78bfa" />}
      <OrbitControls
        makeDefault
        enablePan={false}
        minDistance={3}
        maxDistance={40}
        autoRotate={!selection}
        autoRotateSpeed={0.35}
        enableDamping
      />
      <CameraRig position={shot.position} target={shot.target} speed={1.6} />
      <ViewShift amount={selection ? 0.12 : 0.2} />
      <group ref={group} onPointerMissed={() => onSelect(null)}>
        {/* spokes from the core */}
        {Array.from(subjectPos.entries())
          .filter(([id]) => id !== 'foundations')
          .map(([id, p]) => (
            <Line key={id} points={[[0, 0, 0], p.toArray()]} color={subjectColor(id)} lineWidth={1} transparent opacity={0.12} />
          ))}
        {edges.map((e, i) => {
          const lit = focusId !== null && e.ids.includes(focusId)
          return (
            <Line
              key={i}
              points={[e.a.toArray(), e.a.clone().lerp(e.b, 0.5).add(new THREE.Vector3(0, 0.8, 0)).toArray(), e.b.toArray()]}
              vertexColors={[new THREE.Color(e.ca), new THREE.Color(e.ca).lerp(new THREE.Color(e.cb), 0.5), new THREE.Color(e.cb)]}
              lineWidth={lit ? 2.2 : 1}
              transparent
              opacity={lit ? 0.9 : focusId ? 0.06 : 0.22}
            />
          )
        })}
        {subjects.map((s) => (
          <SubjectNode
            key={s.id}
            id={s.id}
            pos={subjectPos.get(s.id)!}
            lite={lite}
            active={selection?.kind === 'subject' && selection.id === s.id}
            onSelect={() => onSelect({ kind: 'subject', id: s.id })}
          />
        ))}
        {chapters.map((ch) => (
          <ChapterNode
            key={ch.id}
            ch={ch}
            pos={chapterPos.get(ch.id)!}
            hovered={hover === ch.id}
            selected={selection?.kind === 'chapter' && selection.id === ch.id}
            onHover={(h) => setHover((cur) => (h ? ch.id : cur === ch.id ? null : cur))}
            onSelect={() => onSelect({ kind: 'chapter', id: ch.id })}
          />
        ))}
      </group>
    </>
  )
}
