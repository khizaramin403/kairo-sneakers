import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, Search, SlidersHorizontal, X } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import SneakerArt from '../components/SneakerArt'
import { Chips, RangeSlider, Select } from '../components/ui/Controls'
import { Drawer } from '../components/ui/Overlays'
import { CATS, SIZES, shoes } from '../data/shoes'
import { money, useApp } from '../context/AppContext'

const SORTS = [
  { value: 'new', label: 'Newest' },
  { value: 'low', label: 'Price: low to high' },
  { value: 'high', label: 'Price: high to low' },
]
const COLORS = [
  ['Black', '#0d0d0d'],
  ['White', '#f3f2ee'],
  ['Orange', '#ff5a1f'],
  ['Blue', '#2f5bff'],
  ['Green', '#1f6f50'],
  ['Purple', '#6b4cff'],
  ['Red', '#d7263d'],
  ['Sand', '#e8d5b5'],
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
        <RangeSlider min={120} max={240} step={10} value={f.price} onChange={(v) => set({ price: v })} format={money} />
      </div>
    </div>
  )
}

const hasColor = (s, name) => {
  const c = COLORS.find((x) => x[0] === name)[1].toLowerCase()
  return Object.values(s.colors).some((v) => v.toLowerCase() === c)
}

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat')
  const [f, setF] = useState({ size: null, color: null, price: [120, 240], sort: 'new', q: '' })
  const [drawer, setDrawer] = useState(false)
  const { favorites, toggleFavorite } = useApp()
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
  const active = (f.size ? 1 : 0) + (f.color ? 1 : 0) + (f.price[0] > 120 || f.price[1] < 240 ? 1 : 0)
  const reset = () => setF({ ...f, size: null, color: null, price: [120, 240], q: '' })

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
      <section className="container-x grid gap-10 pb-24 lg:grid-cols-[250px_1fr]">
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
          <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((s) => (
                <motion.article key={s.id} layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} className="group relative overflow-hidden rounded-[28px] bg-paper-100 p-5">
                  <Link to={`/shoe/${s.id}`} className="block">
                    <div className="absolute inset-x-0 top-1/4 h-1/2 opacity-0 transition duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(50% 50% at 50% 50%, ${s.colors.stripe}55, transparent)` }} />
                    <SneakerArt colors={s.colors} className="relative my-6 w-full transition duration-700 ease-[var(--ease-out)] group-hover:-translate-y-3 group-hover:-rotate-6" />
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="h-display text-3xl">{s.name}</p>
                        <p className="text-sm text-ink-600">
                          {s.colorway} · {s.cat}
                        </p>
                      </div>
                      <p className="font-semibold">{money(s.price)}</p>
                    </div>
                  </Link>
                  {s.isNew && <span className="absolute left-5 top-5 rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-white">New</span>}
                  <button onClick={() => toggleFavorite(s.id)} aria-label="Save" className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-white/80 transition hover:scale-110">
                    <Heart size={16} className={favorites.includes(s.id) ? 'fill-accent text-accent' : ''} />
                  </button>
                </motion.article>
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
