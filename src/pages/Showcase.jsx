import { ShowcaseScene } from '../components/three/Scenes'
import SneakerArt from '../components/SneakerArt'
import { shoes } from '../data/shoes'

/* 1600×1000 portfolio thumbnail */
export default function Showcase() {
  return (
    <div className="fixed inset-0 z-[200] overflow-hidden bg-paper-50 text-ink-950">
      <div className="absolute inset-0 bg-[radial-gradient(40%_50%_at_60%_55%,rgba(255,90,31,.22),transparent)]" />
      <p className="h-display absolute -left-6 top-1/2 -translate-y-1/2 whitespace-nowrap text-[420px] leading-none text-ink-950/[0.05]">KAIRO</p>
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
        <h1 className="h-display mt-5 whitespace-nowrap text-[150px]">
          Run <span className="text-accent">loud.</span>
        </h1>
        <p className="mt-3 text-lg text-ink-600">Customizer · Exploded view · Drops · Checkout</p>
      </div>
      <div className="absolute -right-16 top-0 h-[820px] w-[1150px]">
        <ShowcaseScene colors={shoes[1].colors} />
      </div>
      <div className="absolute bottom-14 right-16 flex gap-3">
        {[shoes[0], shoes[2], shoes[5], shoes[6]].map((s) => (
          <div key={s.id} className="w-36 rounded-2xl bg-white/70 p-3 shadow-sm backdrop-blur">
            <SneakerArt colors={s.colors} className="w-full" />
            <p className="mt-1 text-xs font-semibold">{s.colorway}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
