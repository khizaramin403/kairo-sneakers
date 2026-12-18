import { Suspense, useRef } from 'react'
import Boundary from './Boundary'
import { Canvas, useFrame } from '@react-three/fiber'
import { ContactShadows, Float, OrbitControls } from '@react-three/drei'
import { useInView, useIsMobile } from '../../hooks/useMisc'
import { Sneaker, Studio } from './Sneaker'

/** Respect the OS reduced-motion setting: render on demand instead of every frame */
const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function LazyCanvas({ children, fallback = null, className = '', camera, ...rest }) {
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

const val = (v) => (typeof v === 'number' ? v : v?.get ? v.get() : 0)

/* Hero: the shoe spins in with scroll, then explodes into layers */
function HeroRig({ colors, progress, explode }) {
  const g = useRef()
  const mobile = useIsMobile()
  useFrame((s, dt) => {
    const p = val(progress)
    const k = 1 - Math.pow(0.002, dt)
    const ty = -0.55 + p * Math.PI * 1.1 + s.pointer.x * 0.3
    const tx = 0.28 + s.pointer.y * -0.12 - p * 0.15
    const tz = -0.12 + p * 0.12
    g.current.rotation.y += (ty - g.current.rotation.y) * k
    g.current.rotation.x += (tx - g.current.rotation.x) * k
    g.current.rotation.z += (tz - g.current.rotation.z) * k
    g.current.position.y = Math.sin(s.clock.elapsedTime * 1.2) * 0.06 + (mobile ? -0.15 : 0)
  })
  return (
    <group ref={g} scale={mobile ? 0.5 : 0.95} position-x={mobile ? 0 : 0.5}>
      <Sneaker colors={colors} explode={explode} />
    </group>
  )
}

export function HeroScene({ colors, progress, explode = 0 }) {
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0.6, 7], fov: 34 }}>
      <Studio />
      <HeroRig colors={colors} progress={progress} explode={explode} />
      <ContactShadows position={[0, -1.6, 0]} opacity={0.35} scale={10} blur={2.8} far={4} />
    </LazyCanvas>
  )
}

export function ViewerScene({ colors, initials = '', className = 'h-full w-full', autoRotate = false, explode = 0 }) {
  const mobile = useIsMobile()
  return (
    <LazyCanvas className={className} camera={{ position: [3.9, 1.8, 5.3], fov: mobile ? 40 : 34 }}>
      <Studio />
      <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.35}>
        <Sneaker colors={colors} initials={initials} explode={explode} />
      </Float>
      <ContactShadows position={[0, -1.25, 0]} opacity={0.4} scale={9} blur={2.4} far={3} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={autoRotate} autoRotateSpeed={1.4} minPolarAngle={0.5} maxPolarAngle={1.75} />
    </LazyCanvas>
  )
}

/* Exploded layers driven by scroll */
function ExplodeRig({ colors, progress, center }) {
  const g = useRef()
  const mobile = useIsMobile()
  useFrame((s, dt) => {
    const p = val(progress)
    const k = 1 - Math.pow(0.002, dt)
    g.current.rotation.y += (0.6 - p * 0.9 + s.pointer.x * 0.2 - g.current.rotation.y) * k
    g.current.rotation.x += (0.35 - s.pointer.y * 0.1 - g.current.rotation.x) * k
  })
  return (
    <group ref={g} position={[mobile || center ? 0 : 1.3, mobile ? 0.1 : 0.25, 0]} scale={mobile ? 0.6 : 0.85}>
      <Sneaker colors={colors} explode={progress} />
    </group>
  )
}

export function ExplodeScene({ colors, progress, center = false }) {
  const mobile = useIsMobile()
  return (
    <LazyCanvas className="absolute inset-0" camera={{ position: [0, 0.4, mobile ? 10 : 7.5], fov: 34 }}>
      <Studio dark />
      <ExplodeRig colors={colors} progress={progress} center={center} />
    </LazyCanvas>
  )
}

/* Non-lazy canvas for the /showcase thumbnail (headless capture) */
export function ShowcaseScene({ colors }) {
  return (
    <Boundary fallback={null}>
      <Canvas dpr={1} camera={{ position: [3.9, 1.8, 5.3], fov: 34 }} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}>
        <Suspense fallback={null}>
          <Studio />
          <group rotation={[0, 0.25, 0]}>
            <Sneaker colors={colors} />
          </group>
          <ContactShadows position={[0, -1.25, 0]} opacity={0.4} scale={9} blur={2.4} far={3} />
        </Suspense>
      </Canvas>
    </Boundary>
  )
}
