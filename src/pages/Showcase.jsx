import { ShowcaseScene } from '../components/three/Scenes'
import { img, shoes } from '../data/shoes'

/* 1600×1000 portfolio thumbnail */
export default function Showcase() {
  return (
    <div className="fixed inset-0 z-[200] overflow-hidden bg-paper-50 text-ink-950">
      <div className="absolute left-16 top-14 flex items-center gap-2">
        <svg viewBox="0 0 32 32" className="size-9">
          <rect width="32" height="32" rx="8" fill="#0d0d0d" />
          <path d="M10 7v18M10 17l11-10M14 14l8 11" stroke="#ff5a1f" strokeWidth="3.6" fill="none" />
        </svg>
        <span className="font-display text-4xl uppercase">Kairo</span>
      </div>
      <div className="absolute bottom-16 left-16 z-10">
        <p className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-paper-50">
          <span className="size-1.5 rounded-full bg-accent" /> 3D sneaker store
        </p>
        <h1 className="h-display mt-5 text-[170px]">
          Run
          <br />
          <span className="text-accent">loud.</span>
        </h1>
        <p className="mt-3 text-lg text-ink-600">Real product shots · 3D customizer · Drops · Checkout</p>
      </div>
      <img src={img(shoes[0].img, 1600)} alt="" className="absolute right-12 top-12 h-[560px] w-[860px] rounded-[36px] object-cover" />
      <div className="absolute bottom-12 right-12 flex gap-4">
        {[shoes[1], shoes[4], shoes[3]].map((s) => (
          <img key={s.id} src={img(s.img, 500)} alt="" className="h-[240px] w-[200px] rounded-3xl object-cover" />
        ))}
        <div className="relative h-[240px] w-[200px] overflow-hidden rounded-3xl bg-ink-950">
          <ShowcaseScene colors={{ base: '#1a1a1a', toe: '#0d0d0d', heel: '#c8f05a', stripe: '#c8f05a', sole: '#f3f2ee', laces: '#c8f05a' }} />
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2 py-0.5 text-[11px] font-bold uppercase text-white">3D</span>
        </div>
      </div>
    </div>
  )
}
