import type { ReactNode } from 'react'

export default function SocialGlass({
  className = '',
  children,
}: {
  className?: string
  children: ReactNode
}) {
  return (
    <div
      className={`social-glass glass-surface relative ${className}`}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return
        const card = event.currentTarget
        const bounds = card.getBoundingClientRect()
        card.style.setProperty('--light-x', `${event.clientX - bounds.left}px`)
        card.style.setProperty('--light-y', `${event.clientY - bounds.top}px`)
      }}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty('--light-x')
        currentTarget.style.removeProperty('--light-y')
      }}
    >
      {children}
    </div>
  )
}
