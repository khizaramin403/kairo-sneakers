import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import ShoeCard from '../components/ShoeCard'
import { Chips, RangeSlider, Select } from '../components/ui/Controls'
import { Drawer } from '../components/ui/Overlays'
import { CATS, SIZES, shoes } from '../data/shoes'
import { money } from '../context/AppContext'

const SORTS = [
  { value: 'new', label: 'Newest' },
  { value: 'low', label: 'Price: low to high' },
  { value: 'high', label: 'Price: high to low' },
]
const COLORS = [
  ['White', '#f3f2ee', ['court-sand', 'court-gum', 'court-blush', 'runner-prism']],
  ['Grey', '#8a8f98', ['runner-cloud']],
  ['Brown', '#b9783f', ['weave-tan', 'court-sand', 'court-gum']],
  ['Green', '#6e6a3f', ['suede-olive', 'knit-mint']],
  ['Pink', '#f2c9b8', ['court-blush']],
  ['Multi', 'conic-gradient(#d7263d, #6b4cff, #9fd8c8, #ffd23f, #d7263d)', ['runner-prism']],
]

function Filters({ f, set }) {
  return (
    <div className="space-y-8">
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Size (EU)</p>
        <div className="grid grid-cols-5 gap-1.5">
          {SIZES.map((s) => (
            <button key={s} onClick={() => set({ size: f.size === s ? null : s })} className={`h-10 rounded-xl border text-sm transition ${f.size === s ? 'border-ink-950 bg-ink-950 text-paper-50' : 'border-ink-900/15 hover:border-ink-900/40'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Colour</p>
        <div className="flex flex-wrap gap-2">
          {COLORS.map(([n, c]) => (
            <button key={n} onClick={() => set({ color: f.color === n ? null : n })} aria-label={n} title={n} className={`size-8 rounded-full border border-ink-900/15 transition ${f.color === n ? 'ring-2 ring-ink-950 ring-offset-2 ring-offset-paper-50' : ''}`} style={{ background: c }} />
          ))}
        </div>
      </div>
      <div>
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Price</p>
        <RangeSlider min={100} max={200} step={10} value={f.price} onChange={(v) => set({ price: v })} format={money} />
      </div>
    </div>
  )
}

const hasColor = (s, name) => COLORS.find((x) => x[0] === name)[2].includes(s.id)

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat')
  const [f, setF] = useState({ size: null, color: null, price: [100, 200], sort: 'new', q: '' })
  const [drawer, setDrawer] = useState(false)
    const set = (p) => setF((x) => ({ ...x, ...p }))
  const list = useMemo(() => {
    const t = f.q.toLowerCase()
    const r = shoes.filter(
      (s) =>
        (!cat || s.cat === cat) &&
        (!f.size || !s.sold.includes(f.size)) &&
        (!f.color || hasColor(s, f.color)) &&
        s.price >= f.price[0] &&
        s.price <= f.price[1] &&
        `${s.name} ${s.colorway}`.toLowerCase().includes(t),
    )
    if (f.sort === 'low') r.sort((a, b) => a.price - b.price)
    if (f.sort === 'high') r.sort((a, b) => b.price - a.price)
    if (f.sort === 'new') r.sort((a, b) => !!b.isNew - !!a.isNew)
    return r
  }, [cat, f])
  const active = (f.size ? 1 : 0) + (f.color ? 1 : 0) + (f.price[0] > 100 || f.price[1] < 200 ? 1 : 0)
  const reset = () => setF({ ...f, size: null, color: null, price: [100, 200], q: '' })

  return (
    <>
      <PageHeader eyebrow="Shop" title="All pairs">
        <div className="mt-8 flex flex-wrap gap-2">
          {[null, ...CATS].map((c) => (
            <button key={c || 'all'} onClick={() => setParams(c ? { cat: c } : {})} className={`rounded-full border px-5 py-2 text-sm font-medium transition ${cat === c ? 'border-ink-950 bg-ink-950 text-paper-50' : 'border-ink-900/15 hover:border-ink-900/40'}`}>
              {c || 'All'}
            </button>
          ))}
        </div>
      </PageHeader>
      <section className="container-x grid gap-10 pb-24 grid-cols-1 lg:grid-cols-[250px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <Filters f={f} set={set} />
            {active > 0 && (
              <button onClick={reset} className="mt-8 text-sm underline underline-offset-4">
                Clear filters
              </button>
            )}
          </div>
        </aside>
        <div>
          <div className="mb-8 flex flex-wrap items-center gap-2">
            <label className="relative min-w-0 flex-1 basis-48">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-500" />
              <input value={f.q} onChange={(e) => set({ q: e.target.value })} placeholder="Search" className="field !rounded-full !py-3 !pl-11" aria-label="Search sneakers" />
            </label>
            <button onClick={() => setDrawer(true)} className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-900/15 px-4 text-sm lg:hidden">
              <SlidersHorizontal size={15} /> Filters {active > 0 && <span className="grid size-5 place-items-center rounded-full bg-accent text-[10px] text-white">{active}</span>}
            </button>
            <Select value={f.sort} onChange={(v) => set({ sort: v })} options={SORTS} className="w-48" />
          </div>
          <p className="mb-4 text-sm text-ink-500">{list.length} {list.length === 1 ? "result" : "results"}</p>
          <motion.div layout className="grid grid-cols-2 gap-x-4 gap-y-10 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((s) => (
                <motion.div key={s.id} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}>
                  <ShoeCard s={s} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
          {!list.length && (
            <div className="py-24 text-center">
              <p className="h-display text-4xl">No pairs match</p>
              <button onClick={reset} className="mt-4 text-sm underline underline-offset-4">
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
      <Drawer open={drawer} onClose={() => setDrawer(false)} className="flex flex-col">
        <div className="flex items-center justify-between border-b border-ink-900/10 p-6">
          <h2 className="h-display text-3xl">Filters</h2>
          <button onClick={() => setDrawer(false)} aria-label="Close filters" className="grid size-10 place-items-center rounded-full bg-ink-900/5">
            <X size={18} />
          </button>
        </div>
        <div className="flex-1 overflow-auto p-6">
          <Filters f={f} set={set} />
        </div>
        <div className="flex gap-3 border-t border-ink-900/10 p-6">
          <button onClick={reset} className="h-12 flex-1 rounded-full border border-ink-900/15 text-sm">
            Clear
          </button>
          <button onClick={() => setDrawer(false)} className="h-12 flex-1 rounded-full bg-ink-950 text-sm text-paper-50">
            Show {list.length}
          </button>
        </div>
      </Drawer>
    </>
  )
}
