import CTASection from '../components/CTASection'
import FounderSection from '../components/FounderSection'
import portrait from '../imports/image_1.png'
import { SocialMarqueeRows } from '../components/Marquee'
import { Lightbox, useLightbox } from '../components/SocialGallery'
import SocialShowcase from '../components/SocialShowcase'
import ProjectCard from '../components/ProjectCard'
import { Button, ExternalIcon, Eyebrow, Section, SectionHeading } from '../components/ui'
import { projects } from '../data/projects'
import { services, site } from '../data/site'

const stats = [
  { value: projects.length, label: 'Selected web projects' },
  { value: '3+', label: 'Years in design' },
]

export default function HomePage() {
  const [featured, ...rest] = projects
  const lightbox = useLightbox()

  return (
    <>
      <section className="hero-scene relative isolate overflow-hidden border-b border-line pt-[76px]" aria-labelledby="hero-name">
        <div className="hero-ambient" aria-hidden="true" />
        <div className="hero-stage relative mx-auto grid max-w-[1320px] px-6 md:px-10">
          <div className="hero-nameplate">
            <p className="hero-intro text-sm font-semibold text-ink sm:text-base">Hi, I&apos;m</p>
            <h1 id="hero-name" className="hero-heading hero-gradient">Muhammad Azhar</h1>
          </div>

          <div className="hero-portrait">
            <img
              src={portrait}
              alt="Muhammad Azhar Shahzad"
              fetchPriority="high"
              width={416}
              height={416}
            />
            <dl className="portrait-stats">
              {stats.map(({ label, value }) => (
                <div key={label} className="portrait-stat">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="hero-bottom">
            <div className="hero-summary">
              <Eyebrow>Senior UI/UX Designer</Eyebrow>
              <p className="mt-3 font-display text-[clamp(1.85rem,3.5vw,3.3rem)] leading-[.98] font-extrabold tracking-[-.055em]">
                Design with <em className="accent-script">purpose.</em>
              </p>
              <p className="mt-4 max-w-[32ch] text-base leading-relaxed text-slate-muted">
                Websites, product interfaces, and brand visuals. Based in Lahore, working worldwide.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button to="/contact" size="sm">Start a project <ExternalIcon /></Button>
                <a href="#work" className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-ink hover:text-accent">View my work <ExternalIcon /></a>
              </div>
            </div>

            <aside className="hero-client-card glass-surface rounded-2xl px-4 py-4">
              <div className="flex items-center -space-x-1.5" aria-hidden="true">
                {['joseph-gonzalez', 'portrait', 'profile'].map((name) => (
                  <img key={name} src={`/images/people/${name}.jpg`} alt="" width={34} height={34} className="h-[34px] w-[34px] rounded-full border-2 border-ink object-cover" />
                ))}
              </div>
              <p className="mt-2 text-[11px] text-slate-muted">Illustrative portraits</p>
              <p className="mt-3 font-display text-lg font-bold text-ink">200+ client projects</p>
              <a href="#vynuro" className="mt-1 inline-flex min-h-10 items-center gap-1 text-sm font-semibold text-accent hover:underline">
                Founder, Vynuro <ExternalIcon />
              </a>
            </aside>
          </div>
        </div>

      </section>

      <Section id="work" className="scroll-mt-20 bg-canvas py-16 lg:py-24">
        <SectionHeading
          eyebrow="Case studies"
          title={<>Selected <em className="accent-script">work.</em></>}
          body="Product interfaces, websites, and e-commerce experiences across Figma, WordPress, and live launches."
          action={<Button to="/projects" variant="outline">All {projects.length} projects <ExternalIcon /></Button>}
        />
        <div className="mt-9 grid gap-6 md:grid-cols-2">
          <div className="md:col-span-2"><ProjectCard project={featured} featured /></div>
          {rest.slice(0, 4).map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </Section>

      <FounderSection />

      <Section className="overflow-clip! bg-canvas py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading eyebrow="Services" title={<>What I <em className="accent-script">do.</em></>} />
            <p className="mt-5 max-w-sm leading-relaxed text-slate-muted">From the first wireframe to the final campaign, I design across product, web, and brand.</p>
            <div className="mt-7"><Button to="/about" variant="outline">About my experience <ExternalIcon /></Button></div>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {services.map((service) => (
              <article key={service.title} className="py-5">
                <h3 className="text-xl font-semibold sm:text-2xl">{service.title}</h3>
                <p className="mt-2 max-w-xl leading-relaxed text-slate-muted">{service.body}</p>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <section className="social-scene relative isolate overflow-hidden border-t border-line py-16 lg:py-24">
        <div className="scroll-reveal mx-auto max-w-[1200px] px-6 text-center md:px-10">
          <h2 className="social-display text-balance">
            Social <em className="accent-script">designs.</em>
          </h2>
        </div>
        <div className="mt-10">
          <SocialMarqueeRows rows={2} onSelect={lightbox.open} />
        </div>
        <SocialShowcase />
      </section>
      <CTASection />
      <Lightbox index={lightbox.index} onClose={lightbox.close} onStep={lightbox.step} />
    </>
  )
}
