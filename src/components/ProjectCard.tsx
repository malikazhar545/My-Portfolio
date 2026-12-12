import { Link } from "react-router-dom"

import type { Project } from "../data/projects"

import BrowserPreview from "./BrowserPreview"

import { ArrowIcon, ExternalIcon, Tag } from "./ui"

export default function ProjectCard({
  project,

  featured = false,
}: {
  project: Project

  featured?: boolean
}) {
  return (
    <article
      className={`project-glass glass-surface group relative flex flex-col overflow-hidden rounded-[26px] p-5 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
        featured
          ? "border-accent/30 lg:flex-row lg:items-center lg:gap-10 lg:p-9"
          : ""
      }`}
      style={{ ["--accent" as string]: project.accent }}
    >
      {featured && (
        <span
          aria-hidden
          className="absolute inset-x-8 top-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
          }}
        />
      )}

      <div className={featured ? "lg:w-[56%]" : ""}>
        <div className="overflow-hidden rounded-[24px]">
          <div className="transition-transform duration-500 group-hover:scale-[1.03]">
            <BrowserPreview project={project} size={featured ? "lg" : "md"} />
          </div>
        </div>
      </div>

      <div className={`flex flex-1 flex-col ${featured ? "lg:py-2" : ""}`}>
        <div className="mt-6 flex items-center gap-3 lg:mt-0">
          <span className="font-mono text-[13px] font-bold text-accent">
            {project.number}
          </span>
          <span className="h-px flex-1 bg-canvas" />
          <span className="font-mono text-[11px] tracking-[0.12em] text-slate-muted uppercase">
            {project.year}
          </span>
        </div>

        <h3
          className={`mt-4 font-semibold text-ink ${
            featured
              ? "text-[30px] leading-tight lg:text-[38px]"
              : "text-[24px] leading-tight"
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-1.5 font-mono text-[11px] tracking-[0.12em] text-accent uppercase">
          {project.category}
        </p>
        <p className="mt-3 text-[14px] font-semibold text-ink">
          {project.role}
        </p>
        <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.6] text-slate-muted">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tools.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink transition-colors hover:text-accent"
          >
            View case study
            <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit the live ${project.title} website (opens in a new tab)`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line text-ink transition-all hover:-translate-y-0.5 hover:border-line hover:bg-panel"
          >
            <ExternalIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  )
}
