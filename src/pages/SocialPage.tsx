import { SocialMarqueeRows } from '../components/Marquee'
import { Lightbox, SocialGrid, useLightbox } from '../components/SocialGallery'
import { Button, ExternalIcon, Eyebrow, Section, SectionHeading } from '../components/ui'
import SocialGlass from '../components/SocialGlass'
import SocialShowcase from '../components/SocialShowcase'
import { socialPosts } from '../data/social'
import { industries } from '../data/site'

const steps = [
  {
    title: 'Review the full design directory',
    body: 'Explore the full design directory and shortlist the strongest, most varied work.',
  },
  {
    title: 'Organise by industry',
    body: 'Group the selected work by relevant category and audience.',
  },
  {
    title: 'Publish the focused showcase',
    body: 'Present the shortlist as a 4:5 gallery with lightweight motion and a full-size viewer.',
  },
]

export default function SocialPage() {
  const lightbox = useLightbox()

  return (
    <>
      <section className="social-scene relative isolate overflow-hidden pt-[76px] pb-20 lg:pb-24">

        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-20 md:px-10 lg:py-28 xl:px-0">
          <div className="max-w-[860px] animate-rise">
            <Eyebrow tone="light">Social media designs</Eyebrow>
            <h1 className="social-display mt-6 text-balance">
              <span className="hero-gradient">A 200+ client design library,</span>{' '}
              <em className="accent-script block">curated down to the strongest work.</em>
            </h1>
            <p className="mt-7 max-w-[62ch] text-[18px] leading-[1.68] text-slate-muted/90 lg:text-[21px]">
              {socialPosts.length} social media creatives I designed as a Senior UI/UX Designer,
              spanning healthcare, retail, technology, education, and food and beverage brands.
            </p>
          </div>
        </div>

        <div className="relative pb-6">
          <div className="hidden md:block">
            <SocialMarqueeRows rows={3} onSelect={lightbox.open} />
          </div>
          <div className="md:hidden">
            <SocialMarqueeRows rows={2} onSelect={lightbox.open} />
          </div>
        </div>

        <SocialShowcase onGalleryPage />
      </section>

      {/* Selected gallery */}
      <Section id="gallery" className="scroll-mt-24 bg-surface py-20 lg:py-28">
        <SectionHeading
          eyebrow="The selection"
          title="Selected client social media designs."
          body="Campaign posts, launch creative, and branded marketing visuals produced for international clients. Select any design to view it full size."
        />
        <div className="mt-12">
          <SocialGrid onSelect={lightbox.open} />
        </div>
      </Section>

      {/* Approach */}
      <Section id="approach" className="scroll-mt-24 bg-panel py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <Eyebrow>The approach</Eyebrow>
            <h2 className="mt-5 text-balance text-[32px] leading-[1.08] font-semibold text-ink sm:text-[44px]">
              Selected quality, not endless quantity.
            </h2>
            <p className="mt-6 max-w-[56ch] text-[19px] leading-[1.62] text-ink/85">
              The gallery above shows {socialPosts.length} of the strongest 4:5 designs, presented
              with subtle marquee motion and a full-size viewer rather than an endless feed.
            </p>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.7] text-slate-muted">
              This keeps the portfolio fast, premium, and easy to explore while still communicating
              the breadth of experience gained from more than 200 client projects.
            </p>
          </div>

          <ol className="space-y-5">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="flex gap-5 rounded-[22px] border border-line bg-surface p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-canvas font-mono text-[13px] font-bold text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[18px] leading-tight font-semibold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-slate-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Industry cloud */}
      <Section className="bg-surface py-20 lg:py-28">
        <SectionHeading
          align="center"
          title="Designed across more categories than one gallery can show."
        />
        <ul className="mx-auto mt-12 flex max-w-[900px] flex-wrap justify-center gap-3">
          {industries.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-line bg-panel px-5 py-2.5 font-sans text-[15px] font-medium text-ink transition-all hover:-translate-y-0.5 hover:border-accent/50 "
            >
              {tag}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="sample-cta-scene border-t border-line bg-canvas py-20 lg:py-28">
        <SocialGlass className="sample-cta scroll-reveal isolate overflow-hidden rounded-[28px] p-6 sm:p-10 lg:p-14">
          <div className="glass-ribbons sample-cta-ribbons" aria-hidden="true"><span /><span /></div>
          <div className="relative grid items-end gap-7 lg:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <Eyebrow>Need relevant examples?</Eyebrow>
              <h2 className="mt-4 max-w-[18ch] text-balance text-[clamp(2rem,5.2vw,4.5rem)] leading-[1.03] font-bold text-ink">
                Your category is different? <em className="accent-script">Don&apos;t worry.</em>
              </h2>
              <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink/85">
                I have designed for more than 200 clients across multiple industries. Send your
                niche or project type and I&apos;ll share the most relevant website or social media
                samples directly.
              </p>
            </div>
            <div>
              <Button to="/contact">
                Request relevant samples <ExternalIcon />
              </Button>
            </div>
          </div>
        </SocialGlass>
      </Section>

      <Lightbox index={lightbox.index} onClose={lightbox.close} onStep={lightbox.step} />
    </>
  )
}
