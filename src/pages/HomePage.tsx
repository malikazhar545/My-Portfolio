import { Link } from "react-router-dom"

import { Glow, Orbit, PlanetCurve, StarField } from "../components/Celestial"

import CTASection from "../components/CTASection"

import { SkillsMarquee, SocialMarqueeRows } from "../components/Marquee"

import PortraitFrame, { LabelCard } from "../components/PortraitFrame"

import ProjectCard from "../components/ProjectCard"

import { Lightbox, useLightbox } from "../components/SocialGallery"

import {
  ArrowIcon,
  Button,
  Eyebrow,
  Section,
  SectionHeading,
  StatusPill,
} from "../components/ui"

import { projects } from "../data/projects"

import { socialPosts } from "../data/social"

import { services, skills } from "../data/site"

const stats = [
  { value: "200+", label: "client projects" },

  {
    value: String(projects.length).padStart(2, "0"),
    label: "selected websites",
  },

  { value: "03+", label: "years design experience" },

  { value: "Remote", label: "international workflow" },
]

const aboutFacts = [
  { label: "Current", value: "UI/UX & Graphic Designer" },

  { label: "Focus", value: "Web, UI and brand systems" },

  { label: "Working style", value: "Remote and collaborative" },
]

export default function HomePage() {
  const featured = projects[0]

  const rest = projects.slice(1, 6)

  const lightbox = useLightbox()

  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-celestial-light pt-[76px]">
        <StarField count={40} seed={17} tone="light" avoid={[20, 82]} />
        <Orbit
          className="top-[4%] -left-[18%] h-[640px] w-[640px]"
          stroke="#FFFFFF"
          opacity={0.32}
        />
        <div
          className="dotgrid-navy absolute top-24 right-6 h-32 w-32 opacity-70"
          aria-hidden
        />
        <Glow
          className="top-[38%] -left-[6%]"
          color="rgba(123,92,240,.24)"
          blur={100}
          size={300}
        />
        <PlanetCurve className="-right-[30%] -bottom-[44%] h-[520px] w-[520px] lg:-right-[18%] lg:-bottom-[48%] lg:h-[620px] lg:w-[620px]" />

        <div className="relative mx-auto grid w-full max-w-[1200px] flex-1 items-center gap-10 px-6 py-10 md:px-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14 lg:py-8 xl:px-0">
          <div className="animate-rise">
            <Eyebrow>UI/UX · Web · Graphic Design</Eyebrow>
            <h1 className="mt-4 text-balance text-[clamp(30px,7.2vw,40px)] leading-[1.04] font-extrabold text-[#0A1B3D] sm:text-[clamp(38px,5vw,52px)] lg:text-[clamp(42px,4.1vw,62px)] lg:leading-[1.0]">
              Digital work that looks{" "}
              <span className="relative inline-block">
                <span className="relative z-10">sharp</span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 -bottom-0.5 h-[5px] rounded-full bg-[#087EEA]"
                />
              </span>{" "}
              and works beautifully.
            </h1>
            <p className="mt-5 max-w-[50ch] text-[15px] leading-[1.6] text-[#0A1B3D]/80 sm:text-[16px] lg:text-[17px]">
              I&apos;m Muhammad Azhar Shahzad — a remote designer creating
              modern interfaces, websites, and branded visuals for international
              clients and growing businesses.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button to="/projects" size="sm">
                View selected work
              </Button>
              <Button to="/contact" variant="white" size="sm">
                Let&apos;s work together
              </Button>
            </div>
            <p className="mt-5 font-mono text-[11px] tracking-[0.08em] text-[#0A1B3D]/65">
              Supporting agencies, founders, and brands worldwide.
            </p>
          </div>

          <div
            className="relative animate-rise lg:pl-4"
            style={{ animationDelay: "120ms" }}
          >
            <PortraitFrame className="mx-auto w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[330px]" />
            <LabelCard
              label="Based in"
              value="Lahore, PK"
              className="absolute top-4 -left-1 sm:left-4 lg:-left-4"
            />
            <LabelCard
              label="Available for"
              value="Remote projects"
              className="absolute right-0 -bottom-1 lg:-right-2"
            />
          </div>
        </div>

        <div className="relative border-t border-white/40 bg-white/25 backdrop-blur-sm">
          <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 gap-x-6 gap-y-5 px-6 py-6 md:px-10 lg:grid-cols-4 xl:px-0">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-[24px] leading-none font-bold text-[#0A1B3D] lg:text-[30px]">
                  {s.value}
                </p>
                <p className="mt-1.5 font-mono text-[10px] tracking-[0.16em] text-[#0A1B3D]/70 uppercase">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Skills marquee ---------- */}
      <SkillsMarquee items={skills} />

      {/* ---------- Selected projects ---------- */}
      <Section className="bg-[#EAF6FC] py-20 lg:py-28">
        <SectionHeading
          eyebrow="Selected projects"
          title="Web and product design with real-world purpose."
          body="A focused selection of recent UI/UX and website projects, from a client-approved Figma-to-live launch to production WordPress experiences and polished interface concepts."
          action={
            <Button to="/projects" variant="outline">
              View all {projects.length} projects
            </Button>
          }
        />

        <div className="mt-14 flex flex-col gap-7">
          <ProjectCard project={featured} featured />
          <div className="grid gap-7 md:grid-cols-2">
            {rest.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </Section>

      {/* ---------- Services ---------- */}
      <section
        className="relative overflow-hidden py-20 lg:py-28"
        style={{
          background: "linear-gradient(165deg, #0A1B3D 0%, #03102D 100%)",
        }}
      >
        <div
          className="dotgrid-white absolute inset-0 opacity-40"
          aria-hidden
        />
        <StarField count={24} seed={55} />
        <Glow
          className="-top-20 right-[10%]"
          color="rgba(31,168,224,.3)"
          blur={100}
          size={400}
        />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-10 xl:px-0">
          <SectionHeading
            tone="inverse"
            eyebrow="What I do"
            title="One designer. A complete digital visual toolkit."
            body="I combine interface thinking, website execution, and brand-focused graphic design so projects feel consistent from the first screen to the final campaign asset."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <article
                key={s.title}
                className="edge-light group relative rounded-[22px] border border-white/12 bg-white/[0.045] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#78CBF5]/45"
              >
                <span className="font-mono text-[12px] font-bold text-[#78CBF5]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-[21px] leading-tight font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#BDEBFF]/85">
                  {s.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- About preview ---------- */}
      <Section className="bg-white py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative">
            <PortraitFrame className="max-w-[400px]" />
            <figure className="relative mt-10 max-w-[400px] rounded-[22px] border border-[#0A1B3D]/8 bg-[#EAF6FC] p-6">
              <blockquote className="font-display text-[19px] leading-[1.45] font-semibold text-[#0A1B3D]">
                &ldquo;Clean design should feel confident, useful, and easy to
                understand.&rdquo;
              </blockquote>
              <figcaption className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#4A5A70] uppercase">
                Muhammad Azhar Shahzad
              </figcaption>
            </figure>
          </div>

          <div>
            <Eyebrow>About the designer</Eyebrow>
            <h2 className="mt-5 text-balance text-[34px] leading-[1.06] font-semibold text-[#0A1B3D] sm:text-[46px] lg:text-[54px]">
              Designing across screens, brands, and industries.
            </h2>
            <p className="mt-6 max-w-[56ch] text-[20px] leading-[1.6] text-[#0A1B3D]/85">
              I work across UI/UX, websites, WordPress, and social media design
              — turning complex requirements into polished, structured visual
              experiences.
            </p>
            <p className="mt-5 max-w-[60ch] text-[17px] leading-[1.68] text-[#4A5A70]">
              At Workaholics24hrs, I continue to design branded social media
              content remotely for international clients. At Inventive Research
              Group, I designed complete modern web and mobile versions of the
              company website.
            </p>

            <dl className="mt-10 grid gap-5 border-t border-[#0A1B3D]/10 pt-8 sm:grid-cols-3">
              {aboutFacts.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-[11px] tracking-[0.16em] text-[#0E86BE] uppercase">
                    {f.label}
                  </dt>
                  <dd className="mt-2 text-[16px] leading-snug font-semibold text-[#0A1B3D]">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              to="/about"
              className="mt-9 inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#0A1B3D] underline decoration-[#087EEA] decoration-2 underline-offset-[6px] transition-colors hover:text-[#087EEA]"
            >
              More about my experience
              <ArrowIcon />
            </Link>
          </div>
        </div>
      </Section>

      {/* ---------- Social designs preview ---------- */}
      <section className="relative overflow-hidden bg-celestial-dark py-20 lg:py-28">
        <StarField count={22} seed={128} />
        <Orbit
          className="-top-40 -left-32 h-[620px] w-[620px]"
          stroke="#78CBF5"
          opacity={0.22}
        />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-10 xl:px-0">
          <SectionHeading
            tone="inverse"
            align="center"
            eyebrow="Social media designs"
            title="A large design library, distilled into a focused showcase."
            body="Rather than crowding the portfolio with hundreds of posts, I have selected the strongest work across industries and organised it into a clear, premium collection."
          />
        </div>

        <div className="relative mt-14">
          <SocialMarqueeRows rows={2} onSelect={lightbox.open} />
        </div>

        <div className="relative mx-auto mt-14 w-full max-w-[1200px] px-6 md:px-10 xl:px-0">
          <div className="mx-auto max-w-[760px] rounded-[28px] border border-white/14 bg-[#03102D]/80 p-8 text-center shadow-[0_16px_40px_rgba(3,16,45,.42)] backdrop-blur-xl sm:p-11">
            <div className="flex justify-center">
              <StatusPill tone="dark">
                {socialPosts.length} selected samples
              </StatusPill>
            </div>
            <h3 className="mt-6 text-balance text-[26px] leading-tight font-semibold text-white sm:text-[32px]">
              200+ client projects. These are the strongest.
            </h3>
            <p className="mx-auto mt-4 max-w-[54ch] text-[16px] leading-[1.68] text-[#BDEBFF]/85">
              Your industry is different? No problem. I have designed across a
              wide range of categories and can share relevant samples for your
              niche directly.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button to="/social" variant="white">
                Explore all social designs
              </Button>
              <Button to="/contact" variant="ghost">
                Request samples
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CTASection />

      <Lightbox
        index={lightbox.index}
        onClose={lightbox.close}
        onStep={lightbox.step}
      />
    </>
  )
}
