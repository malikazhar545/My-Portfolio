import { Button, Eyebrow, Section } from './ui'

export default function FounderSection() {
  return (
    <Section id="vynuro" className="scroll-mt-20 border-y border-line bg-surface py-16 lg:py-24">
      <div className="glass-surface grid overflow-hidden rounded-[1.5rem] md:grid-cols-[1.15fr_.85fr]">
        <div className="p-6 sm:p-10 lg:p-14">
          <Eyebrow>Founder · Vynuro</Eyebrow>
          <h2 className="mt-5 text-[clamp(2.55rem,6vw,5.25rem)] leading-none font-black">
            Building <em className="accent-script">Vynuro.</em>
          </h2>
          <p className="mt-5 max-w-md leading-relaxed text-slate-muted">
            Vynuro is my product studio for founders building their first SaaS product, AI tool, or web app. We take ideas from design through development and launch.
          </p>
          <div className="mt-7">
            <Button href="https://vynuro.tech/" external>Check my startup</Button>
          </div>
        </div>
        <div className="founder-art relative isolate grid min-h-52 place-items-center border-t border-line md:border-t-0 md:border-l" aria-hidden="true">
          <div className="glass-ribbons" aria-hidden="true"><span /><span /></div>
          <span className="relative font-display text-[clamp(7rem,17vw,15rem)] leading-[.95] font-black tracking-tighter text-white/90">V.</span>
        </div>
      </div>
    </Section>
  )
}
