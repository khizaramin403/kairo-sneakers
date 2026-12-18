import { Photo } from './Photo'
import SneakerArt from './SneakerArt'

/** Bag/checkout thumbnail: real photo for catalogue pairs, generated art for custom designs */
export default function ItemThumb({ item, className = 'size-20' }) {
  if (item.img) return <Photo id={item.img} alt="" w={240} sizes="80px" className={`shrink-0 rounded-2xl ${className}`} />
  return (
    <div className={`grid shrink-0 place-items-center rounded-2xl bg-paper-100 ${className}`}>
      <SneakerArt colors={item.colors} className="w-[88%]" />
    </div>
  )
}
