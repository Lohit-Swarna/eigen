import { useMemo } from 'react'
import * as THREE from 'three'
import type { Surface } from '../../lib/math/optimizers'

export const WORLD = 4 // the domain maps onto [-WORLD, WORLD] in x and z
export const HEIGHT = 3

/** Maps between the surface's parameter domain and world space. */
export function makeMapper(surface: Surface, res = 90) {
  const { x: dx, y: dy } = surface.domain
  // sample to find the range of f for display scaling
  let fmin = Infinity
  let fmax = -Infinity
  for (let i = 0; i <= res; i++)
    for (let j = 0; j <= res; j++) {
      const x = dx[0] + ((dx[1] - dx[0]) * i) / res
      const y = dy[0] + ((dy[1] - dy[0]) * j) / res
      const f = surface.f(x, y)
      if (f < fmin) fmin = f
      if (f > fmax) fmax = f
    }
  const logScale = surface.id === 'valley'
  const norm = (f: number) => {
    const t = (f - fmin) / (fmax - fmin)
    return logScale ? Math.log1p(40 * Math.max(t, 0)) / Math.log1p(40) : t
  }
  return {
    fmin,
    fmax,
    norm,
    toWorld: (x: number, y: number, lift = 0): [number, number, number] => [
      ((x - dx[0]) / (dx[1] - dx[0])) * 2 * WORLD - WORLD,
      HEIGHT * norm(surface.f(x, y)) + lift,
      -(((y - dy[0]) / (dy[1] - dy[0])) * 2 * WORLD - WORLD),
    ],
    fromWorld: (X: number, Z: number): [number, number] => [
      dx[0] + ((X + WORLD) / (2 * WORLD)) * (dx[1] - dx[0]),
      dy[0] + ((-Z + WORLD) / (2 * WORLD)) * (dy[1] - dy[0]),
    ],
  }
}

const vert = /* glsl */ `
  attribute float h;
  varying float vH;
  varying vec3 vN;
  varying vec3 vW;
  void main() {
    vH = h;
    vN = normalize(normalMatrix * normal);
    vec4 w = modelMatrix * vec4(position, 1.0);
    vW = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`
const frag = /* glsl */ `
  uniform float uContours;
  uniform float uOpacity;
  uniform float uFlat;
  varying float vH;
  varying vec3 vN;
  varying vec3 vW;
  vec3 palette(float t) {
    vec3 a = vec3(0.04, 0.10, 0.32);
    vec3 b = vec3(0.20, 0.75, 0.95);
    vec3 c = vec3(0.62, 0.45, 0.98);
    vec3 d = vec3(1.00, 0.62, 0.42);
    if (t < 0.33) return mix(a, b, t / 0.33);
    if (t < 0.66) return mix(b, c, (t - 0.33) / 0.33);
    return mix(c, d, (t - 0.66) / 0.34);
  }
  void main() {
    float t = clamp(vH, 0.0, 1.0);
    vec3 base = palette(t);
    vec3 L = normalize(vec3(0.4, 1.0, 0.3));
    float diff = 0.45 + 0.55 * max(dot(normalize(vN), L), 0.0);
    float k = vH * uContours;
    float w = max(fwidth(k), 1e-4);
    float d = abs(fract(k + 0.5) - 0.5);
    float line = 1.0 - smoothstep(0.0, w * 1.5, d);
    vec3 col = mix(base * diff * 0.85, vec3(1.0), clamp(line, 0.0, 1.0) * 0.35);
    if (uFlat > 0.5) {
      gl_FragColor = vec4(base * 1.2, clamp(line, 0.0, 1.0) * uOpacity);
    } else {
      gl_FragColor = vec4(col, uOpacity);
    }
  }
`

/** The loss landscape: height-coloured with glowing contour lines, plus its contour map on the floor. */
export function LossSurface({
  surface,
  segments = 140,
  onPick,
}: {
  surface: Surface
  segments?: number
  onPick?: (x: number, y: number) => void
}) {
  const mapper = useMemo(() => makeMapper(surface), [surface])
  const { geo, flat } = useMemo(() => {
    const g = new THREE.PlaneGeometry(2 * WORLD, 2 * WORLD, segments, segments)
    g.rotateX(-Math.PI / 2)
    const pos = g.attributes.position as THREE.BufferAttribute
    const hs = new Float32Array(pos.count)
    const flatG = g.clone()
    for (let i = 0; i < pos.count; i++) {
      const X = pos.getX(i)
      const Z = pos.getZ(i)
      const [x, y] = mapper.fromWorld(X, Z)
      const n = mapper.norm(surface.f(x, y))
      hs[i] = n
      pos.setY(i, HEIGHT * n)
    }
    g.setAttribute('h', new THREE.BufferAttribute(hs, 1))
    flatG.setAttribute('h', new THREE.BufferAttribute(hs.slice(), 1))
    g.computeVertexNormals()
    return { geo: g, flat: flatG }
  }, [surface, segments, mapper])

  const mat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        uniforms: { uContours: { value: 16 }, uOpacity: { value: 0.96 }, uFlat: { value: 0 } },
        side: THREE.DoubleSide,
        transparent: true,
      }),
    [],
  )
  const flatMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: vert,
        fragmentShader: frag,
        uniforms: { uContours: { value: 16 }, uOpacity: { value: 0.55 }, uFlat: { value: 1 } },
        transparent: true,
        depthWrite: false,
      }),
    [],
  )

  return (
    <group>
      <mesh
        geometry={geo}
        material={mat}
        onClick={(e) => {
          if (!onPick) return
          e.stopPropagation()
          const [x, y] = mapper.fromWorld(e.point.x, e.point.z)
          onPick(x, y)
        }}
        onPointerOver={() => onPick && (document.body.style.cursor = 'crosshair')}
        onPointerOut={() => (document.body.style.cursor = '')}
      />
      <mesh geometry={flat} material={flatMat} position={[0, -0.6, 0]} />
    </group>
  )
}
