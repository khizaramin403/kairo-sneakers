import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Bell, Shuffle } from 'lucide-react'
import { ExplodeScene, HeroScene, ViewerScene } from '../components/three/Scenes'
import SneakerArt from '../components/SneakerArt'
import Countdown from '../components/Countdown'
import { Button } from '../components/ui/Controls'
import { Magnetic, Reveal, TiltCard, VelocityMarquee } from '../components/ui/Motion'
import { PALETTE, PH, drops, img, shoes, tech } from '../data/shoes'
import { money, useApp } from '../context/AppContext'

const ease = [0.22, 1, 0.36, 1]
const heroWays = [shoes[1], shoes[0], shoes[2], shoes[5]]

function Hero() {
  const ref = useRef(null)
  const [way, setWay] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const bigX = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])
  const fade = useTransform(scrollYProgress, [0, 0.4], [1, 0])
  const fade2 = useTransform(scrollYProgress, [0.55, 0.8], [0, 1])
  const w = heroWays[way]
  return (
    <section ref={ref} className="relative h-[240vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <AnimatePresence>
          <motion.div key={w.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="absolute inset-0" style={{ background: `radial-gradient(45% 50% at 55% 55%, ${w.colors.toe}30, transparent)` }} />
        </AnimatePresence>
        <motion.p style={{ x: bigX }} className="h-display pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap pl-[4vw] text-[34vw] text-ink-950/[0.05] md:text-[26vw]">
          Runner 01 Runner 01
        </motion.p>
        <HeroScene colors={w.colors} progress={scrollYProgress} />
        <motion.div style={{ opacity: fade }} className="container-x pointer-events-none relative flex h-full flex-col justify-between pb-8 pt-28">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-paper-50">
                <span className="size-1.5 animate-pulse rounded-full bg-accent" /> New drop
              </p>
              <h1 className="h-display mt-4 text-[22vw] md:text-[150px]">
                Run <span className="text-accent">loud.</span>
              </h1>
            </div>
            <p className="mt-4 hidden max-w-[220px] text-right text-sm text-ink-600 md:block">Built in 3D. Made to order. Shipped in 48h.</p>
          </div>
          <div className="pointer-events-auto flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">
                {w.name} · {w.colorway}
              </p>
              <div className="mt-3 flex gap-2">
                {heroWays.map((x, i) => (
                  <button key={x.id} onClick={() => setWay(i)} aria-label={x.colorway} className={`size-9 rounded-full border-2 transition ${way === i ? 'scale-110 border-ink-950' : 'border-transparent'}`} style={{ background: `conic-gradient(${x.colors.base} 0 50%, ${x.colors.stripe} 0 75%, ${x.colors.toe} 0)` }} />
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Magnetic>
                <Button to={`/shoe/${w.id}`} variant="primary" icon={<ArrowRight size={16} />}>
                  Shop {money(w.price)}
                </Button>
              </Magnetic>
              <Button to="/customize" variant="outline" className="max-sm:hidden">
                Customize
              </Button>
            </div>
          </div>
        </motion.div>
        <motion.div style={{ opacity: fade2 }} className="container-x pointer-events-none absolute inset-x-0 bottom-10 flex justify-between gap-6">
          {[
            ['212g', 'Weight'],
            ['8mm', 'Drop'],
            ['42%', 'Energy return'],
          ].map(([v, l]) => (
            <div key={l}>
              <p className="h-display text-5xl sm:text-7xl">{v}</p>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-500">{l}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function Tech() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const explode = useTransform(scrollYProgress, [0.08, 0.55], [0, 1])
  return (
    <section ref={ref} className="relative h-[280vh] bg-ink-950 text-paper-50">
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_55%,rgba(255,90,31,.22),transparent)]" />
        <ExplodeScene colors={shoes[0].colors} progress={explode} />
        <div className="container-x pointer-events-none relative flex h-full flex-col justify-between py-24">
          <h2 className="h-display text-6xl sm:text-8xl">
            Five layers.
            <br />
            <span className="text-accent">Zero waste.</span>
          </h2>
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
            {tech.map(([n, t, d], i) => (
              <TechLabel key={n} i={i} n={n} t={t} d={d} progress={explode} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function TechLabel({ n, t, d, i, progress }) {
  const o = useTransform(progress, [0.15 + i * 0.17, 0.3 + i * 0.17], [0, 1])
  const y = useTransform(progress, [0.15 + i * 0.17, 0.3 + i * 0.17], [20, 0])
  return (
    <motion.div style={{ opacity: o, y }} className="border-t border-white/15 pt-3">
      <p className="font-mono text-xs text-accent">{n}</p>
      <p className="h-display mt-1 text-2xl">{t}</p>
      <p className="text-xs text-paper-400">{d}</p>
    </motion.div>
  )
}

function NextDrop() {
  const d = drops[0]
  const s = shoes.find((x) => x.id === d.shoe)
  const { toast } = useApp()
  return (
    <section className="container-x py-24 sm:py-32">
      <div className="grid items-center gap-10 overflow-hidden rounded-[36px] bg-accent p-6 text-ink-950 sm:p-12 lg:grid-cols-2">
        <div>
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
        <motion.div initial={{ rotate: -18, x: 80, opacity: 0 }} whileInView={{ rotate: -10, x: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }}>
          <SneakerArt colors={s.colors} className="w-full drop-shadow-[0_40px_40px_rgba(0,0,0,.35)]" />
        </motion.div>
      </div>
    </section>
  )
}

function Featured() {
  const { addToCart } = useApp()
  return (
    <section className="pb-24 sm:pb-32">
      <div className="container-x flex flex-wrap items-end justify-between gap-6">
        <h2 className="h-display text-6xl sm:text-8xl">Fresh pairs</h2>
        <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-medium hover:text-accent">
          Shop all <ArrowRight size={15} />
        </Link>
      </div>
      <div className="container-x mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shoes.slice(0, 4).map((s, i) => (
          <Reveal key={s.id} delay={i * 0.06}>
            <TiltCard max={8} className="group relative overflow-hidden rounded-[28px] bg-paper-100 p-5">
              <Link to={`/shoe/${s.id}`} className="block">
                <div className="absolute inset-x-0 top-1/4 h-1/2 opacity-0 transition duration-500 group-hover:opacity-100" style={{ background: `radial-gradient(50% 50% at 50% 50%, ${s.colors.stripe}55, transparent)` }} />
                <div className="flex justify-between text-[11px] font-semibold uppercase tracking-wider">
                  <span>{s.cat}</span>
                  {s.isNew && <span className="rounded-full bg-ink-950 px-2 py-0.5 text-paper-50">New</span>}
                </div>
                <SneakerArt colors={s.colors} className="relative my-8 w-full transition duration-700 ease-[var(--ease-out)] group-hover:-translate-y-3 group-hover:-rotate-6" />
                <p className="h-display text-3xl">{s.name}</p>
                <p className="text-sm text-ink-600">{s.colorway}</p>
              </Link>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-semibold">{money(s.price)}</span>
                <button onClick={() => addToCart({ id: s.id, name: `${s.name} ${s.colorway}`, price: s.price, colors: s.colors, options: { size: 'EU 42' } })} className="rounded-full bg-ink-950 px-4 py-2 text-xs font-medium text-paper-50 transition hover:bg-accent">
                  Quick add · 42
                </button>
              </div>
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function CustomTeaser() {
  const [colors, setColors] = useState(shoes[1].colors)
  const shuffle = () => {
    const pick = () => PALETTE[Math.floor(Math.random() * PALETTE.length)]
    setColors({ base: pick(), toe: pick(), heel: pick(), stripe: pick(), sole: Math.random() > 0.3 ? '#f3f2ee' : pick(), laces: pick() })
  }
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 text-paper-50 sm:py-32">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">Customizer</p>
          <h2 className="h-display mt-3 text-6xl sm:text-8xl">
            Six zones.
            <br />
            Your rules.
          </h2>
          <p className="mt-6 max-w-sm text-paper-300">Pick every colour, add your initials, see it in 3D. We build it in 10 days.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/customize" variant="accent" icon={<ArrowUpRight size={16} />}>
              Start designing
            </Button>
            <button onClick={shuffle} className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-5 text-sm transition hover:border-white/50">
              <Shuffle size={15} /> Shuffle
            </button>
          </div>
        </div>
        <div className="relative h-[420px] sm:h-[520px]">
          <div className="absolute inset-0 rounded-[36px] bg-[radial-gradient(50%_50%_at_50%_55%,rgba(255,255,255,.09),transparent)]" />
          <ViewerScene colors={colors} autoRotate />
        </div>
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
        <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-[32px] bg-soft md:aspect-auto">
          <p className="h-display pointer-events-none absolute -bottom-4 left-4 text-[22vw] leading-none text-ink-950/10 md:text-[11vw]">Trail 03</p>
          <motion.div animate={{ y: [0, -16, 0], rotate: [-12, -8, -12] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="w-4/5">
            <SneakerArt colors={shoes[5].colors} className="w-full drop-shadow-[0_40px_30px_rgba(0,0,0,.25)]" />
          </motion.div>
        </div>
        <div className="flex flex-col justify-between gap-10 rounded-[32px] bg-ink-950 p-8 text-paper-50 sm:p-12">
          <p className="h-display text-5xl sm:text-7xl">
            Made for the <span className="text-accent">first mile</span> and the last.
          </p>
          <div className="flex items-end justify-between gap-6">
            <img src={img(PH.knit, 600)} alt="Knit sneaker upper" loading="lazy" className="aspect-square w-32 rounded-2xl object-cover sm:w-44" />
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
      <CustomTeaser />
      <Outro />
    </>
  )
}
