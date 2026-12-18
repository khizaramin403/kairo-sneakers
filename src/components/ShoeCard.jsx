import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { Photo } from './Photo'
import { money, useApp } from '../context/AppContext'

export default function ShoeCard({ s, quickAdd = true }) {
  const { addToCart, favorites, toggleFavorite } = useApp()
  const fav = favorites.includes(s.id)
  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[24px]">
        <Link to={`/shoe/${s.id}`} aria-label={`${s.name} ${s.colorway}`} className="absolute inset-0">
          <Photo id={s.img} alt={`${s.name} ${s.colorway}`} className="absolute inset-0" imgClassName="transition duration-[1.2s] ease-[var(--ease-out)] group-hover:scale-[1.06]" sizes="(min-width:1280px) 25vw, 50vw" />
          {s.gallery[0] && <Photo id={s.gallery[0]} alt="" className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100" sizes="(min-width:1280px) 25vw, 50vw" />}
        </Link>
        {s.isNew && <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-paper-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide">New</span>}
        <button onClick={() => toggleFavorite(s.id)} aria-label={fav ? 'Remove from wishlist' : 'Save to wishlist'} aria-pressed={fav} className="absolute right-3 top-3 grid size-10 place-items-center rounded-full bg-paper-50/90 backdrop-blur transition hover:scale-110">
          <Heart size={16} className={fav ? 'fill-accent text-accent' : ''} />
        </button>
        {quickAdd && (
          <button
            onClick={() => addToCart({ id: s.id, name: `${s.name} ${s.colorway}`, price: s.price, img: s.img, colors: s.colors, options: { size: 'EU 42' } })}
            className="absolute inset-x-3 bottom-3 hidden h-11 translate-y-2 items-center justify-center rounded-full bg-ink-950 text-sm font-medium text-paper-50 opacity-0 transition hover:bg-accent focus-visible:translate-y-0 focus-visible:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 sm:flex"
          >
            Quick add · EU 42
          </button>
        )}
      </div>
      <Link to={`/shoe/${s.id}`} className="mt-3 flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold">
            {s.name} <span className="font-normal text-ink-600">{s.colorway}</span>
          </p>
          <p className="text-sm text-ink-500">{s.cat}</p>
        </div>
        <p className="font-semibold">{money(s.price)}</p>
      </Link>
    </article>
  )
}
