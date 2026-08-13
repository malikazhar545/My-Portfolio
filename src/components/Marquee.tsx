import type { ReactNode } from 'react'
import { socialPosts, socialRows, type SocialPost } from '../data/social'

export function Marquee({
  children,
  reverse = false,
  duration = 42,
  className = '',
}: {
  children: ReactNode
  reverse?: boolean
  duration?: number
  className?: string
}) {
  return (
    <div
      className={`group relative flex overflow-hidden ${className}`}
      style={{
        maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)',
      }}
      aria-hidden
    >
      <div
        className={`flex w-max shrink-0 ${
          reverse ? 'animate-marquee-right' : 'animate-marquee-left'
        } group-hover:[animation-play-state:paused]`}
        style={{ animationDuration: `${duration}s` }}
      >
        {children}
        {children}
      </div>
    </div>
  )
}

/** Slim skills band with violet separator dots. */
export function SkillsMarquee({ items }: { items: string[] }) {
  const row = (
    <div className="flex items-center">
      {items.map((s) => (
        <span key={s} className="flex items-center whitespace-nowrap">
          <span className="px-6 font-sans text-[15px] font-medium text-[#0A1B3D]/85">{s}</span>
          <span className="h-1.5 w-1.5 rounded-full bg-[#7B5CF0]/70" />
        </span>
      ))}
    </div>
  )
  return (
    <div className="border-y border-[#0A1B3D]/8 bg-[#EAF6FC] py-5">
      <Marquee duration={46}>{row}</Marquee>
      <span className="sr-only">Skills: {items.join(', ')}</span>
    </div>
  )
}

/** A real 4:5 client social design. */
export function SocialCard({
  post,
  index,
  onSelect,
  tabIndex,
}: {
  post: SocialPost
  index: number
  onSelect?: (index: number) => void
  /** Marquee rows are aria-hidden, so their cards stay out of the tab order. */
  tabIndex?: number
}) {
  const inner = (
    <>
      <img
        src={post.src}
        alt={`Social media design sample ${index + 1}`}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 group-hover/card:scale-[1.05]"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#03102D]/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
      />
    </>
  )

  const shell =
    'group/card relative mx-3 aspect-[4/5] w-[168px] shrink-0 overflow-hidden rounded-[20px] border border-white/15 bg-[#03102D] sm:w-[200px]'

  if (!onSelect) return <div className={shell}>{inner}</div>

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={`Open social media design sample ${index + 1}`}
      tabIndex={tabIndex}
      className={`${shell} cursor-zoom-in transition-shadow hover:shadow-[0_0_32px_rgba(31,168,224,.4)]`}
    >
      {inner}
    </button>
  )
}

export function SocialMarqueeRows({
  rows = 3,
  onSelect,
}: {
  rows?: number
  onSelect?: (index: number) => void
}) {
  const grouped = socialRows(rows)
  const config = [
    { reverse: false, duration: 78, opacity: 'opacity-55' },
    { reverse: true, duration: 66, opacity: 'opacity-100' },
    { reverse: false, duration: 88, opacity: 'opacity-55' },
  ].slice(0, rows)

  return (
    <div className="flex flex-col gap-4">
      {config.map((c, r) => (
        <Marquee key={r} reverse={c.reverse} duration={c.duration} className={c.opacity}>
          <div className="flex">
            {grouped[r].map((post) => (
              <SocialCard
                key={post.id}
                post={post}
                index={socialPosts.indexOf(post)}
                onSelect={onSelect}
                tabIndex={-1}
              />
            ))}
          </div>
        </Marquee>
      ))}
    </div>
  )
}
