import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment, Lightformer, RoundedBox } from '@react-three/drei'
import * as THREE from 'three'

const val = (v) => (typeof v === 'number' ? v : v?.get ? v.get() : 0)

/* Dimensions: length along X (heel −, toe +), up Y, width Z */
const L = 3.2
const W = 1.12

/* half-width of the footprint, t: 0 heel → 1 toe */
const widthCurve = (() => {
  const pts = [
    [0, 0],
    [0.015, 0.28],
    [0.06, 0.4],
    [0.16, 0.43],
    [0.3, 0.41],
    [0.45, 0.37],
    [0.62, 0.46],
    [0.76, 0.5],
    [0.88, 0.44],
    [0.95, 0.3],
    [0.985, 0.15],
    [1, 0],
  ]
  const curve = new THREE.SplineCurve(pts.map(([t, w]) => new THREE.Vector2(t, w)))
  const samples = curve.getPoints(400)
  return (t) => {
    if (t <= 0 || t >= 1) return 0
    let i = samples.findIndex((p) => p.x >= t)
    if (i <= 0) i = 1
    const a = samples[i - 1]
    const b = samples[i]
    const k = (t - a.x) / (b.x - a.x || 1)
    return Math.max(0, a.y + (b.y - a.y) * k)
  }
})()

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}
/* height of the midsole top at t (heel stack + toe spring) */
const soleTop = (t) => 0.2 + 0.17 * (1 - smooth(0.2, 0.75, t)) + 0.2 * smooth(0.82, 1, t) ** 2
const soleBottom = (t) => 0.24 * smooth(0.8, 1, t) ** 2 + 0.06 * (1 - smooth(0, 0.08, t))

function footprintShape(scale = 1) {
  const s = new THREE.Shape()
  const N = 120
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const x = (t - 0.5) * L * scale
    const z = widthCurve(t) * W * scale
    if (i === 0) s.moveTo(x, z)
    else s.lineTo(x, z)
  }
  for (let i = N; i >= 0; i--) {
    const t = i / N
    s.lineTo((t - 0.5) * L * scale, -widthCurve(t) * W * scale)
  }
  return s
}

/** Midsole: extruded footprint, then shaped so the heel stacks higher and the toe springs up */
function soleGeometry(kind) {
  const depth = kind === 'out' ? 0.06 : kind === 'insole' ? 0.03 : 1
  const g = new THREE.ExtrudeGeometry(footprintShape(kind === 'out' ? 1.005 : kind === 'insole' ? 0.93 : 1), {
    depth,
    bevelEnabled: kind === 'mid',
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelSegments: 4,
    curveSegments: 4,
    steps: 1,
  })
  g.rotateX(-Math.PI / 2)
  const p = g.attributes.position
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i)
    const y = p.getY(i)
    const t = x / L + 0.5
    const bottom = soleBottom(t)
    let ny
    if (kind === 'mid') ny = bottom + (y / depth) * (soleTop(t) - bottom)
    else if (kind === 'out') ny = bottom - 0.06 + y
    else ny = soleTop(t) - 0.02 + y
    p.setY(i, ny)
  }
  g.computeVertexNormals()
  return g
}

/* upper surface parameters */
const upperH = (t) => {
  // height above the sole top
  const collar = 1.06 - 0.1 * smooth(0.05, 0.2, t)
  const mid = 0.86
  const toe = 0.36
  if (t < 0.4) return THREE.MathUtils.lerp(collar, mid, smooth(0.15, 0.4, t)) * (0.6 + 0.4 * smooth(0, 0.05, t))
  return THREE.MathUtils.lerp(mid, toe, smooth(0.45, 0.97, t))
}
/* collar opening: how far (radians) the opening reaches down from the top */
const opening = (t) => {
  const c = 0.22
  const r = 0.16
  const k = 1 - ((t - c) / r) ** 2
  return k > 0 ? 0.95 * Math.sqrt(k) : 0
}

function zoneOf(t, th) {
  const h = th / (Math.PI / 2) // 0 bottom … 1 top
  // two diagonal stripes on each side
  const d = t - 0.38 - h * 0.28
  if (h > 0.18 && h < 0.82 && ((d > 0 && d < 0.045) || (d > 0.075 && d < 0.12))) return 'stripe'
  if (t > 0.8 && h < 0.95) return 'toe'
  if (t < 0.17 + 0.05 * h) return 'heel'
  if (h < 0.12) return 'toe'
  return 'base'
}

function upperGeometry() {
  const NT = 260
  const NU = 80
  const positions = []
  const zones = []
  const index = []
  // build both sides: side = +1 (right, z+) and -1 (left)
  for (const side of [1, -1]) {
    const start = positions.length / 3
    for (let i = 0; i <= NT; i++) {
      const t = i / NT
      const a = widthCurve(t) * W * 0.985
      const h = upperH(t)
      const max = Math.PI / 2 - opening(t)
      for (let j = 0; j <= NU; j++) {
        const th = (j / NU) * max
        const x = (t - 0.5) * L * 0.985
        const y = soleTop(t) - 0.04 + h * Math.sin(th)
        const z = side * a * Math.cos(th) * (1 - 0.06 * Math.sin(th))
        positions.push(x, y, z)
        zones.push(zoneOf(t, th))
      }
    }
    for (let i = 0; i < NT; i++) {
      for (let j = 0; j < NU; j++) {
        const a = start + i * (NU + 1) + j
        const b = a + NU + 1
        if (side > 0) index.push(a, b, a + 1, b, b + 1, a + 1)
        else index.push(a, a + 1, b, b, a + 1, b + 1)
      }
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  g.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(positions.length), 3))
  g.setIndex(index)
  g.computeVertexNormals()
  g.userData.zones = zones
  return g
}

function laceSpots() {
  const out = []
  for (let k = 0; k < 6; k++) {
    const t = 0.44 + k * 0.065
    const top = soleTop(t) - 0.04 + upperH(t)
    out.push({ x: (t - 0.5) * L * 0.985, y: top + 0.015, w: widthCurve(t) * W * 0.55 })
  }
  return out
}

/** Studio lights, local only */
export function Studio({ dark = false }) {
  return (
    <>
      <ambientLight intensity={dark ? 0.35 : 0.55} />
      <directionalLight position={[4, 6, 5]} intensity={1.8} />
      <directionalLight position={[-5, 2, -3]} intensity={0.7} color="#ffd9c4" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 6, 0]} scale={[10, 10, 1]} rotation={[Math.PI / 2, 0, 0]} />
        <Lightformer form="rect" intensity={1.2} position={[0, 0, 8]} scale={[12, 6, 1]} />
        <Lightformer form="rect" intensity={1} position={[-7, 1, 0]} scale={[6, 6, 1]} rotation={[0, Math.PI / 2, 0]} color="#ffe8dc" />
        <Lightformer form="rect" intensity={1} position={[7, 1, 0]} scale={[6, 6, 1]} rotation={[0, -Math.PI / 2, 0]} />
      </Environment>
    </>
  )
}

/**
 * Procedural sneaker. colors: { base, toe, heel, stripe, sole, laces }
 * explode: number | MotionValue 0..1
 */
export function Sneaker({ colors, explode = 0, initials = '' }) {
  const upper = useMemo(upperGeometry, [])
  const mid = useMemo(() => soleGeometry('mid'), [])
  const out = useMemo(() => soleGeometry('out'), [])
  const insole = useMemo(() => soleGeometry('insole'), [])
  const laces = useMemo(laceSpots, [])
  const upperMat = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, side: THREE.FrontSide }), [])
  const liningMat = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1b1b1b', roughness: 0.9, side: THREE.BackSide }), [])

  useEffect(() => {
    const c = new THREE.Color()
    const col = upper.attributes.color
    const z = upper.userData.zones
    for (let i = 0; i < z.length; i++) {
      c.set(colors[z[i]] || colors.base)
      col.setXYZ(i, c.r, c.g, c.b)
    }
    col.needsUpdate = true
  }, [colors, upper])

  const initialsTex = useMemo(() => {
    if (!initials) return null
    const cv = document.createElement('canvas')
    cv.width = 256
    cv.height = 128
    const g = cv.getContext('2d')
    g.fillStyle = colors.heel
    g.fillRect(0, 0, 256, 128)
    g.fillStyle = new THREE.Color(colors.heel).getHSL({}).l > 0.55 ? '#0d0d0d' : '#f3f2ee'
    g.font = '700 84px Anton, Impact, sans-serif'
    g.textAlign = 'center'
    g.textBaseline = 'middle'
    g.fillText(initials.toUpperCase(), 128, 68)
    const t = new THREE.CanvasTexture(cv)
    t.colorSpace = THREE.SRGBColorSpace
    return t
  }, [initials, colors.heel])

  const refs = { upper: useRef(), laces: useRef(), tongue: useRef(), mid: useRef(), out: useRef(), insole: useRef() }
  useFrame((_, dt) => {
    const e = val(explode)
    const k = 1 - Math.pow(0.001, dt)
    const go = (r, y) => r.current && (r.current.position.y += (y - r.current.position.y) * k)
    go(refs.upper, e * 0.9)
    go(refs.laces, e * 1.6)
    go(refs.tongue, e * 1.35)
    go(refs.insole, e * 0.35)
    go(refs.mid, -e * 0.25)
    go(refs.out, -e * 0.75)
  })

  const tongueT = 0.405
  const tongueY = soleTop(tongueT) + upperH(tongueT) - 0.1

  return (
    <group position={[0, -0.75, 0]}>
      <group ref={refs.out}>
        <mesh geometry={out}>
          <meshStandardMaterial color={colors.sole === '#0d0d0d' || colors.sole === '#2a2a2a' ? '#3a3a3a' : '#1c1c1c'} roughness={0.95} />
        </mesh>
      </group>
      <group ref={refs.mid}>
        <mesh geometry={mid}>
          <meshStandardMaterial color={colors.sole} roughness={0.6} />
        </mesh>
      </group>
      <group ref={refs.insole}>
        <mesh geometry={insole}>
          <meshStandardMaterial color="#ff5a1f" roughness={0.8} />
        </mesh>
      </group>
      <group ref={refs.upper}>
        <mesh geometry={upper} material={upperMat} />
        <mesh geometry={upper} material={liningMat} />
        {/* heel tab */}
        <RoundedBox args={[0.12, 0.42, 0.36]} radius={0.04} position={[-L / 2 + 0.03, soleTop(0.02) + 0.75, 0]} rotation={[0, 0, -0.22]}>
          <meshStandardMaterial color={colors.stripe} roughness={0.5} />
        </RoundedBox>
        {initialsTex && (
          <mesh position={[(0.1 - 0.5) * L, soleTop(0.1) + 0.42, widthCurve(0.1) * W * 0.985 + 0.015]}>
            <planeGeometry args={[0.4, 0.2]} />
            <meshStandardMaterial map={initialsTex} roughness={0.6} />
          </mesh>
        )}
      </group>
      <group ref={refs.tongue}>
        <RoundedBox args={[0.62, 0.07, 0.58]} radius={0.03} smoothness={3} position={[(tongueT - 0.5) * L - 0.08, tongueY + 0.16, 0]} rotation={[0, 0, -0.75]}>
          <meshStandardMaterial color={colors.base} roughness={0.8} />
        </RoundedBox>
      </group>
      <group ref={refs.laces}>
        {laces.map((s, i) => (
          <group key={i} position={[s.x, s.y, 0]}>
            {[0.32, -0.32].map((r) => (
              <group key={r} rotation={[0, r, 0]}>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <capsuleGeometry args={[0.025, s.w * 2.1, 4, 8]} />
                  <meshStandardMaterial color={colors.laces} roughness={0.7} />
                </mesh>
              </group>
            ))}
            {[1, -1].map((sd) => (
              <mesh key={sd} position={[0, -0.005, sd * s.w * 1.02]} rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.035, 0.012, 6, 16]} />
                <meshStandardMaterial color="#9a9a9a" metalness={0.8} roughness={0.3} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </group>
  )
}
