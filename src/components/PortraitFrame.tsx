import { useState } from 'react'
import portrait from '../imports/image_1.png'

export default function PortraitFrame({
  badge,
  className = '',
  priority = false,
}: {
  badge?: { value: string; label: string }
  className?: string
  priority?: boolean
}) {
  const [failed, setFailed] = useState(false)

  return (
    <figure className={`relative ${className}`}>
      <div className="portrait-panel relative isolate aspect-[4/4.7] overflow-hidden rounded-[1.5rem] border border-line">
        <div aria-hidden="true" className="glass-ribbons">
          <span />
          <span />
        </div>
        {failed ? (
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
            <img src="/azhar-logo.svg" alt="" width={112} height={112} />
          </div>
        ) : (
          <img
            src={portrait}
            alt="Muhammad Azhar Shahzad"
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            onError={() => setFailed(true)}
            className="portrait-photo absolute inset-x-0 bottom-0 mx-auto h-[96%] w-full object-contain object-bottom"
          />
        )}
      </div>
      {badge && (
        <figcaption className="absolute bottom-4 left-4 rounded-xl border border-line bg-canvas/90 px-4 py-3">
          <span className="block font-display text-xl font-bold text-accent">{badge.value}</span>
          <span className="text-xs text-slate-muted">{badge.label}</span>
        </figcaption>
      )}
    </figure>
  )
}
