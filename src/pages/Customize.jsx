import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RotateCcw, Shuffle, Undo2 } from 'lucide-react'
import { RecolorShoe, ZONES } from '../components/RealShoe'
import SneakerArt from '../components/SneakerArt'
import { Photo } from '../components/Photo'
import { Button } from '../components/ui/Controls'
import { PALETTE, SIZES, shoes } from '../data/shoes'
import { money, useApp } from '../context/AppContext'

const BASE = 220
// The real photo has three paintable zones; presets map onto them
const fromShoe = (s) => ({ upper: s.colors.base, collar: s.colors.heel, sole: s.colors.sole })
// Six-zone palette kept for the bag thumbnail (SneakerArt)
const toArt = (c) => ({ base: c.upper, toe: c.upper, heel: c.collar, stripe: c.collar, sole: c.sole, laces: '#f3f2ee' })

export default function Customize() {
  const [params] = useSearchParams()
  const start = shoes.find((s) => s.id === params.get('from')) || shoes[1]
  const [colors, setColors] = useState(fromShoe(start))
  const [history, setHistory] = useState([])
  const [zone, setZone] = useState('upper')
  const [initials, setInitials] = useState('')
  const [size, setSize] = useState(42)
  const { addToCart, toast } = useApp()
  const price = BASE + (initials ? 15 : 0)

  const paint = (c) => {
    setHistory((h) => [...h.slice(-20), colors])
    setColors({ ...colors, [zone]: c })
  }
  const preset = (s) => {
    setHistory((h) => [...h.slice(-20), colors])
    setColors(fromShoe(s))
  }
  const shuffle = () => {
    const pick = () => PALETTE[Math.floor(Math.random() * PALETTE.length)]
    setHistory((h) => [...h.slice(-20), colors])
    setColors({ upper: pick(), collar: pick(), sole: Math.random() > 0.35 ? '#f3f2ee' : pick() })
  }
  const undo = () => {
    if (!history.length) return
    setColors(history[history.length - 1])
    setHistory(history.slice(0, -1))
  }

  return (
    <div className="grid min-h-screen grid-cols-1 pt-20 lg:h-screen lg:grid-cols-[minmax(0,1fr)_420px] lg:overflow-hidden">
      <div className="relative h-[54vh] bg-paper-100 lg:h-full">
                <p className="h-display pointer-events-none absolute left-5 top-5 z-[1] text-5xl sm:left-8 sm:top-8 sm:text-7xl">
          Your <span className="text-accent">pair</span>
        </p>
        <div className="absolute inset-0"><RecolorShoe colors={colors} active={zone} onPick={setZone} className="size-full" /></div>
        <div className="absolute bottom-5 left-5 z-[1] flex flex-wrap gap-2 sm:left-8">
          {[
            [Undo2, 'Undo', undo, !history.length],
            [Shuffle, 'Shuffle', shuffle],
            [RotateCcw, 'Reset', () => preset(start)],
          ].map(([Icon, l, fn, dis]) => (
            <button key={l} onClick={fn} disabled={dis} className="inline-flex h-9 items-center gap-2 rounded-full bg-white/80 px-3 text-xs font-medium backdrop-blur transition hover:-translate-y-0.5 hover:bg-white active:translate-y-0 disabled:opacity-40">
              <Icon size={14} /> {l}
            </button>
          ))}
        </div>
      </div>

      <aside className="flex min-w-0 flex-col border-ink-900/10 bg-paper-50 lg:border-l" data-lenis-prevent>
        <div className="flex-1 overflow-auto p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Start from</p>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
            {shoes.map((s) => (
              <button key={s.id} onClick={() => preset(s)} aria-label={`${s.name} ${s.colorway}`} title={`${s.name} ${s.colorway}`} className="relative size-16 shrink-0 overflow-hidden rounded-xl ring-ink-950 transition hover:ring-2">
                <Photo id={s.img} alt="" w={160} sizes="64px" className="absolute inset-0" />
              </button>
            ))}
          </div>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Zone</p>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {ZONES.map((z) => (
              <button key={z.key} onClick={() => setZone(z.key)} className={`relative flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition ${zone === z.key ? 'border-ink-950' : 'border-ink-900/10 hover:border-ink-900/30'}`}>
                {zone === z.key && <motion.span layoutId="zone" className="absolute inset-0 rounded-xl bg-ink-950/[0.04]" />}
                <span className="relative size-4 shrink-0 rounded-full border border-ink-900/20" style={{ background: colors[z.key] }} />
                <span className="relative truncate">{z.label}</span>
              </button>
            ))}
          </div>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Colour · {ZONES.find((z) => z.key === zone).label}</p>
          <div className="mt-3 grid grid-cols-6 gap-2">
            {PALETTE.map((c) => (
              <button key={c} onClick={() => paint(c)} aria-label={c} className={`aspect-square rounded-full border border-ink-900/15 transition hover:scale-110 ${colors[zone] === c ? 'ring-2 ring-ink-950 ring-offset-2 ring-offset-paper-50' : ''}`} style={{ background: c }} />
            ))}
          </div>
          <label className="mt-3 flex items-center gap-3 text-sm">
            <input type="color" value={colors[zone]} onChange={(e) => paint(e.target.value)} className="size-9 cursor-pointer rounded-lg border-0 bg-transparent" />
            Any colour
            <span className="ml-auto font-mono text-xs text-ink-500">{colors[zone]}</span>
          </label>

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Initials on the heel tab · +$15</p>
          <input value={initials} onChange={(e) => setInitials(e.target.value.replace(/[^a-z0-9]/gi, '').slice(0, 3).toUpperCase())} placeholder="Up to 3" className="field mt-3 font-display text-xl uppercase tracking-widest" aria-label="Initials" />

          <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Size (EU)</p>
          <div className="mt-3 grid grid-cols-9 gap-1">
            {SIZES.map((z) => (
              <button key={z} onClick={() => setSize(z)} className={`h-10 rounded-lg border text-xs font-medium ${size === z ? 'border-ink-950 bg-ink-950 text-paper-50' : 'border-ink-900/15'}`}>
                {z}
              </button>
            ))}
          </div>
        </div>
        <div className="border-t border-ink-900/10 p-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-ink-500">Made to order · ships in 10 days</p>
              <motion.p key={price} initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="h-display text-4xl">
                {money(price)}
              </motion.p>
            </div>
            <SneakerArt colors={toArt(colors)} className="w-24" />
          </div>
          <Button
            variant="accent"
            size="lg"
            className="mt-4 w-full"
            onClick={() => {
              addToCart({ id: `custom-${Object.values(colors).join('')}-${initials}`, name: 'Court 02 Custom', price, colors: toArt(colors), options: { size: `EU ${size}`, initials } })
              toast('Saved to your bag. We start building on checkout.', 'success')
            }}
          >
            Add to bag
          </Button>
        </div>
      </aside>
    </div>
  )
}
