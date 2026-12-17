import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export function useCountdown(date) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const ms = Math.max(0, +date - now)
  return {
    done: ms === 0,
    d: Math.floor(ms / 864e5),
    h: Math.floor(ms / 36e5) % 24,
    m: Math.floor(ms / 6e4) % 60,
    s: Math.floor(ms / 1e3) % 60,
  }
}

function Digit({ v }) {
  const s = String(v).padStart(2, '0')
  return (
    <span className="relative inline-flex overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key={s} initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '-100%' }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="tabular-nums">
          {s}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

export default function Countdown({ date, size = 'text-6xl sm:text-8xl', dark = false }) {
  const t = useCountdown(date)
  if (t.done) return <p className={`h-display ${size} text-accent`}>Live now</p>
  return (
    <div className="flex items-end gap-3 sm:gap-5">
      {[
        [t.d, 'Days'],
        [t.h, 'Hrs'],
        [t.m, 'Min'],
        [t.s, 'Sec'],
      ].map(([v, l], i) => (
        <div key={l} className="flex items-end gap-3 sm:gap-5">
          <div>
            <p className={`h-display ${size}`}>
              <Digit v={v} />
            </p>
            <p className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${dark ? 'text-paper-400' : 'text-ink-500'}`}>{l}</p>
          </div>
          {i < 3 && <span className={`h-display mb-6 ${size} opacity-30`}>:</span>}
        </div>
      ))}
    </div>
  )
}
