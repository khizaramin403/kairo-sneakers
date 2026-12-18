import { Suspense, useMemo, useRef } from 'react'
import Boundary from './Boundary'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Image, useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { useInView } from '../../hooks/useMisc'
import { img } from '../../data/shoes'
import { Photo } from '../Photo'

/** Respect the OS reduced-motion setting: render on demand instead of every frame */
const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

const val = (v) => (typeof v === 'number' ? v : v?.get ? v.get() : 0)

function Lazy({ children, fallback = null, className, camera, ...rest }) {
  const [ref, inView] = useInView({ rootMargin: '300px' })
  const mounted = useRef(false)
  if (inView) mounted.current = true
  return (
    <div ref={ref} className={className}>
      {mounted.current && (
        <Boundary fallback={fallback}>
          <Canvas frameloop={!inView ? 'never' : REDUCED ? 'demand' : 'always'} dpr={[1, 1.75]} camera={camera} gl={{ antialias: true, alpha: true }} {...rest}>
            <Suspense fallback={null}>{children}</Suspense>
          </Canvas>
        </Boundary>
      )}
    </div>
  )
}

/* ---------- Liquid photo: a real photo on a WebGL plane that bulges and splits colour under the cursor ---------- */
const vert = /* glsl */ `
  varying vec2 vUv;
  uniform float uHover;
  uniform vec2 uMouse;
  uniform float uTime;
  void main() {
    vUv = uv;
    vec3 p = position;
    float d = distance(uv, uMouse);
    p.z += uHover * 0.18 * smoothstep(0.45, 0.0, d);
    p.z += sin(uv.x * 6.0 + uTime) * 0.012;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  }
`
const frag = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uTex;
  uniform vec2 uPlane;
  uniform vec2 uImage;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uZoom;
  uniform float uShift;
  vec2 cover(vec2 uv) {
    float rp = uPlane.x / uPlane.y;
    float ri = uImage.x / uImage.y;
    vec2 s = rp > ri ? vec2(1.0, ri / rp) : vec2(rp / ri, 1.0);
    return (uv - 0.5) * s / uZoom + 0.5;
  }
  void main() {
    vec2 uv = vUv;
    vec2 dir = uv - uMouse;
    float d = length(dir);
    uv -= dir * uHover * 0.08 * smoothstep(0.4, 0.0, d);
    vec2 c = cover(uv);
    float k = uShift * 0.006 + uHover * 0.004 * smoothstep(0.35, 0.0, d);
    float r = texture2D(uTex, c + vec2(k, 0.0)).r;
    float g = texture2D(uTex, c).g;
    float b = texture2D(uTex, c - vec2(k, 0.0)).b;
    gl_FragColor = vec4(r, g, b, 1.0);
    #include <colorspace_fragment>
  }
`

function LiquidPlane({ id, progress }) {
  const tex = useTexture(img(id, 1800))
  const { viewport, pointer } = useThree()
  const mat = useRef()
  const hover = useRef(0)
  const last = useRef(0)
  tex.colorSpace = THREE.SRGBColorSpace
  const uniforms = useMemo(
    () => ({
      uTex: { value: tex },
      uPlane: { value: new THREE.Vector2(1, 1) },
      uImage: { value: new THREE.Vector2(tex.image.width, tex.image.height) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uZoom: { value: 1.08 },
      uShift: { value: 0 },
      uTime: { value: 0 },
    }),
    [tex],
  )
  useFrame((s, dt) => {
    const u = mat.current.uniforms
    const k = 1 - Math.pow(0.001, dt)
    u.uPlane.value.set(viewport.width, viewport.height)
    u.uMouse.value.lerp(new THREE.Vector2(pointer.x * 0.5 + 0.5, pointer.y * 0.5 + 0.5), k)
    u.uHover.value += (hover.current - u.uHover.value) * k
    const p = val(progress)
    u.uZoom.value += (1.08 + p * 0.35 - u.uZoom.value) * k
    u.uShift.value += (Math.min(1, Math.abs(p - last.current) * 60) - u.uShift.value) * k
    last.current = p
    u.uTime.value = s.clock.elapsedTime * 0.6
  })
  return (
    <mesh onPointerOver={() => (hover.current = 1)} onPointerOut={() => (hover.current = 0)}>
      <planeGeometry args={[viewport.width, viewport.height, 48, 48]} />
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
    </mesh>
  )
}

export function LiquidPhoto({ id, progress = 0, className = '' }) {
  return (
    <Lazy className={className} camera={{ position: [0, 0, 5], fov: 30 }} fallback={<Photo id={id} alt="" eager className="absolute inset-0" sizes="(min-width:1024px) 50vw, 100vw" />}>
      <LiquidPlane id={id} progress={progress} />
    </Lazy>
  )
}

/* ---------- Curved gallery: real photos on the inside of a cylinder, camera at its centre.
   Drag (or scroll the page) to slide; tap a photo to open it. ---------- */
function Arc({ items, onSelect, progress, drag }) {
  const g = useRef()
  const { size } = useThree()
  const mobile = size.width < 768
  const list = useMemo(() => [...items, ...items].map((it, i) => ({ ...it, k: it.key + i })), [items])
  const n = list.length
  const R = 10
  const w = mobile ? 3.2 : 3.4
  const h = w * 1.25
  useFrame((_, dt) => {
    const d = drag.current
    if (!d.on) {
      d.v *= Math.pow(0.04, dt)
      d.rot += d.v - dt * 0.035
    }
    const target = d.rot - val(progress) * 1.2
    g.current.rotation.y += (target - g.current.rotation.y) * (1 - Math.pow(0.0005, dt))
  })
  return (
    <group ref={g}>
      {list.map((it, i) => {
        const a = (i / n) * Math.PI * 2
        return (
          <Image
            key={it.k}
            url={img(it.img, 700)}
            position={[Math.sin(a) * R, 0, -Math.cos(a) * R]}
            rotation={[0, -a, 0]}
            scale={[w, h]}
            radius={0.06}
            side={THREE.DoubleSide}
            onClick={(e) => {
              e.stopPropagation()
              if (drag.current.moved < 6) onSelect?.(it)
            }}
            onPointerOver={(e) => {
              e.object.material.zoom = 1.1
              document.body.style.cursor = 'pointer'
            }}
            onPointerOut={(e) => {
              e.object.material.zoom = 1
              document.body.style.cursor = ''
            }}
          />
        )
      })}
    </group>
  )
}

export function PhotoRing({ items, onSelect, progress = 0, className = '' }) {
  const drag = useRef({ on: false, x: 0, v: 0, rot: 0, moved: 0 })
  const handlers = {
    onPointerDown: (e) => {
      drag.current = { ...drag.current, on: true, x: e.clientX, moved: 0 }
    },
    onPointerMove: (e) => {
      const d = drag.current
      if (!d.on) return
      const dx = e.clientX - d.x
      d.x = e.clientX
      d.moved += Math.abs(dx)
      d.rot += dx * 0.004
      d.v = dx * 0.004
    },
    onPointerUp: () => (drag.current.on = false),
    onPointerLeave: () => (drag.current.on = false),
  }
  return (
    <div {...handlers} className={className}>
      <Lazy className="size-full" camera={{ position: [0, 0, 0.01], fov: 50 }} fallback={<RingFallback items={items} onSelect={onSelect} />}>
        <Arc items={items} onSelect={onSelect} progress={progress} drag={drag} />
      </Lazy>
    </div>
  )
}

/** Plain scrolling strip used when WebGL is unavailable */
function RingFallback({ items, onSelect }) {
  return (
    <div className="no-scrollbar flex h-full snap-x items-center gap-4 overflow-x-auto px-5">
      {items.map((it) => (
        <button key={it.id} onClick={() => onSelect?.(it)} className="relative aspect-[4/5] h-[70%] shrink-0 snap-center overflow-hidden rounded-2xl" aria-label={it.title || it.id}>
          <Photo id={it.img} alt="" className="absolute inset-0" sizes="300px" w={600} />
        </button>
      ))}
    </div>
  )
}
