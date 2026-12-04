import { useMemo, useState } from "react"

import { Glow, Orbit, StarField } from "../components/Celestial"

import CTASection from "../components/CTASection"

import ProjectCard from "../components/ProjectCard"

import { Eyebrow, Section } from "../components/ui"

import { projects } from "../data/projects"

const filters = ["All", "UI/UX", "WordPress", "Web Design"] as const

export default function ProjectsPage() {
  const [active, setActive] = useState<typeof filters[number]>("All")

  const visible = useMemo(
    () =>
      active === "All" ? projects : projects.filter((p) => p.filter === active),

    [active],
  )

  return (
    <>
      <section className="relative overflow-hidden bg-[#EAF6FC] pt-[76px]">
        <StarField count={16} seed={210} tone="light" avoid={[10, 90]} />
        <Orbit
          className="-top-40 -left-28 h-[560px] w-[560px]"
          stroke="#0A1B3D"
          opacity={0.14}
        />
        <Glow
          className="-top-16 right-[8%]"
          color="rgba(31,168,224,.26)"
          blur={90}
          size={320}
        />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-20 md:px-10 lg:py-28 xl:px-0">
          <div className="max-w-[880px] animate-rise">
            <Eyebrow>Selected projects</Eyebrow>
            <h1 className="mt-6 text-balance text-[42px] leading-[1.02] font-bold text-[#0A1B3D] sm:text-[58px] lg:text-[78px]">
              Web experiences designed to feel clear, modern, and useful.
            </h1>
            <p className="mt-7 max-w-[62ch] text-[18px] leading-[1.68] text-[#4A5A70] lg:text-[21px]">
              {projects.length} projects I designed as a Senior UI/UX Designer,
              spanning products, websites, and e-commerce. Explore each case
              study and its live experience.
            </p>
          </div>
        </div>
      </section>

      <Section className="bg-white py-14 lg:py-20">
        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap gap-3"
        >
          {filters.map((f) => {
            const isActive = f === active

            return (
              <button
                key={f}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(f)}
                className={`min-h-[44px] rounded-full border px-6 font-sans text-[14px] font-semibold transition-all hover:-translate-y-0.5 ${
                  isActive
                    ? "border-[#0A1B3D] bg-[#0A1B3D] text-white shadow-[0_8px_24px_rgba(10,27,61,.2)]"
                    : "border-[#0A1B3D]/18 bg-white text-[#0A1B3D] hover:border-[#0A1B3D]/45"
                }`}
              >
                {f}
                <span
                  className={`ml-2 font-mono text-[11px] ${
                    isActive ? "text-[#78CBF5]" : "text-[#4A5A70]"
                  }`}
                >
                  {f === "All"
                    ? projects.length
                    : projects.filter((p) => p.filter === f).length}
                </span>
              </button>
            )
          })}
        </div>

        <p aria-live="polite" className="sr-only">
          Showing {visible.length} projects for {active}.
        </p>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </Section>

      <CTASection />
    </>
  )
}
