import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Bell, Shuffle } from 'lucide-react'
import { LAYERS, PHOTO_BG, RecolorShoe, ShoeStrata, ZONES } from '../components/RealShoe'
import { LiquidPhoto, PhotoRing } from '../components/three/PhotoScenes'
import { Photo, TiltPhoto } from '../components/Photo'
import ShoeCard from '../components/ShoeCard'
import Countdown from '../components/Countdown'
import { Button } from '../components/ui/Controls'
import { Magnetic, Reveal, VelocityMarquee } from '../components/ui/Motion'
import { PH, byId, drops, shoes } from '../data/shoes'
import { money, useApp } from '../context/AppContext'

const ease = [0.22, 1, 0.36, 1]
const heroWays = [shoes[0], shoes[1], shoes[4], shoes[3]]

function Hero() {
  const ref = useRef(null)
  const [way, setWay] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const w = heroWays[way]
  return (
    <section ref={ref} className="relative overflow-hidden pt-24 sm:pt-28">
      <div className="container-x grid items-end gap-6 grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <div className="relative z-10 pb-2 lg:pb-12">
          <p className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-paper-50">
            <span className="size-1.5 animate-pulse rounded-full bg-accent" /> New season
          </p>
          <h1 className="h-display mt-4 text-[22vw] sm:text-[16vw] lg:text-[9.5vw]">
            Run
            <br />
            <span className="text-accent">loud.</span>
          </h1>
          <p className="mt-5 max-w-xs text-ink-600">Hand-finished sneakers. Built to order. Shipped in 48h.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Magnetic>
              <Button to="/shop" variant="primary" icon={<ArrowRight size={16} />}>
                Shop now
              </Button>
            </Magnetic>
            <Button to="/customize" variant="outline">
              Design yours in 3D
            </Button>
          </div>
        </div>
        <motion.div style={{ y, scale }} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-paper-200 sm:aspect-[5/4] lg:aspect-[4/3.6]">
            <AnimatePresence mode="popLayout">
              <motion.div key={w.id} initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.9, ease }} className="absolute inset-0">
                <LiquidPhoto id={w.img} progress={scrollYProgress} className="absolute inset-0" />
              </motion.div>
            </AnimatePresence>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/45 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 text-white sm:inset-x-6 sm:bottom-6">
              <Link to={`/shoe/${w.id}`} className="group">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">{w.cat}</p>
                <p className="h-display text-3xl sm:text-4xl">
                  {w.name} <span className="text-white/70">{w.colorway}</span>
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-sm">
                  {money(w.price)} <ArrowUpRight size={14} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </p>
              </Link>
              <div className="flex gap-2" role="tablist" aria-label="Featured pairs">
                {heroWays.map((x, i) => (
                  <button key={x.id} role="tab" aria-selected={way === i} aria-label={`${x.name} ${x.colorway}`} onClick={() => setWay(i)} className={`relative size-12 overflow-hidden rounded-xl border-2 transition sm:size-14 ${way === i ? 'border-white' : 'border-white/0 opacity-70 hover:opacity-100'}`}>
                    <Photo id={x.img} alt="" w={200} sizes="56px" className="absolute inset-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="pointer-events-none absolute -top-3 right-4 hidden rounded-full bg-paper-50 px-3 py-1 text-[11px] font-medium text-ink-600 shadow lg:block">Hover the photo</p>
        </motion.div>
      </div>
      <div className="container-x mt-10 grid grid-cols-3 gap-4 border-t border-ink-900/10 py-6">
        {[
          ['212g', 'Weight'],
          ['48h', 'Dispatch'],
          ['30 days', 'Free returns'],
        ].map(([v, l]) => (
          <div key={l}>
            <p className="h-display text-3xl sm:text-5xl">{v}</p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-500">{l}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Tech() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const explode = useTransform(scrollYProgress, [0.1, 0.6], [0, 1])
  const headY = useTransform(scrollYProgress, [0, 1], [0, -80])
  return (
    <section ref={ref} className="relative h-[280vh] text-ink-950" style={{ background: PHOTO_BG }}>
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,rgba(255,255,255,.35),transparent)]" />
        <motion.div style={{ y: headY }} className="container-x relative z-10 pt-24 sm:pt-28">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Anatomy · scroll to take it apart</p>
          <h2 className="h-display mt-2 text-6xl sm:text-8xl">
            Four layers. <span className="text-accent">Zero glue.</span>
          </h2>
        </motion.div>
        <ShoeStrata progress={explode} className="relative flex flex-1 items-center justify-center lg:px-[8vw]" />
        <div className="container-x relative z-10 grid grid-cols-2 gap-x-6 gap-y-4 pb-10 md:hidden">
          {LAYERS.map((l, i) => (
            <TechLabel key={l.n} i={i} n={l.n} t={l.t} d={l.d} progress={explode} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TechLabel({ n, t, d, i, progress }) {
  const o = useTransform(progress, [0.15 + i * 0.17, 0.3 + i * 0.17], [0, 1])
  const y = useTransform(progress, [0.15 + i * 0.17, 0.3 + i * 0.17], [20, 0])
  return (
    <motion.div style={{ opacity: o, y }} className="border-t border-ink-950/20 pt-3">
      <p className="font-mono text-xs text-accent">{n}</p>
      <p className="h-display mt-1 text-2xl">{t}</p>
      <p className="text-xs text-ink-700">{d}</p>
    </motion.div>
  )
}

function NextDrop() {
  const d = drops[0]
  const s = byId(d.shoe)
  const { toast } = useApp()
  return (
    <section className="container-x py-24 sm:py-32">
      <div className="grid items-stretch gap-8 overflow-hidden rounded-[36px] bg-accent p-6 text-ink-950 sm:p-10 lg:grid-cols-2">
        <div className="flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em]">Next drop · {d.qty} pairs</p>
          <h2 className="h-display mt-3 text-5xl sm:text-7xl">{d.title}</h2>
          <div className="mt-8">
            <Countdown date={d.date} />
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="primary" icon={<Bell size={16} />} onClick={() => toast('We’ll ping you 10 minutes before', 'success')}>
              Notify me
            </Button>
            <Button to="/drops" variant="outline">
              All drops
            </Button>
          </div>
        </div>
        <motion.div initial={{ clipPath: 'inset(0 0 100% 0 round 24px)' }} whileInView={{ clipPath: 'inset(0 0 0% 0 round 24px)' }} viewport={{ once: true }} transition={{ duration: 1.2, ease }}>
          <TiltPhoto className="aspect-[4/3] lg:aspect-auto lg:h-full" max={6}>
            <Photo id={s.img} alt={`${s.name} ${s.colorway}`} className="size-full rounded-[24px]" sizes="(min-width:1024px) 45vw, 90vw" />
          </TiltPhoto>
        </motion.div>
      </div>
    </section>
  )
}

function Featured() {
  return (
    <section className="pb-24 sm:pb-32">
      <div className="container-x flex flex-wrap items-end justify-between gap-6">
        <h2 className="h-display text-6xl sm:text-8xl">Fresh pairs</h2>
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent">
          Shop all <ArrowRight size={15} />
        </Link>
      </div>
      <div className="container-x mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {shoes.slice(0, 4).map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <ShoeCard s={s} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Lookbook() {
  const ref = useRef(null)
  const nav = useNavigate()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const items = shoes.map((s) => ({ key: s.id, img: s.img, id: s.id }))
  return (
    <section ref={ref} className="relative overflow-hidden bg-ink-950 py-20 text-paper-50 sm:py-28">
      <div className="container-x flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Lookbook</p>
          <h2 className="h-display mt-3 text-6xl sm:text-8xl">Spin the shelf</h2>
        </div>
        <p className="max-w-xs text-sm text-paper-300">Drag to spin. Tap a pair to open it.</p>
      </div>
      <PhotoRing items={items} progress={scrollYProgress} onSelect={(it) => nav(`/shoe/${it.id}`)} className="h-[460px] cursor-grab touch-pan-y active:cursor-grabbing sm:h-[560px]" />
    </section>
  )
}

const SWATCHES = ['#f3f2ee', '#0d0d0d', '#ff5a1f', '#c8f05a', '#2f5bff', '#e8d5b5', '#d7263d', '#1f6f50', '#f5c7d1', '#6b4cff', '#ffd23f', '#8a8f98']
const START = { upper: '#ffffff', collar: '#ffffff', sole: '#ffffff' }

function CustomTeaser() {
  const [colors, setColors] = useState({ upper: '#ff5a1f', collar: '#0d0d0d', sole: '#ffffff' })
  const [zone, setZone] = useState('upper')
  const pick = () => SWATCHES[Math.floor(Math.random() * SWATCHES.length)]
  const shuffle = () => setColors({ upper: pick(), collar: pick(), sole: Math.random() > 0.4 ? '#ffffff' : pick() })
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-x grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.25fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Customizer</p>
          <h2 className="h-display mt-3 text-6xl sm:text-8xl">
            Your colours.
            <br />
            Real leather.
          </h2>
          <p className="mt-6 max-w-sm text-ink-600">Tap a zone, pick a colour. What you see is the finished pair, not a render.</p>
          <div className="mt-6 flex gap-2" role="tablist" aria-label="Zone">
            {ZONES.map((z) => (
              <button key={z.key} role="tab" aria-selected={zone === z.key} onClick={() => setZone(z.key)} className={`h-10 rounded-full border px-4 text-sm transition ${zone === z.key ? 'border-ink-950 bg-ink-950 text-paper-50' : 'border-ink-900/15 hover:border-ink-900/50'}`}>
                {z.label}
              </button>
            ))}
          </div>
          <div className="mt-4 flex max-w-sm flex-wrap gap-2">
            {SWATCHES.map((c) => (
              <button key={c} onClick={() => setColors((o) => ({ ...o, [zone]: c === '#f3f2ee' ? '#ffffff' : c }))} aria-label={`Colour ${c}`} className="size-9 rounded-full border border-ink-900/15 shadow-inner transition hover:-translate-y-0.5 hover:scale-110" style={{ background: c }} />
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/customize" variant="accent" icon={<ArrowUpRight size={16} />}>
              Start designing
            </Button>
            <button onClick={shuffle} className="inline-flex h-12 items-center gap-2 rounded-full border border-ink-900/15 px-5 text-sm transition hover:border-ink-900/40 hover:bg-ink-950 hover:text-paper-50">
              <Shuffle size={15} /> Shuffle
            </button>
            <button onClick={() => setColors(START)} className="h-12 px-3 text-sm text-ink-600 underline-offset-4 transition hover:text-ink-950 hover:underline">
              Reset
            </button>
          </div>
        </div>
        <RecolorShoe colors={colors} active={zone} onPick={setZone} className="h-[360px] rounded-[36px] sm:h-[520px]" />
      </div>
    </section>
  )
}

function Outro() {
  return (
    <section className="relative overflow-hidden">
      <VelocityMarquee baseVelocity={-3} className="bg-accent py-5 text-ink-950">
        {['Free returns', 'Ships in 48h', 'Made to order', 'Carbon plate', 'Recycled knit'].map((t) => (
          <span key={t} className="h-display mx-6 inline-flex items-center gap-6 text-4xl sm:text-6xl">
            {t} <span className="text-2xl">✦</span>
          </span>
        ))}
      </VelocityMarquee>
      <div className="container-x grid gap-4 py-24 md:grid-cols-2">
        <Photo id={PH.trail} alt="Runners on a forest trail" className="aspect-[4/5] rounded-[32px] md:aspect-auto md:min-h-[520px]" sizes="(min-width:768px) 50vw, 100vw" />
        <div className="flex flex-col justify-between gap-10 rounded-[32px] bg-ink-950 p-8 text-paper-50 sm:p-12">
          <p className="h-display text-5xl sm:text-7xl">
            Made for the <span className="text-accent">first mile</span> and the last.
          </p>
          <div className="flex items-end justify-between gap-6">
            <Photo id={PH.run2} alt="Runner on a city street" w={600} sizes="176px" className="aspect-square w-32 rounded-2xl sm:w-44" />
            <Button to="/tech" variant="light" icon={<ArrowRight size={16} />}>
              The tech
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Tech />
      <NextDrop />
      <Featured />
      <Lookbook />
      <CustomTeaser />
      <Outro />
    </>
  )
}
