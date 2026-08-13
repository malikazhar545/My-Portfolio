import { site } from '../data/site'
import { Glow, Orbit, StarField } from './Celestial'
import { Button, Eyebrow, Section } from './ui'

export default function CTASection() {
  return (
    <Section className="bg-white py-20 lg:py-28">
      <div
        className="relative overflow-hidden rounded-[32px] px-6 py-16 text-center sm:px-12 lg:py-24"
        style={{
          background:
            'radial-gradient(circle at 50% 22%, rgba(255,255,255,.96) 0%, rgba(223,245,255,.9) 26%, rgba(120,203,245,.9) 58%, rgba(31,168,224,.97) 88%, rgba(14,134,190,1) 100%)',
        }}
      >
        <StarField count={22} seed={303} tone="light" avoid={[18, 78]} />
        <Orbit className="-right-40 -bottom-52 h-[520px] w-[520px]" stroke="#FFFFFF" opacity={0.28} />
        <Glow className="top-[8%] left-1/2 -translate-x-1/2" color="rgba(255,255,255,.55)" blur={120} size={360} />

        <div className="relative mx-auto max-w-[760px]">
          <div className="flex justify-center">
            <Eyebrow tone="navy">Start a conversation</Eyebrow>
          </div>
          <h2 className="mt-5 text-balance text-[32px] leading-[1.06] font-extrabold text-[#0A1B3D] sm:text-[44px] lg:text-[54px]">
            Need a designer who can connect UI, web, and brand visuals?
          </h2>
          <p className="mx-auto mt-6 max-w-[600px] text-[17px] leading-[1.65] text-[#0A1B3D]/80">
            Let&apos;s build a digital experience that looks professional, communicates clearly,
            and feels consistent across every screen.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button to="/contact">Discuss your project</Button>
            <Button href={site.resume} download variant="white">
              Download resume
            </Button>
          </div>
        </div>
      </div>
    </Section>
  )
}
