import FounderSection from "../components/FounderSection"
import CTASection from '../components/CTASection'
import PortraitFrame from '../components/PortraitFrame'
import { Button, Eyebrow, Section, SectionHeading, Tag } from '../components/ui'
import { capabilities, experience, site } from '../data/site'

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-editorial pt-[76px]">
        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-20 md:px-10 lg:py-28 xl:px-0">
          <div className="max-w-[860px] animate-rise">
            <Eyebrow>About me</Eyebrow>
            <h1 className="mt-6 text-balance text-[42px] leading-[1.02] font-bold text-ink sm:text-[60px] lg:text-[80px]">
              A multidisciplinary designer focused on{' '}
              <em className="accent-script">clarity and impact.</em>
            </h1>
            <p className="mt-7 max-w-[62ch] text-[18px] leading-[1.68] text-slate-muted lg:text-[21px]">
              I combine UI/UX, web design, WordPress execution, and visual communication to build
              digital experiences that feel modern, useful, and unmistakably on-brand.
            </p>
          </div>
        </div>
      </section>

      {/* Story */}
      <Section className="bg-surface py-20 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <Eyebrow>My story</Eyebrow>
            <h2 className="mt-5 text-balance text-[32px] leading-[1.08] font-semibold text-ink sm:text-[44px]">
              From social media visuals to complete digital experiences.
            </h2>
            <p className="mt-6 max-w-[58ch] text-[20px] leading-[1.6] text-ink/85">
              I began building practical design experience through online and agency projects,
              learning how different industries communicate, sell, and build trust.
            </p>
            <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.7] text-slate-muted">
              That experience grew into a multidisciplinary practice. Today, I design responsive
              website interfaces, WordPress experiences, marketing visuals, and branded social media
              systems for international clients.
            </p>
            <p className="mt-4 max-w-[62ch] text-[17px] leading-[1.7] text-slate-muted">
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

      <FounderSection />

      <Section id="experience" className="experience-scene overflow-clip! scroll-mt-20 border-y border-line py-20 lg:py-28">
        <div className="grid gap-9 lg:grid-cols-[.7fr_1.3fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Experience"
              title={<>Design across <em className="accent-script">roles.</em></>}
              body="Professional work in UI/UX, websites, and remote client delivery."
            />
          </div>
          <ol className="space-y-5">
            {experience.map((entry) => (
              <li key={entry.company} className="experience-card scroll-reveal glass-surface rounded-[24px] p-6 sm:p-9">
                <p className="font-mono text-xs tracking-wider text-accent">{entry.date}</p>
                <h3 className="mt-3 text-2xl leading-tight font-semibold sm:text-3xl">{entry.company}</h3>
                <p className="mt-3 text-base font-semibold">{entry.role}</p>
                <p className="mt-3 max-w-[62ch] leading-relaxed text-slate-muted">{entry.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {entry.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Capabilities */}
      <section className="relative overflow-hidden bg-canvas py-20 lg:py-28">
        <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-10 xl:px-0">
          <SectionHeading
            tone="inverse"
            title="Tools and skills I use to move projects forward."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => (
              <article
                key={c.group}
                className="rounded-[22px] border border-white/12 bg-white/[0.045] p-7"
              >
                <h3 className="font-mono text-[12px] tracking-[0.2em] text-accent uppercase">
                  {c.group}
                </h3>
                <ul className="mt-5 space-y-3">
                  {c.items.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-[15px] text-white/90">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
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
