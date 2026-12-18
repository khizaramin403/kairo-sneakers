import { ShoeStrata } from '../components/RealShoe'
import { useMotionValue } from 'framer-motion'
import { Button } from '../components/ui/Controls'

export default function NotFound() {
  // the pair came apart: a 404 shown as a half-exploded shoe
  const lost = useMotionValue(0.55)
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden pt-20 text-center">
      <p className="h-display pointer-events-none absolute text-[48vw] leading-none text-ink-950/[0.06]">404</p>
      <div className="absolute inset-x-0 top-[8vh]">
        <ShoeStrata progress={lost} labels={false} boxClassName="relative mx-auto w-[150vw] max-w-[900px] sm:w-[90vw]" />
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
