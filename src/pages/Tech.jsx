import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PageHeader } from '../components/layout/Layout'
import { ExplodeScene } from '../components/three/Scenes'
import { Button } from '../components/ui/Controls'
import { CountUp, Reveal } from '../components/ui/Motion'
import { shoes, tech } from '../data/shoes'

const bars = [
  ['Energy return', 82, 58],
  ['Weight (lower is better)', 64, 85],
  ['Grip on wet stone', 91, 66],
  ['Recycled content', 70, 12],
]

export default function Tech() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const explode = useTransform(scrollYProgress, [0.05, 0.6], [0, 1])
  return (
    <>
      <PageHeader eyebrow="Tech" title="Under the hood" italic={[2]} />
      <section ref={ref} className="relative h-[240vh] bg-ink-950 text-paper-50">
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(45%_45%_at_50%_55%,rgba(200,240,90,.16),transparent)]" />
          <ExplodeScene colors={shoes[5].colors} progress={explode} center />
          <p className="h-display pointer-events-none absolute bottom-10 left-0 right-0 text-center text-xs tracking-[0.3em] text-paper-400">Scroll to take it apart</p>
        </div>
      </section>
      <section className="container-x grid gap-4 py-24 sm:grid-cols-2 lg:grid-cols-4">
        {tech.map(([n, t, d], i) => (
          <Reveal key={n} delay={i * 0.06} className="rounded-[28px] bg-paper-100 p-6">
            <p className="font-mono text-sm text-accent">{n}</p>
            <p className="h-display mt-10 text-4xl">{t}</p>
            <p className="mt-2 text-sm text-ink-600">{d}</p>
          </Reveal>
        ))}
      </section>
      <section className="container-x grid gap-12 pb-24 grid-cols-1 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="h-display text-6xl sm:text-7xl">
            Runner 01 vs <span className="text-accent">the average runner</span>
          </h2>
          <p className="mt-4 text-sm text-ink-600">Lab scores out of 100, from our own tests.</p>
          <div className="mt-6 flex gap-5 text-sm">
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-6 rounded-full bg-ink-950" /> Runner 01
            </span>
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-6 rounded-full bg-paper-300" /> Category average
            </span>
          </div>
        </div>
        <div className="space-y-7">
          {bars.map(([l, a, b]) => (
            <div key={l}>
              <p className="mb-2 flex justify-between text-sm font-medium">
                {l}
                <span>
                  <CountUp to={a} /> vs {b}
                </span>
              </p>
              {[
                [a, 'bg-ink-950'],
                [b, 'bg-paper-300'],
              ].map(([v, c], k) => (
                <div key={k} className="mb-1 h-3 overflow-hidden rounded-full bg-paper-100">
                  <motion.div initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 1.2, delay: k * 0.1, ease: [0.22, 1, 0.36, 1] }} className={`h-full rounded-full ${c}`} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
      <section className="container-x pb-28 text-center">
        <Button to="/shop" variant="accent" size="lg">
          Feel the difference
        </Button>
      </section>
    </>
  )
}
