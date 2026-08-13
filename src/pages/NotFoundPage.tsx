import { Glow, Orbit, StarField } from '../components/Celestial'
import { Button, Eyebrow } from '../components/ui'

export default function NotFoundPage() {
  return (
    <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-[#EAF6FC] pt-[76px]">
      <StarField count={22} seed={404} tone="light" avoid={[24, 76]} />
      <Orbit className="top-[-10%] left-[-14%] h-[680px] w-[680px]" stroke="#0A1B3D" opacity={0.16} />
      <Glow className="top-[20%] right-[10%]" color="rgba(31,168,224,.3)" blur={90} size={360} />

      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[36vw] leading-none font-extrabold text-[#0A1B3D]/[0.055]"
      >
        404
      </span>

      <div className="relative mx-auto w-full max-w-[1200px] px-6 py-20 md:px-10 xl:px-0">
        <div className="max-w-[620px]">
          <Eyebrow>404</Eyebrow>
          <h1 className="mt-6 text-balance text-[38px] leading-[1.05] font-bold text-[#0A1B3D] sm:text-[52px] lg:text-[64px]">
            This page is not part of the design system.
          </h1>
          <p className="mt-6 max-w-[48ch] text-[18px] leading-[1.68] text-[#4A5A70]">
            Return to the portfolio and continue exploring the selected work.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/">Go home</Button>
            <Button to="/projects" variant="outline">
              View projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
