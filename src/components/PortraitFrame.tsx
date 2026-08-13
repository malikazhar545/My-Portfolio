import { useState } from 'react'
import portraitDefault from '../imports/image_1.png'
import { Orbit, StarField } from './Celestial'

/**
 * Portrait composition. The supplied photograph is a transparent cutout, so it
 * sits directly on the celestial navy panel — unaltered, bottom-anchored, with
 * the light bloom behind rather than over the face. Falls back to a branded
 * monogram if the asset ever fails to load.
 */
export default function PortraitFrame({
  src = portraitDefault,
  alt = 'Muhammad Azhar Shahzad, UI/UX, web and graphic designer',
  badge,
  className = '',
}: {
  src?: string
  alt?: string
  badge?: { value: string; label: string }
  className?: string
}) {
  const [failed, setFailed] = useState(false)
  const showPhoto = Boolean(src) && !failed
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden
        className="absolute -inset-10 rounded-full"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,255,255,.85) 0%, rgba(189,235,255,.45) 42%, transparent 72%)',
          filter: 'blur(24px)',
        }}
      />
      <Orbit
        className="-top-14 -left-16 h-[420px] w-[420px] sm:h-[520px] sm:w-[520px]"
        stroke="#0A1B3D"
        opacity={0.22}
      />

      <div className="relative overflow-hidden rounded-[30px] border border-[#0A1B3D]/25 bg-[#0A1B3D] shadow-[0_16px_40px_rgba(3,16,45,.34),0_0_32px_rgba(31,168,224,.24)]">
        <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#78CBF5] to-transparent" />
        {showPhoto ? (
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-celestial-dark">
            <div className="dotgrid-white absolute inset-0 opacity-45" aria-hidden />
            <StarField count={14} seed={61} avoid={[18, 100]} />
            {/* Bloom sits behind the subject, never across the face */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-[78%]"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 78%, rgba(189,235,255,.5) 0%, rgba(31,168,224,.28) 42%, transparent 72%)',
                filter: 'blur(14px)',
              }}
            />
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onError={() => setFailed(true)}
              className="absolute inset-x-0 bottom-0 mx-auto h-[92%] w-auto max-w-none object-contain object-bottom"
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-24"
              style={{
                background: 'linear-gradient(to top, rgba(3,16,45,.85), transparent)',
              }}
            />
          </div>
        ) : (
          <div className="relative flex aspect-[4/5] w-full items-center justify-center bg-celestial-dark">
            <div className="dotgrid-white absolute inset-0 opacity-60" aria-hidden />
            <div className="relative text-center">
              <span className="font-display text-[86px] leading-none font-extrabold text-white/92 sm:text-[104px]">
                AZ
              </span>
              <p className="mt-3 font-mono text-[11px] tracking-[0.22em] text-[#78CBF5] uppercase">
                Portrait pending
              </p>
              <p className="mx-auto mt-2 max-w-[24ch] font-sans text-[13px] leading-relaxed text-white/60">
                Drop the professional photo into /public and pass it as{' '}
                <span className="font-mono">src</span>.
              </p>
            </div>
          </div>
        )}
      </div>

      {badge && (
        <div className="absolute -bottom-6 -left-4 rounded-[20px] border border-[#0A1B3D]/8 bg-white px-5 py-4 shadow-[0_14px_34px_rgba(10,27,61,.2)] sm:-left-8">
          <p className="font-display text-[26px] leading-none font-bold text-[#0A1B3D]">
            {badge.value}
          </p>
          <p className="mt-1 font-mono text-[10px] tracking-[0.16em] text-[#4A5A70] uppercase">
            {badge.label}
          </p>
        </div>
      )}
    </div>
  )
}

export function LabelCard({
  label,
  value,
  className = '',
}: {
  label: string
  value: string
  className?: string
}) {
  return (
    <div
      className={`rounded-[16px] border border-white/60 bg-white/85 px-4 py-3 shadow-[0_8px_24px_rgba(10,27,61,.15)] backdrop-blur-md ${className}`}
    >
      <p className="font-mono text-[10px] tracking-[0.18em] text-[#4A5A70] uppercase">{label}</p>
      <p className="mt-0.5 font-display text-[15px] font-semibold text-[#0A1B3D]">{value}</p>
    </div>
  )
}
