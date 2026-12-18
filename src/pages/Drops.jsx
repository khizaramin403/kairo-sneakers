import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bell, Check } from 'lucide-react'
import { PageHeader } from '../components/layout/Layout'
import { Photo, TiltPhoto } from '../components/Photo'
import Countdown from '../components/Countdown'
import { drops, shoes } from '../data/shoes'
import { money, useApp } from '../context/AppContext'

function Notify({ id }) {
  const { toast } = useApp()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(() => localStorage.getItem(`kairo:notify:${id}`))
  if (done)
    return (
      <p className="inline-flex h-12 items-center gap-2 rounded-full bg-soft px-5 text-sm font-medium text-ink-950">
        <Check size={16} /> We’ll email {done}
      </p>
    )
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        if (!/^\S+@\S+\.\S+$/.test(email)) return toast('Enter a valid email')
        localStorage.setItem(`kairo:notify:${id}`, email)
        setDone(email)
        toast('You’re on the list', 'success')
      }}
      className="flex max-w-md gap-2 rounded-full border border-current/20 p-1.5"
    >
      <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email for a reminder" aria-label="Email" className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:opacity-50" />
      <button className="inline-flex h-10 items-center gap-2 rounded-full bg-ink-950 px-4 text-sm text-paper-50">
        <Bell size={14} /> Notify
      </button>
    </form>
  )
}

export default function Drops() {
  return (
    <>
      <PageHeader eyebrow="Drops" title="Coming hot">
        <p className="mt-6 max-w-sm text-ink-600">Limited runs. Once they’re gone, they’re gone.</p>
      </PageHeader>
      <section className="container-x space-y-6 pb-24">
        {drops.map((d, i) => {
          const s = shoes.find((x) => x.id === d.shoe)
          const hot = i === 0
          return (
            <motion.article
              key={d.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[36px] p-6 sm:p-10 lg:grid-cols-[1.2fr_1fr] ${hot ? 'bg-ink-950 text-paper-50' : 'bg-paper-100'}`}
            >
              <div>
                <p className={`text-xs font-semibold uppercase tracking-[0.2em] ${hot ? 'text-accent' : 'text-ink-500'}`}>
                  {d.date.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })} · 18:00 · {d.qty} pairs · {money(s.price)}
                </p>
                <h2 className="h-display mt-3 text-5xl sm:text-7xl">{d.title}</h2>
                <div className="mt-8">
                  <Countdown date={d.date} size="text-5xl sm:text-7xl" dark={hot} />
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Notify id={d.id} />
                  <Link to={`/shoe/${s.id}`} className="text-sm underline underline-offset-4">
                    Preview in 3D
                  </Link>
                </div>
              </div>
              <TiltPhoto className="aspect-[4/3]" max={6}>
                <Photo id={s.img} alt={`${s.name} ${s.colorway}`} className="size-full rounded-[24px]" sizes="(min-width:1024px) 40vw, 90vw" />
              </TiltPhoto>
            </motion.article>
          )
        })}
      </section>
    </>
  )
}
