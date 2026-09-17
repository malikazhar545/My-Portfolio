import { useEffect, useState } from 'react'
import type { Project } from '../data/projects'

function hostOf(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, '')
  } catch {
    return url
  }
}

/**
 * Real screenshots of the live sites. mShots renders captures asynchronously,
 * so the first request can come back empty — we retry, then fall through to a
 * second provider, then to the branded panel.
 */
/** Browser zoom the live sites are designed for. */
const ZOOM = 0.8

type ShotProvider = {
  src: (url: string, width: number, retry: number) => string
  attempts: number
  /** How long to wait for an answer before moving on (ms). */
  timeout?: number
  /** True when the provider answered with a "still rendering" placeholder. */
  isPlaceholder?: (img: HTMLImageElement) => boolean
}

const lightProviders: ShotProvider[] = [
  {
    src: (url, w, n) =>
      `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=${w}&h=${Math.round(w * 0.66)}&r=${n}`,
    // A site mShots hasn't captured yet (e.g. a newly added project) can take
    // 20–40s, so keep asking for a while before giving up on it.
    attempts: 10,
    // While rendering, mShots returns a 400×300 "Generating Preview…" image.
    isPlaceholder: (img) => img.naturalWidth === 400 && img.naturalHeight === 300,
  },
  {
    src: (url, w) => `https://image.thum.io/get/width/${w}/${url}`,
    attempts: 1,
  },
]

/**
 * mShots and thum.io can only capture the light theme, so dark previews go
 * through Microlink, which emulates prefers-color-scheme: dark. Its free tier
 * is rate-limited, so the project's saved screenshot backs it up.
 */
function providersFor(project: Project, target: string): ShotProvider[] {
  if (project.previewTheme !== 'dark') return lightProviders
  const saved = target === project.url ? project.previewImage : undefined
  return [
    {
      src: (url, w) =>
        `https://api.microlink.io/?url=${encodeURIComponent(url)}&screenshot=true&meta=false&colorScheme=dark&viewport.width=${w}&viewport.height=${Math.round(w * 0.66)}&viewport.deviceScaleFactor=1&waitForTimeout=2500&embed=screenshot.url`,
      attempts: 1,
      timeout: 20000,
    },
    ...(saved ? [{ src: () => saved, attempts: 1 }] : lightProviders),
  ]
}

/** Maps a flat step onto the provider and retry it belongs to. */
function locate(providers: ShotProvider[], step: number) {
  let rest = step
  for (let i = 0; i < providers.length; i++) {
    if (rest < providers[i].attempts) return { providerIndex: i, retry: rest }
    rest -= providers[i].attempts
  }
  return { providerIndex: providers.length - 1, retry: 0 }
}

/** Branded panel shown while the capture loads, or if it never arrives. */
function FallbackPanel({ project }: { project: Project }) {
  const accent = project.accent
  return (
    <div
      className="absolute inset-0"
      style={{ background: `linear-gradient(150deg, #FFFFFF 0%, #F3FAFE 46%, ${accent}14 100%)` }}
    >
      <div className="dotgrid-navy absolute inset-0 opacity-45" aria-hidden />
      <div
        aria-hidden
        className="absolute -right-16 -bottom-20 h-56 w-56 rounded-full"
        style={{ background: `${accent}30`, filter: 'blur(70px)' }}
      />
      <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <span
            className="rounded-md px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-white uppercase"
            style={{ background: accent }}
          >
            {project.number}
          </span>
          <div className="flex gap-1.5" aria-hidden>
            {[24, 18, 22].map((w, i) => (
              <span key={i} className="h-1.5 rounded-full bg-[#0A1B3D]/12" style={{ width: w }} />
            ))}
          </div>
        </div>
        <div className="max-w-[80%]">
          <p className="font-display text-[20px] leading-tight font-semibold text-[#0A1B3D] sm:text-[26px]">
            {project.title}
          </p>
          <p className="mt-1.5 font-mono text-[11px] tracking-[0.1em] text-[#4A5A70] uppercase">
            {project.category}
          </p>
        </div>
        <div className="flex items-end gap-3" aria-hidden>
          <span className="h-10 flex-1 rounded-lg bg-[#0A1B3D]/6" />
          <span className="h-14 flex-1 rounded-lg bg-[#0A1B3D]/9" />
          <span className="h-8 flex-1 rounded-lg" style={{ background: `${accent}2E` }} />
          <span className="h-12 flex-1 rounded-lg bg-[#0A1B3D]/6" />
        </div>
      </div>
    </div>
  )
}

export default function BrowserPreview({
  project,
  size = 'md',
  className = '',
  url,
}: {
  project: Project
  size?: 'md' | 'lg'
  className?: string
  /** Override the captured URL (used for the Provilynx design/live comparison). */
  url?: string
}) {
  const target = url ?? project.url
  // These sites are built for a 90% browser zoom, so capture a proportionally
  // wider viewport — rendered into the same frame, the result reads as 90%.
  const width = Math.round((size === 'lg' ? 1400 : 1000) / ZOOM)

  // `step` walks through provider × retry until something renders.
  const [step, setStep] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  // The provider answered, but only with its "still rendering" placeholder.
  const [rendering, setRendering] = useState(false)

  const dark = project.previewTheme === 'dark'
  const providers = providersFor(project, target)
  const { providerIndex, retry } = locate(providers, step)
  const provider = providers[providerIndex]
  const lastStep = providers.reduce((n, p) => n + p.attempts, 0) - 1

  const advance = () => (step >= lastStep ? setFailed(true) : setStep((s) => s + 1))

  // Reset when the captured target changes.
  useEffect(() => {
    setStep(0)
    setLoaded(false)
    setFailed(false)
    setRendering(false)
  }, [target])

  // mShots renders in the background; give it time, then ask again. Poll
  // quickly once it has told us it's rendering, and slowly if it hasn't answered.
  useEffect(() => {
    if (loaded || failed || step >= lastStep) return
    const t = setTimeout(
      () => {
        setRendering(false)
        setStep((s) => s + 1)
      },
      rendering ? 4000 : (provider.timeout ?? 12000),
    )
    return () => clearTimeout(t)
  }, [step, loaded, failed, rendering, lastStep, provider.timeout])

  return (
    <div
      className={`overflow-hidden rounded-[24px] border shadow-[0_8px_24px_rgba(10,27,61,.15)] ${
        dark ? 'border-white/10 bg-[#0B0D12]' : 'border-[#0A1B3D]/10 bg-white'
      } ${className}`}
    >
      <div
        className={`flex items-center gap-3 border-b px-4 py-3 ${
          dark ? 'border-white/8 bg-[#14171F]' : 'border-[#0A1B3D]/8 bg-[#F5FAFD]'
        }`}
      >
        <div className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`h-2.5 w-2.5 rounded-full ${dark ? 'bg-white/15' : 'bg-[#E1E7EF]'}`}
            />
          ))}
        </div>
        <div
          className={`flex min-w-0 flex-1 items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] ring-1 ${
            dark
              ? 'bg-[#0B0D12] text-[#A3ABBD] ring-white/8'
              : 'bg-white text-[#4A5A70] ring-[#0A1B3D]/6'
          }`}
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full"
            style={{ background: project.accent }}
          />
          <span className="truncate">{hostOf(target)}</span>
        </div>
        <span
          className={`hidden shrink-0 rounded-md border px-2 py-1 font-mono text-[10px] tracking-[0.08em] sm:block ${
            dark ? 'border-white/10 text-[#A3ABBD]' : 'border-[#0A1B3D]/10 text-[#4A5A70]'
          }`}
        >
          {Math.round(ZOOM * 100)}%
        </span>
      </div>

      <div
        className={`relative ${size === 'lg' ? 'aspect-[16/10]' : 'aspect-[16/11]'} overflow-hidden ${
          dark ? 'bg-[#0B0D12]' : 'bg-[#F3FAFE]'
        }`}
      >
        {/* The light branded panel would flash before a dark capture, so dark previews only use it as a last resort. */}
        {(dark ? failed : !loaded || failed) && <FallbackPanel project={project} />}

        {!failed && (
          <img
            key={step}
            src={provider.src(target, width, retry + 1)}
            alt={`Screenshot of the live ${project.title} website`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={(e) => {
              // Keep the branded panel up; the timer below asks again.
              if (provider.isPlaceholder?.(e.currentTarget)) return setRendering(true)
              setLoaded(true)
            }}
            onError={advance}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-500 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        )}

        {!loaded && !failed && (
          <span
            aria-hidden
            className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-[#0A1B3D]/8"
          >
            <span className="animate-marquee-left block h-full w-[200%] bg-gradient-to-r from-transparent via-[#1FA8E0] to-transparent [animation-duration:1.6s]" />
          </span>
        )}
      </div>
    </div>
  )
}
