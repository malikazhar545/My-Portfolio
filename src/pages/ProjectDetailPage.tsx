import { Link, Navigate, useParams } from 'react-router-dom'
import BrowserPreview from '../components/BrowserPreview'
import { Glow, Orbit, StarField } from '../components/Celestial'
import CTASection from '../components/CTASection'
import {
  ArrowIcon,
  Button,
  Eyebrow,
  Section,
  SectionHeading,
  StatusPill,
  Tag,
} from '../components/ui'
import { getNextProject, getProject } from '../data/projects'

const priorities = [
  {
    title: 'Clear hierarchy',
    body: 'Guide visitors through the most important information without visual confusion.',
  },
  {
    title: 'Responsive structure',
    body: 'Keep the experience usable and visually balanced across desktop and mobile screens.',
  },
  {
    title: 'Brand consistency',
    body: 'Use typography, spacing, imagery, and interaction patterns as one coherent system.',
  },
  {
    title: 'Purposeful conversion',
    body: "Create clear paths toward enquiries, discovery, or the project's primary action.",
  },
]

export default function ProjectDetailPage() {
  const { projectId } = useParams()
  const project = getProject(projectId)

  if (!project) return <Navigate to="/404" replace />

  const next = getNextProject(project.id)
  const isProvilynx = project.id === 'provilynx'

  return (
    <>
      <section className="relative overflow-hidden bg-[#EAF6FC] pt-[76px]">
        <StarField count={14} seed={project.number.charCodeAt(1) * 13} tone="light" avoid={[8, 92]} />
        <Orbit className="-top-44 -right-32 h-[600px] w-[600px]" stroke="#0A1B3D" opacity={0.14} />
        <Glow
          className="top-[30%] right-[6%]"
          color={`${project.accent}3D`}
          blur={100}
          size={420}
        />

        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-16 md:px-10 lg:py-24 xl:px-0">
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[12px] tracking-[0.1em] text-[#4A5A70] uppercase transition-colors hover:text-[#0A1B3D]"
          >
            <ArrowIcon className="rotate-180" />
            Back to all projects
          </Link>

          <div className="mt-8 grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div className="animate-rise">
              <Eyebrow>Project {project.number}</Eyebrow>
              <h1 className="mt-5 text-balance text-[40px] leading-[1.03] font-bold text-[#0A1B3D] sm:text-[54px] lg:text-[66px]">
                {isProvilynx ? 'Provilynx — from Figma design to live launch.' : project.title}
              </h1>

              {project.status && (
                <div className="mt-6">
                  <StatusPill>{project.status}</StatusPill>
                </div>
              )}

              <p className="mt-6 max-w-[56ch] text-[18px] leading-[1.65] text-[#4A5A70] lg:text-[20px]">
                {isProvilynx
                  ? 'A client-approved SaaS website experience designed in Figma and successfully launched as a live digital product.'
                  : project.summary}
              </p>

              {isProvilynx && (
                <ol className="mt-8 flex flex-wrap items-center gap-3">
                  {['Figma design', 'Client approval', 'Live launch'].map((step, i) => (
                    <li key={step} className="flex items-center gap-3">
                      <span className="rounded-full border border-[#0E86BE]/30 bg-white px-4 py-2 font-mono text-[11px] tracking-[0.12em] text-[#0A1B3D] uppercase">
                        {step}
                      </span>
                      {i < 2 && <ArrowIcon className="text-[#0E86BE]" />}
                    </li>
                  ))}
                </ol>
              )}

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href={project.url} external>
                  Visit live {isProvilynx ? 'website' : 'project'}
                </Button>
                {project.secondaryUrl && (
                  <Button href={project.secondaryUrl} external variant="outline">
                    {project.secondaryLabel}
                  </Button>
                )}
              </div>
            </div>

            <div className="animate-rise" style={{ animationDelay: '110ms' }}>
              <BrowserPreview project={project} size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <Section className="bg-white py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="mt-5 text-balance text-[30px] leading-[1.1] font-semibold text-[#0A1B3D] sm:text-[42px]">
              {isProvilynx
                ? 'A design direction that moved from concept to production.'
                : "A focused digital experience built around the project's communication goals."}
            </h2>
            <p className="mt-6 max-w-[60ch] text-[19px] leading-[1.62] text-[#0A1B3D]/85">
              {isProvilynx
                ? 'The Provilynx interface was designed in Figma to create a confident, modern SaaS presence with clear information hierarchy, responsive presentation, and strong conversion paths. The client approved the direction, and the website was subsequently developed and published online.'
                : project.detail}
            </p>
            <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.7] text-[#4A5A70]">
              The project reflects my approach to digital design: clarify the content, establish a
              strong visual hierarchy, make the interface responsive, and keep each interaction
              aligned with the brand&apos;s purpose.
            </p>
          </div>

          <aside className="rounded-[26px] border border-[#0A1B3D]/8 bg-[#EAF6FC] p-8 shadow-[0_8px_24px_rgba(10,27,61,.1)]">
            <dl className="space-y-6">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-[#0E86BE] uppercase">
                  Role
                </dt>
                <dd className="mt-2 text-[16px] font-semibold text-[#0A1B3D]">{project.role}</dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-[#0E86BE] uppercase">
                  Category
                </dt>
                <dd className="mt-2 text-[16px] font-semibold text-[#0A1B3D]">
                  {project.category}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-[#0E86BE] uppercase">
                  Year
                </dt>
                <dd className="mt-2 text-[16px] font-semibold text-[#0A1B3D]">{project.year}</dd>
              </div>
              {isProvilynx && (
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.18em] text-[#0E86BE] uppercase">
                    Deliverables
                  </dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-[#4A5A70]">
                    Website UI, responsive visual direction, component styling, and page hierarchy.
                  </dd>
                </div>
              )}
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-[#0E86BE] uppercase">
                  Tools &amp; focus
                </dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {project.tools.map((t) => (
                    <Tag key={t} tone="white">
                      {t}
                    </Tag>
                  ))}
                </dd>
              </div>
              {isProvilynx && (
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.18em] text-[#0E86BE] uppercase">
                    Outcome
                  </dt>
                  <dd className="mt-2 text-[16px] font-semibold text-[#0A1B3D]">
                    Client-approved and launched live.
                  </dd>
                </div>
              )}
            </dl>

            {(project.launchNote || project.ownershipNote) && (
              <p className="mt-8 border-t border-[#0A1B3D]/10 pt-6 text-[14px] leading-[1.65] text-[#4A5A70]">
                {project.launchNote ?? project.ownershipNote}
              </p>
            )}
          </aside>
        </div>
      </Section>

      {/* Provilynx comparison */}
      {isProvilynx && (
        <Section className="bg-[#EAF6FC] py-20 lg:py-28">
          <SectionHeading
            eyebrow="Design to production"
            title="Designed, approved, and brought to life."
            body="Minor differences between the approved design and the published site are normal development-stage adjustments."
          />
          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {[
              { label: 'Original Figma design', url: project.secondaryUrl! },
              { label: 'Live website', url: project.url },
            ].map((side) => (
              <div key={side.label}>
                <p className="mb-4 font-mono text-[11px] tracking-[0.18em] text-[#0A1B3D] uppercase">
                  {side.label}
                </p>
                <BrowserPreview project={project} url={side.url} />
                <a
                  href={side.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#0A1B3D] transition-colors hover:text-[#087EEA]"
                >
                  Open {side.label.toLowerCase()}
                  <ArrowIcon />
                </a>
              </div>
            ))}
          </div>
        </Section>
      )}

      {/* Design priorities */}
      <Section className="bg-white py-20 lg:py-28">
        <SectionHeading title="What this work was built to achieve." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {priorities.map((p, i) => (
            <article
              key={p.title}
              className="rounded-[22px] border border-[#0A1B3D]/8 bg-[#EAF6FC] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgba(10,27,61,.16)]"
            >
              <span className="font-mono text-[12px] font-bold text-[#0E86BE]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-[19px] leading-tight font-semibold text-[#0A1B3D]">
                {p.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#4A5A70]">{p.body}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Next project */}
      <Section className="bg-white pb-20 lg:pb-28">
        <Link
          to={`/projects/${next.id}`}
          className="group relative flex flex-col gap-4 overflow-hidden rounded-[28px] bg-celestial-dark p-9 transition-all duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between sm:p-12"
        >
          <StarField count={16} seed={next.number.charCodeAt(1) * 7} />
          <div className="relative">
            <p className="font-mono text-[11px] tracking-[0.2em] text-[#78CBF5] uppercase">
              Next project — {next.number}
            </p>
            <p className="mt-3 text-balance font-display text-[28px] leading-tight font-semibold text-white sm:text-[38px]">
              {next.title}
            </p>
          </div>
          <span className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-transform duration-300 group-hover:translate-x-1.5">
            <ArrowIcon />
          </span>
        </Link>
      </Section>

      <CTASection />
    </>
  )
}
