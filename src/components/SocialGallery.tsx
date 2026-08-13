import { useCallback, useEffect, useState } from 'react'
import { socialPosts } from '../data/social'
import { ArrowIcon } from './ui'

export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null)
  const open = useCallback((i: number) => setIndex(i), [])
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback(
    (delta: number) =>
      setIndex((i) => (i === null ? i : (i + delta + socialPosts.length) % socialPosts.length)),
    [],
  )
  return { index, open, close, step }
}

export function Lightbox({
  index,
  onClose,
  onStep,
}: {
  index: number | null
  onClose: () => void
  onStep: (delta: number) => void
}) {
  useEffect(() => {
    if (index === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [index, onClose, onStep])

  if (index === null) return null
  const post = socialPosts[index]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Social media design sample ${index + 1} of ${socialPosts.length}`}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#03102D]/92 p-4 backdrop-blur-md sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/12"
      >
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M5 5l10 10M15 5 5 15" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Previous design"
        onClick={(e) => {
          e.stopPropagation()
          onStep(-1)
        }}
        className="absolute left-3 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/12 sm:left-8"
      >
        <ArrowIcon className="rotate-180" />
      </button>

      <figure className="relative max-h-full" onClick={(e) => e.stopPropagation()}>
        <img
          src={post.src}
          alt={`Social media design sample ${index + 1}`}
          className="max-h-[78vh] w-auto rounded-[20px] border border-white/15 shadow-[0_24px_60px_rgba(3,16,45,.6)]"
        />
        <figcaption className="mt-4 text-center font-mono text-[11px] tracking-[0.18em] text-[#78CBF5] uppercase">
          {String(index + 1).padStart(2, '0')} / {String(socialPosts.length).padStart(2, '0')}
        </figcaption>
      </figure>

      <button
        type="button"
        aria-label="Next design"
        onClick={(e) => {
          e.stopPropagation()
          onStep(1)
        }}
        className="absolute right-3 flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/12 sm:right-8"
      >
        <ArrowIcon />
      </button>
    </div>
  )
}

export function SocialGrid({
  onSelect,
  limit,
}: {
  onSelect: (index: number) => void
  limit?: number
}) {
  const posts = limit ? socialPosts.slice(0, limit) : socialPosts
  return (
    <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {posts.map((post, i) => (
        <li key={post.id}>
          <button
            type="button"
            onClick={() => onSelect(i)}
            aria-label={`Open social media design sample ${i + 1}`}
            className="group relative block aspect-[4/5] w-full cursor-zoom-in overflow-hidden rounded-[20px] border border-[#0A1B3D]/8 bg-[#EAF6FC] shadow-[0_8px_24px_rgba(10,27,61,.1)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(10,27,61,.22)]"
          >
            <img
              src={post.src}
              alt={`Social media design sample ${i + 1}`}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <span
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-[#03102D]/55 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
            <span
              aria-hidden
              className="absolute bottom-3 left-3 font-mono text-[11px] tracking-[0.16em] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              {String(i + 1).padStart(2, '0')}
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
