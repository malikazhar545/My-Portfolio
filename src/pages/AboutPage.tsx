import { Glow, Orbit, StarField } from '../components/Celestial'
import CTASection from '../components/CTASection'
import PortraitFrame from '../components/PortraitFrame'
import { Button, Eyebrow, Section, SectionHeading, Tag } from '../components/ui'
import { capabilities, experience, site } from '../data/site'

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#EAF6FC] pt-[76px]">
        <StarField count={18} seed={44} tone="light" avoid={[10, 90]} />
        <Orbit className="-top-32 -right-24 h-[540px] w-[540px]" stroke="#0A1B3D" opacity={0.16} />
        <Glow className="-top-10 left-[6%]" color="rgba(31,168,224,.28)" blur={90} size={320} />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-20 md:px-10 lg:py-28 xl:px-0">
          <div className="max-w-[860px] animate-rise">
            <Eyebrow>About me</Eyebrow>
            <h1 className="mt-6 text-balance text-[42px] leading-[1.02] font-bold text-[#0A1B3D] sm:text-[60px] lg:text-[80px]">
              A multidisciplinary designer focused on{' '}
              <span className="text-[#087EEA]">clarity, structure, and impact</span>.
            </h1>
            <p className="mt-7 max-w-[62ch] text-[18px] leading-[1.68] text-[#4A5A70] lg:text-[21px]">
              I combine UI/UX, web design, WordPress execution, and visual communication to build
              digital experiences that feel modern, useful, and unmistakably on-brand.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <Section className="bg-white py-20 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <Eyebrow>My story</Eyebrow>
            <h2 className="mt-5 text-balance text-[32px] leading-[1.08] font-semibold text-[#0A1B3D] sm:text-[44px]">
              From social media visuals to complete digital experiences.
            </h2>
            <p className="mt-6 max-w-[58ch] text-[20px] leading-[1.6] text-[#0A1B3D]/85">
              I began building practical design experience through online and agency projects,
              learning how different industries communicate, sell, and build trust.
            </p>
            <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.7] text-[#4A5A70]">
              That experience grew into a multidisciplinary practice. Today, I design responsive
              website interfaces, WordPress experiences, marketing visuals, and branded social media
              systems for international clients.
            </p>
            <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.7] text-[#4A5A70]">
              My aim is always the same: understand the goal, organise the information, and create a
              visual solution that feels intentional rather than decorative.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button to="/projects">See my projects</Button>
              <Button href={site.resume} download variant="outline">
                Download resume
              </Button>
            </div>
          </div>

          <PortraitFrame
            className="mx-auto w-full max-w-[400px] lg:mt-4"
            badge={{ value: '200+', label: 'client projects' }}
          />
        </div>
      </Section>

      {/* Experience timeline */}
      <Section className="bg-[#EAF6FC] py-20 lg:py-28">
        <SectionHeading
          eyebrow="Experience"
          title="Professional work across design, UI and remote client delivery."
        />
        <ol className="mt-14 space-y-6">
          {experience.map((e) => (
            <li
              key={e.company}
              className="group relative rounded-[24px] border border-[#0A1B3D]/8 bg-white p-7 shadow-[0_8px_24px_rgba(10,27,61,.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(10,27,61,.18)] sm:p-9"
            >
              <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
                <div>
                  <p className="font-mono text-[12px] tracking-[0.1em] text-[#0E86BE]">{e.date}</p>
                  <h3 className="mt-3 text-[22px] leading-tight font-semibold text-[#0A1B3D]">
                    {e.company}
                  </h3>
                </div>
                <div className="lg:border-l lg:border-[#0A1B3D]/10 lg:pl-9">
                  <p className="font-sans text-[16px] font-semibold text-[#0A1B3D]">{e.role}</p>
                  <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.68] text-[#4A5A70]">
                    {e.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {e.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Capabilities */}
      <section className="relative overflow-hidden bg-[#0A1B3D] py-20 lg:py-28">
        <div className="dotgrid-white absolute inset-0 opacity-35" aria-hidden />
        <Glow className="-bottom-24 left-[18%]" color="rgba(123,92,240,.24)" blur={100} size={360} />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-10 xl:px-0">
          <SectionHeading
            tone="inverse"
            title="Tools and skills I use to move projects forward."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => (
              <article
                key={c.group}
                className="edge-light rounded-[22px] border border-white/12 bg-white/[0.045] p-7"
              >
                <h3 className="font-mono text-[12px] tracking-[0.2em] text-[#78CBF5] uppercase">
                  {c.group}
                </h3>
                <ul className="mt-5 space-y-3">
                  {c.items.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-[15px] text-white/90">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7B5CF0]" />
                      {i}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
