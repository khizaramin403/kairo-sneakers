import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { img, PH } from '../data/shoes'
import { useIsMobile } from '../hooks/useMisc'

/*
  Both components work on one real side-profile photo (3:2).
  Coordinates below are % of that photo, traced along the shoe's real seams.
*/
const SRC = img(PH.profile, 1800)
const SRCSET = [800, 1200, 1800, 2400].map((w) => `${img(PH.profile, w)} ${w}w`).join(', ')
const poly = (pts) => `polygon(${pts.map(([x, y]) => `${x}% ${y}%`).join(', ')})`

// Each part traced along the shoe's outline and seams, so no backdrop is drawn
const P_COLLAR = [[23.6, 31], [25.5, 28], [27, 27], [31, 28.2], [38, 31.3], [44, 28.5], [46.5, 27.5], [50, 26.5], [52, 27.3], [56, 29.5], [60, 31.5], [64, 34], [67, 37.5], [69, 40.5], [72, 41.9], [68, 41], [62, 37], [55, 33.5], [46, 31], [38, 34], [23.6, 33.3]]
const P_UPPER = [[23.6, 33.3], [38, 34], [46, 31], [55, 33.5], [62, 37], [68, 41], [72, 41.9], [78, 42.8], [80.3, 44.5], [80.6, 45.5], [35.5, 45.5], [33.5, 43.2], [22.8, 43.2], [23.5, 41.5]]
const P_MID = [[22.6, 43.2], [33.5, 43.2], [35.5, 45.5], [80.6, 45.5], [80.6, 49.2], [22.6, 49.2]]
const P_SOLE = [[22.6, 49.2], [80.6, 49.2], [80.6, 51], [78, 54.8], [50, 55.2], [24, 55.3], [22.6, 52]]

export const LAYERS = [
  { n: '01', t: 'Laces & collar', d: 'Waxed recycled laces, padded suede collar.', clip: poly(P_COLLAR), y: 30 },
  { n: '02', t: 'Knit upper', d: 'One piece. Zero seams. 212 g.', clip: poly(P_UPPER), y: 40 },
  { n: '03', t: 'Pulse foam', d: '42% more return than EVA.', clip: poly(P_MID), y: 47.3 },
  { n: '04', t: 'Grip rubber', d: 'Tested on wet stone.', clip: poly(P_SOLE), y: 52.5 },
]

export const PHOTO_BG = '#b9c5c5'

function Layer({ layer, i, progress, spread, showLabel }) {
  const mid = (LAYERS.length - 1) / 2
  const y = useTransform(progress, (p) => (i - mid) * spread * p)
  const z = useTransform(progress, (p) => (mid - i) * 70 * p)
  const labelOpacity = useTransform(progress, [0.25 + i * 0.12, 0.45 + i * 0.12], [0, 1])
  const labelX = useTransform(labelOpacity, [0, 1], [-16, 0])
  return (
    <motion.div style={{ y, z, transformStyle: 'preserve-3d' }} className="absolute inset-0">
      <div className="absolute inset-0 [filter:drop-shadow(0_18px_18px_rgba(30,40,40,.28))]">
        <img src={SRC} srcSet={SRCSET} sizes="(min-width:1024px) 1100px, 130vw" alt="" draggable={false} className="absolute inset-0 size-full select-none object-cover" style={{ clipPath: layer.clip }} />
      </div>
      {showLabel && (
        <motion.div style={{ opacity: labelOpacity, x: labelX, top: `${layer.y}%` }} className="absolute left-[83%] flex -translate-y-1/2 items-center gap-3 whitespace-nowrap">
          <span className="h-px w-10 bg-ink-950/40" />
          <span>
            <span className="block font-mono text-[11px] text-accent">{layer.n}</span>
            <span className="h-display block text-2xl leading-none">{layer.t}</span>
            <span className="block text-xs text-ink-700">{layer.d}</span>
          </span>
        </motion.div>
      )}
    </motion.div>
  )
}

/** Real photo of a sneaker, cut along its seams, that pulls apart in 3D as `progress` goes 0 → 1 */
export function ShoeStrata({ progress, className = '', labels = true, boxClassName = 'relative mx-auto w-[150vw] max-w-[1150px] sm:w-[120vw] lg:w-full' }) {
  const mobile = useIsMobile()
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 120, damping: 18 })
  const tilt = useTransform(progress, [0, 1], [0, 28])
  const rotateX = useTransform([tilt, rx], ([a, b]) => a + b)
  const plate = useTransform(progress, [0.35, 0.7], [0, 1])
  const plateY = useTransform(progress, (p) => (mobile ? 50 : 96) * p)
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={() => (mx.set(0), my.set(0))} className={className} style={{ perspective: 1400 }}>
      <motion.div style={{ rotateX, rotateY: ry, transformStyle: 'preserve-3d' }} className={`aspect-[3/2] ${boxClassName}`}>
        {LAYERS.map((l, i) => (
          <Layer key={l.n} layer={l} i={i} progress={progress} spread={mobile ? 50 : 96} showLabel={labels && !mobile} />
        ))}
        {/* carbon plate between foam and rubber: the one part you can't photograph */}
        <motion.div style={{ opacity: plate, y: plateY, top: '49.2%', transformStyle: 'preserve-3d' }} className="absolute left-[24%] right-[20%] h-[3px] -translate-y-1/2 rounded-full bg-accent shadow-[0_0_24px_4px_rgba(255,90,31,.6)]" />
      </motion.div>
    </div>
  )
}

/* ---------- Real-photo customizer: tints the white leather with a multiply blend, texture stays ---------- */
export const ZONES = [
  { key: 'upper', label: 'Upper', clip: poly([[24.6, 33.6], ...P_UPPER.slice(1, 12), [24.2, 43.2], [24.4, 41.5]]), dot: [50, 38] },
  { key: 'collar', label: 'Collar', clip: poly([[26, 29.4], [27.4, 28.3], [32, 29.6], [38, 32.1], [44.5, 29.2], [46.3, 29.6], [45.8, 31], [38, 33.8], [30, 31.9], [26, 32.1]]), dot: [31, 30] },
  { key: 'sole', label: 'Sole', clip: poly([...P_MID.slice(0, 4), ...P_SOLE.slice(2)]), dot: [60, 50.5] },
]

export function RecolorShoe({ colors, active, onPick, className = '' }) {
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-14, 14]), { stiffness: 150, damping: 18 })
  const move = (e) => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={() => (mx.set(0), my.set(0))} className={`relative overflow-hidden ${className}`} style={{ perspective: 1100, background: PHOTO_BG }}>
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }} className="absolute left-1/2 top-1/2 aspect-[3/2] w-[180%] -translate-x-1/2 -translate-y-[42%] sm:w-[150%]">
        <img src={SRC} srcSet={SRCSET} sizes="(min-width:1024px) 1100px, 180vw" alt="White Kairo court sneaker, side view" draggable={false} className="absolute inset-0 size-full select-none object-cover" />
        {ZONES.map((z) => (
          <motion.div key={z.key} animate={{ backgroundColor: colors[z.key] }} transition={{ duration: 0.6 }} className="absolute inset-0 mix-blend-multiply" style={{ clipPath: z.clip }} />
        ))}
        {/* hotspots float 60px above the photo */}
        {ZONES.map((z) => (
          <button
            key={z.key}
            onClick={() => onPick?.(z.key)}
            aria-label={`Edit ${z.label}`}
            style={{ left: `${z.dot[0]}%`, top: `${z.dot[1]}%`, transform: 'translate(-50%,-50%) translateZ(60px)' }}
            className={`group absolute grid size-7 place-items-center rounded-full border-2 border-white shadow-lg transition hover:scale-125 ${active === z.key ? 'bg-accent' : 'bg-ink-950/70'}`}
          >
            <span className="absolute size-7 animate-ping rounded-full bg-white/40" />
            <span className="pointer-events-none absolute left-9 whitespace-nowrap rounded-full bg-ink-950 px-2.5 py-1 text-[11px] font-semibold text-paper-50 opacity-0 transition group-hover:opacity-100">{z.label}</span>
          </button>
        ))}
      </motion.div>
    </div>
  )
}
