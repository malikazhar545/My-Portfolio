import type { Project } from "../data/projects"
import "./ProjectPreview.css"

/** Original Vynuro covers and device presentation, served locally. */
export default function BrowserPreview({
  project,
  className = "",
  size = "md",
}: {
  project: Project
  className?: string
  size?: "md" | "lg"
}) {
  const stage = ["blue", "sky", "ink", "mist"][(Number(project.number) - 1) % 4]
  const cover = (
    <img
      src={project.previewImage}
      alt={`${project.title} UI/UX design preview`}
      loading={size === "lg" ? "eager" : "lazy"}
      decoding="async"
      width="1440"
      height="900"
    />
  )
  return (
    <div className={`vynuro-preview ${className}`}>
      <div className={`m-stage is-${stage}`}>
        <div className="m-stage-glow" aria-hidden="true" />
        {project.previewStyle === "flat" ? (
          <div className="m-flat-shot is-laptop">{cover}</div>
        ) : (
          <div className="m-laptop">
            <div className="m-laptop-lid">
              <div className="m-laptop-cam" aria-hidden="true" />
              <div className="m-laptop-screen">{cover}</div>
            </div>
            <div className="m-laptop-base" aria-hidden="true" />
          </div>
        )}
      </div>
    </div>
  )
}
