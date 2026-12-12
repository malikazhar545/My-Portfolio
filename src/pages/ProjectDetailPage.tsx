import { Link, Navigate, useParams } from "react-router-dom"

import BrowserPreview from "../components/BrowserPreview"


import CTASection from "../components/CTASection"

import {
  ArrowIcon,
  Button,
  Eyebrow,
  Section,
  SectionHeading,
  Tag,
} from "../components/ui"

import { getNextProject, getProject } from "../data/projects"

const priorities = [
  {
    title: "Clear hierarchy",

    body: "Guide visitors through the most important information without visual confusion.",
  },

  {
    title: "Responsive structure",

    body: "Keep the experience usable and visually balanced across desktop and mobile screens.",
  },

  {
    title: "Brand consistency",

    body: "Use typography, spacing, imagery, and interaction patterns as one coherent system.",
  },

  {
    title: "Purposeful conversion",

    body: "Create clear paths toward enquiries, discovery, or the project's primary action.",
  },
]

export default function ProjectDetailPage() {
  const { projectId } = useParams()

  const project = getProject(
    projectId === "figma-concept-two"
      ? "figma-website-experience-02"
      : projectId,
  )

  if (!project) return <Navigate to="/404" replace />

  const next = getNextProject(project.id)

  return (
    <>
      <section className="relative overflow-hidden bg-editorial pt-[76px]">
        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-16 md:px-10 lg:py-24 xl:px-0">
          <Link
            to="/projects"
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[12px] tracking-[0.1em] text-slate-muted uppercase transition-colors hover:text-ink"
          >
            <ArrowIcon className="rotate-180" />
            Back to all projects
          </Link>

          <div className="mt-8 grid gap-14 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div className="animate-rise">
              <Eyebrow>Project {project.number}</Eyebrow>
              <h1 className="mt-5 text-balance text-[40px] leading-[1.03] font-bold text-ink sm:text-[54px] lg:text-[66px]">
                {project.title}
              </h1>

              <p className="mt-6 text-[16px] font-semibold text-accent">
                {project.role}
              </p>

              <p className="mt-6 max-w-[56ch] text-[18px] leading-[1.65] text-slate-muted lg:text-[20px]">
                {project.summary}
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Button href={project.url} external>
                  Visit live project
                </Button>
              </div>
            </div>

            <div className="animate-rise" style={{ animationDelay: "110ms" }}>
              <BrowserPreview project={project} size="lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Overview */}
      <Section className="bg-surface py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
          <div>
            <Eyebrow>Overview</Eyebrow>
            <h2 className="mt-5 text-balance text-[30px] leading-[1.1] font-semibold text-ink sm:text-[42px]">
              Designed with clarity, consistency, and purpose.
            </h2>
            <p className="mt-6 max-w-[60ch] text-[19px] leading-[1.62] text-ink/85">
              {project.detail}
            </p>
            <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.7] text-slate-muted">
              As the Senior UI/UX Designer, I focused on clarifying the content,
              establishing a strong visual hierarchy, designing responsive
              layouts, and keeping each interaction aligned with the
              brand&apos;s purpose.
            </p>
          </div>

          <aside className="rounded-[26px] border border-line bg-panel p-8 ">
            <dl className="space-y-6">
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                  Role
                </dt>
                <dd className="mt-2 text-[16px] font-semibold text-ink">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                  Category
                </dt>
                <dd className="mt-2 text-[16px] font-semibold text-ink">
                  {project.category}
                </dd>
              </div>
              {project.year && (
                <div>
                  <dt className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                    Year
                  </dt>
                  <dd className="mt-2 text-[16px] font-semibold text-ink">
                    {project.year}
                  </dd>
                </div>
              )}

              <div>
                <dt className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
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
            </dl>
          </aside>
        </div>
      </Section>

      {/* Design priorities */}
      <Section className="bg-surface py-20 lg:py-28">
        <SectionHeading title="What this work was built to achieve." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {priorities.map((p, i) => (
            <article
              key={p.title}
              className="rounded-[22px] border border-line bg-panel p-7 transition-all duration-300 hover:-translate-y-1 "
            >
              <span className="font-mono text-[12px] font-bold text-accent">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[19px] leading-tight font-semibold text-ink">
                {p.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-slate-muted">
                {p.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      {/* Next project */}
      <Section className="bg-surface pb-20 lg:pb-28">
        <Link
          to={`/projects/${next.id}`}
          className="group relative flex flex-col gap-4 overflow-hidden rounded-[28px] bg-editorial p-9 transition-all duration-300 hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between sm:p-12"
        >
          <div className="relative">
            <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">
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
