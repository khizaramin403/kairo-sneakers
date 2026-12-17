import { ViewerScene } from '../components/three/Scenes'
import { Button } from '../components/ui/Controls'
import { shoes } from '../data/shoes'

export default function NotFound() {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden pt-20 text-center">
      <p className="h-display pointer-events-none absolute text-[48vw] leading-none text-ink-950/[0.06]">404</p>
      <div className="absolute inset-0">
        <ViewerScene colors={shoes[6].colors} autoRotate />
      </div>
      <div className="pointer-events-none relative mt-[50vh]">
        <p className="h-display text-5xl">Wrong turn.</p>
        <Button to="/shop" variant="primary" className="pointer-events-auto mt-5">
          Back to the shop
        </Button>
      </div>
    </section>
  )
}
