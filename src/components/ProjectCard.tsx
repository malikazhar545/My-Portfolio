import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'
import BrowserPreview from './BrowserPreview'
import { ArrowIcon, ExternalIcon, StatusPill, Tag } from './ui'

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: Project
  featured?: boolean
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[26px] border bg-white p-5 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
        featured
          ? 'border-[#0E86BE]/30 shadow-[0_14px_34px_rgba(10,27,61,.16),0_0_38px_rgba(31,168,224,.16)] hover:shadow-[0_20px_46px_rgba(10,27,61,.24),0_0_44px_rgba(31,168,224,.24)] lg:flex-row lg:items-center lg:gap-10 lg:p-9'
          : 'border-[#0A1B3D]/8 shadow-[0_8px_24px_rgba(10,27,61,.1)] hover:shadow-[0_14px_34px_rgba(10,27,61,.2)]'
      }`}
      style={{ ['--accent' as string]: project.accent }}
    >
      {featured && (
        <span
          aria-hidden
          className="absolute inset-x-8 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, rgba(31,168,224,.85), transparent)',
          }}
        />
      )}

      <div className={featured ? 'lg:w-[56%]' : ''}>
        <div className="overflow-hidden rounded-[24px]">
          <div className="transition-transform duration-500 group-hover:scale-[1.03]">
            <BrowserPreview project={project} size={featured ? 'lg' : 'md'} />
          </div>
        </div>
      </div>

      <div className={`flex flex-1 flex-col ${featured ? 'lg:py-2' : ''}`}>
        <div className="mt-6 flex items-center gap-3 lg:mt-0">
          <span className="font-mono text-[13px] font-bold text-[#0E86BE]">{project.number}</span>
          <span className="h-px flex-1 bg-[#0A1B3D]/10" />
          <span className="font-mono text-[11px] tracking-[0.12em] text-[#4A5A70] uppercase">
            {project.year}
          </span>
        </div>

        {project.status && (
          <div className="mt-4">
            <StatusPill>{project.status}</StatusPill>
          </div>
        )}

        <h3
          className={`mt-4 font-semibold text-[#0A1B3D] ${
            featured ? 'text-[30px] leading-tight lg:text-[38px]' : 'text-[24px] leading-tight'
          }`}
        >
          {project.title}
        </h3>
        <p className="mt-1.5 font-mono text-[11px] tracking-[0.12em] text-[#0E86BE] uppercase">
          {project.category}
        </p>
        <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.6] text-[#4A5A70]">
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
            className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-[#0A1B3D] transition-colors hover:text-[#087EEA]"
          >
            View case study
            <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>

          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit the live ${project.title} website (opens in a new tab)`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#0A1B3D]/12 text-[#0A1B3D] transition-all hover:-translate-y-0.5 hover:border-[#0A1B3D]/35 hover:bg-[#EAF6FC]"
          >
            <ExternalIcon className="h-4 w-4" />
          </a>

          {project.secondaryUrl && (
            <a
              href={project.secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] font-mono text-[12px] tracking-[0.06em] text-[#4A5A70] underline decoration-[#0E86BE]/40 underline-offset-4 transition-colors hover:text-[#0A1B3D] flex items-center"
            >
              Original Figma design
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
