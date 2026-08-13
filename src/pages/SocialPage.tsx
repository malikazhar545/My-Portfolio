import { Glow, Orbit, StarField } from '../components/Celestial'
import { SocialMarqueeRows } from '../components/Marquee'
import { Lightbox, SocialGrid, useLightbox } from '../components/SocialGallery'
import { Button, Eyebrow, Section, SectionHeading, StatusPill } from '../components/ui'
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
      <section className="relative overflow-hidden bg-celestial-dark pt-[76px]">
        <StarField count={30} seed={777} />
        <Orbit className="-top-32 -left-24 h-[640px] w-[640px]" stroke="#78CBF5" opacity={0.24} />
        <Glow className="top-[10%] right-[8%]" color="rgba(31,168,224,.34)" blur={100} size={400} />

        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-20 md:px-10 lg:py-28 xl:px-0">
          <div className="max-w-[860px] animate-rise">
            <Eyebrow tone="light">Social media designs</Eyebrow>
            <h1 className="mt-6 text-balance text-[40px] leading-[1.03] font-bold text-white sm:text-[56px] lg:text-[74px]">
              A 200+ client design library, curated down to the strongest work.
            </h1>
            <p className="mt-7 max-w-[62ch] text-[18px] leading-[1.68] text-[#BDEBFF]/90 lg:text-[21px]">
              {socialPosts.length} selected 4:5 designs from client campaigns across publishing,
              property, wellness, and professional services — a category-based selection rather
              than an overwhelming dump of work.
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

        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-24 md:px-10 xl:px-0">
          <div className="mx-auto -mt-4 max-w-[760px] rounded-[28px] border border-white/14 bg-[#03102D]/85 p-8 text-center shadow-[0_16px_40px_rgba(3,16,45,.42)] backdrop-blur-xl sm:p-11">
            <div className="flex justify-center">
              <StatusPill tone="dark">{socialPosts.length} selected samples</StatusPill>
            </div>
            <h2 className="mt-6 text-balance text-[26px] leading-tight font-semibold text-white sm:text-[32px]">
              200+ client projects. These are the strongest.
            </h2>
            <p className="mx-auto mt-4 max-w-[54ch] text-[16px] leading-[1.68] text-[#BDEBFF]/85">
              Your industry is different? No problem. I have designed across a wide range of
              categories and can share relevant samples for your niche directly.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button href="#gallery" variant="white">
                Browse the full selection
              </Button>
              <Button to="/contact" variant="ghost">
                Request samples
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Selected gallery */}
      <Section id="gallery" className="scroll-mt-24 bg-white py-20 lg:py-28">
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
      <Section id="approach" className="scroll-mt-24 bg-[#EAF6FC] py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <Eyebrow>The approach</Eyebrow>
            <h2 className="mt-5 text-balance text-[32px] leading-[1.08] font-semibold text-[#0A1B3D] sm:text-[44px]">
              Selected quality, not endless quantity.
            </h2>
            <p className="mt-6 max-w-[56ch] text-[19px] leading-[1.62] text-[#0A1B3D]/85">
              The gallery above shows {socialPosts.length} of the strongest 4:5 designs, presented
              with subtle marquee motion and a full-size viewer rather than an endless feed.
            </p>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.7] text-[#4A5A70]">
              This keeps the portfolio fast, premium, and easy to explore while still communicating
              the breadth of experience gained from more than 200 client projects.
            </p>
          </div>

          <ol className="space-y-5">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="flex gap-5 rounded-[22px] border border-[#0A1B3D]/8 bg-white p-6"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-[#0A1B3D] font-mono text-[13px] font-bold text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-[18px] leading-tight font-semibold text-[#0A1B3D]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#4A5A70]">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Industry cloud */}
      <Section className="bg-white py-20 lg:py-28">
        <SectionHeading
          align="center"
          title="Designed across more categories than one gallery can show."
        />
        <ul className="mx-auto mt-12 flex max-w-[900px] flex-wrap justify-center gap-3">
          {industries.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-[#0A1B3D]/10 bg-[#EAF6FC] px-5 py-2.5 font-sans text-[15px] font-medium text-[#0A1B3D] transition-all hover:-translate-y-0.5 hover:border-[#0E86BE]/50 hover:shadow-[0_8px_20px_rgba(10,27,61,.1)]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </Section>

      {/* Request samples */}
      <Section className="bg-white py-20 lg:py-28">
        <div className="rounded-[30px] border border-[#0A1B3D]/8 bg-[#0A1B3D] p-9 sm:p-14">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_auto] lg:items-end">
            <div>
              <Eyebrow tone="light">Need relevant examples?</Eyebrow>
              <h2 className="mt-5 text-balance text-[30px] leading-[1.08] font-semibold text-white sm:text-[42px]">
                Your category is different? Don&apos;t worry.
              </h2>
              <p className="mt-5 max-w-[58ch] text-[17px] leading-[1.68] text-[#BDEBFF]/85">
                I have designed for more than 200 clients across multiple industries. Send your
                niche or project type and I&apos;ll share the most relevant website or social media
                samples directly.
              </p>
            </div>
            <Button to="/contact" variant="white">
              Request relevant samples
            </Button>
          </div>
        </div>
      </Section>

      <Lightbox index={lightbox.index} onClose={lightbox.close} onStep={lightbox.step} />
    </>
  )
}
