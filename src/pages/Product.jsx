import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, animate, motion, useAnimationControls, useMotionValue } from 'framer-motion'
import { ArrowLeft, Box, Heart, Layers, Move3d, Palette, Ruler, Truck } from 'lucide-react'
import { PHOTO_BG, ShoeStrata } from '../components/RealShoe'
import { Photo } from '../components/Photo'
import ShoeCard from '../components/ShoeCard'
import { Accordion, Button } from '../components/ui/Controls'
import { Modal } from '../components/ui/Overlays'
import { Reveal } from '../components/ui/Motion'
import { SIZES, shoes } from '../data/shoes'
import { money, useApp } from '../context/AppContext'
import NotFound from './NotFound'

const GUIDE = SIZES.map((eu) => [eu, eu - 33, eu - 32.5, (eu * 0.667 - 0.7).toFixed(1)])

export default function Product() {
  const { id } = useParams()
  return <ProductView key={id} id={id} />
}

function ProductView({ id }) {
  const s = shoes.find((x) => x.id === id)
  const nav = useNavigate()
  const { addToCart, favorites, toggleFavorite } = useApp()
  const [size, setSize] = useState(null)
  const [err, setErr] = useState(false)
  const [exploded, setExploded] = useState(false)
  const strata = useMotionValue(0)
  useEffect(() => {
    const c = animate(strata, exploded ? 1 : 0, { duration: 1.1, ease: [0.22, 1, 0.36, 1] })
    return () => c.stop()
  }, [exploded, strata])
  const [guide, setGuide] = useState(false)
  const [media, setMedia] = useState(s?.img)
  const [lens, setLens] = useState({ on: false, x: 50, y: 50 })
  const shake = useAnimationControls()
  if (!s) return <NotFound />
  const ways = shoes.filter((x) => x.name === s.name)
  const photos = [s.img, ...s.gallery]

  const add = () => {
    if (!size) {
      setErr(true)
      shake.start({ x: [0, -8, 8, -6, 6, 0], transition: { duration: 0.4 } })
      return
    }
    addToCart({ id: s.id, name: `${s.name} ${s.colorway}`, price: s.price, img: s.img, colors: s.colors, options: { size: `EU ${size}` } })
  }

  return (
    <div className="pt-24">
      <div className="container-x">
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-ink-600 hover:text-accent">
          <ArrowLeft size={15} /> Shop
        </Link>
      </div>
      <section className="container-x mt-6 grid gap-10 grid-cols-1 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative lg:sticky lg:top-24 lg:self-start">
          <div
            className={`relative aspect-[4/5] overflow-hidden rounded-[32px] bg-paper-100 sm:aspect-[5/4] lg:aspect-auto lg:h-[calc(100vh-13rem)] ${media === '3d' ? '' : 'cursor-zoom-in'}`}
            onPointerMove={(e) => {
              if (media === '3d') return
              const r = e.currentTarget.getBoundingClientRect()
              setLens({ on: true, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
            }}
            onPointerLeave={() => setLens((l) => ({ ...l, on: false }))}
          >
            {media === '3d' ? (
              <>
                <div className="absolute inset-0" style={{ background: PHOTO_BG }} />
                <ShoeStrata progress={strata} labels={false} className="absolute inset-0" boxClassName="absolute left-[44%] top-1/2 w-[140%] -translate-x-1/2 -translate-y-[48%]" />
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  <span className="pointer-events-none inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs backdrop-blur">
                    <Move3d size={14} /> Move to tilt · Anatomy of every Kairo
                  </span>
                  <button onClick={() => setExploded(!exploded)} aria-pressed={exploded} className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium backdrop-blur transition ${exploded ? 'bg-ink-950 text-paper-50' : 'bg-white/80 hover:bg-white'}`}>
                    <Layers size={14} /> {exploded ? 'Assemble' : 'Explode'}
                  </button>
                </div>
              </>
            ) : (
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div key={media} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0">
                  <Photo
                    id={media}
                    alt={`${s.name} ${s.colorway}`}
                    eager
                    w={1600}
                    sizes="(min-width:1024px) 60vw, 100vw"
                    className="absolute inset-0"
                    imgClassName="transition-transform duration-300 ease-out"
                    imgStyle={{ transformOrigin: `${lens.x}% ${lens.y}%`, transform: `scale(${lens.on ? 1.9 : 1})` }}
                  />
                </motion.div>
              </AnimatePresence>
            )}
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto [scrollbar-width:none]" role="tablist" aria-label="Product media">
            {photos.map((id, i) => (
              <button key={id} role="tab" aria-selected={media === id} aria-label={`Photo ${i + 1}`} onClick={() => setMedia(id)} className={`relative size-20 shrink-0 overflow-hidden rounded-2xl border-2 transition ${media === id ? 'border-ink-950' : 'border-transparent opacity-70 hover:opacity-100'}`}>
                <Photo id={id} alt="" w={200} sizes="80px" className="absolute inset-0" />
              </button>
            ))}
            <button role="tab" aria-selected={media === '3d'} onClick={() => setMedia('3d')} className={`grid size-20 shrink-0 place-items-center rounded-2xl border-2 bg-ink-950 text-paper-50 transition ${media === '3d' ? 'border-accent' : 'border-transparent hover:border-ink-950'}`}>
              <span className="flex flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-wider">
                <Layers size={18} /> Layers
              </span>
            </button>
          </div>
        </div>

        <div className="pb-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              {s.cat} {s.isNew && '· New'}
            </p>
            <h1 className="h-display mt-3 text-7xl sm:text-8xl">{s.name}</h1>
            <p className="mt-2 text-lg text-ink-600">{s.colorway}</p>
            <p className="mt-4 text-3xl font-semibold">{money(s.price)}</p>
          </motion.div>

          <div className="mt-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">Colourways</p>
            <div className="flex gap-2">
              {ways.map((w) => (
                <button key={w.id} onClick={() => nav(`/shoe/${w.id}`)} aria-label={w.colorway} title={w.colorway} className={`relative size-20 overflow-hidden rounded-2xl border-2 transition ${w.id === s.id ? 'border-ink-950' : 'border-transparent opacity-80 hover:opacity-100'}`}>
                  <Photo id={w.img} alt="" w={200} sizes="80px" className="absolute inset-0" />
                </button>
              ))}
            </div>
          </div>

          <motion.div animate={shake} className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${err && !size ? 'text-accent' : 'text-ink-500'}`}>{err && !size ? 'Pick a size' : 'Size (EU)'}</p>
              <button onClick={() => setGuide(true)} className="inline-flex items-center gap-1.5 text-xs underline underline-offset-4">
                <Ruler size={13} /> Size guide
              </button>
            </div>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-9 lg:grid-cols-5 xl:grid-cols-9">
              {SIZES.map((z) => {
                const out = s.sold.includes(z)
                return (
                  <button
                    key={z}
                    disabled={out}
                    onClick={() => setSize(z)}
                    aria-pressed={size === z}
                    className={`relative h-12 overflow-hidden rounded-xl border text-sm font-medium transition ${size === z ? 'border-ink-950 bg-ink-950 text-paper-50' : out ? 'cursor-not-allowed border-ink-900/10 text-ink-900/25' : 'border-ink-900/15 hover:border-ink-950'}`}
                  >
                    {z}
                    {out && <span className="absolute left-1/2 top-1/2 h-px w-[140%] -translate-x-1/2 -translate-y-1/2 -rotate-[24deg] bg-ink-900/20" />}
                  </button>
                )
              })}
            </div>
          </motion.div>

          <div className="mt-6 flex gap-3">
            <Button variant="primary" size="lg" className="flex-1" onClick={add}>
              Add to bag{size ? ` · EU ${size}` : ''}
            </Button>
            <button onClick={() => toggleFavorite(s.id)} aria-label="Save to wishlist" className="grid size-14 place-items-center rounded-full border border-ink-900/15 transition hover:border-accent">
              <Heart size={18} className={favorites.includes(s.id) ? 'fill-accent text-accent' : ''} />
            </button>
          </div>
          <Link to={`/customize?from=${s.id}`} className="mt-3 flex h-12 items-center justify-center gap-2 rounded-full bg-paper-100 text-sm font-medium transition hover:bg-paper-200">
            <Palette size={16} /> Customize this pair
          </Link>
          <p className="mt-4 flex items-center gap-2 text-xs text-ink-500">
            <Truck size={14} /> Ships in 48h · free returns for 30 days
          </p>
          <div className="mt-8">
            <Accordion
              items={[
                { q: 'Details', a: 'Recycled knit upper, Pulse foam midsole, full-length carbon plate, grip rubber outsole. 212g in EU 42.' },
                { q: 'Fit', a: 'True to size. Between sizes? Go half up for running.' },
                { q: 'Care', a: 'Hand wash cold, air dry. Laces are machine washable.' },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <h2 className="h-display text-6xl">Also fresh</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
          {shoes
            .filter((x) => x.id !== s.id)
            .slice(0, 4)
            .map((x, i) => (
              <Reveal key={x.id} delay={i * 0.05}>
                <ShoeCard s={x} quickAdd={false} />
              </Reveal>
            ))}
        </div>
      </section>

      <Modal open={guide} onClose={() => setGuide(false)} className="max-w-lg p-7">
        <h2 className="h-display text-4xl">Size guide</h2>
        <table className="mt-5 w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wider text-ink-500">
              <th className="py-2">EU</th>
              <th>UK</th>
              <th>US</th>
              <th>CM</th>
            </tr>
          </thead>
          <tbody>
            {GUIDE.map(([eu, uk, us, cm]) => (
              <tr key={eu} className="border-t border-ink-900/10">
                <td className="py-2 font-semibold">{eu}</td>
                <td>{uk}</td>
                <td>{us}</td>
                <td>{cm}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Modal>
    </div>
  )
}
