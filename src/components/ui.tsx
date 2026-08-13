import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-sans font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 disabled:opacity-50 disabled:pointer-events-none hover:-translate-y-0.5'

const sizes = {
  md: 'min-h-[48px] px-6 text-[15px]',
  sm: 'min-h-[44px] px-5 text-[14px]',
}

const variants = {
  navy: 'bg-[#0A1B3D] text-white shadow-[0_8px_24px_rgba(10,27,61,.22)] hover:bg-[#031B55] hover:shadow-[0_14px_34px_rgba(10,27,61,.3)] focus-visible:outline-[#0A1B3D]',
  white:
    'bg-white text-[#0A1B3D] shadow-[0_8px_24px_rgba(10,27,61,.16)] hover:shadow-[0_14px_34px_rgba(10,27,61,.24)] focus-visible:outline-white',
  outline:
    'border border-[#0A1B3D]/35 text-[#0A1B3D] hover:border-[#0A1B3D] hover:bg-[#0A1B3D]/5 focus-visible:outline-[#0A1B3D]',
  ghost:
    'border border-white/35 text-white bg-white/8 backdrop-blur-sm hover:bg-white/16 hover:border-white/60 focus-visible:outline-white',
}

type ButtonProps = {
  children: ReactNode
  variant?: keyof typeof variants
  size?: keyof typeof sizes
  to?: string
  href?: string
  external?: boolean
  className?: string
  type?: 'button' | 'submit'
  onClick?: () => void
  download?: boolean
}

export function Button({
  children,
  variant = 'navy',
  size = 'md',
  to,
  href,
  external,
  className = '',
  type = 'button',
  onClick,
  download,
}: ButtonProps) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        download={download}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
        {external && <ExternalIcon />}
      </a>
    )
  }
  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  )
}

export function ExternalIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M6 3h7v7" />
      <path d="M13 3 3.5 12.5" />
    </svg>
  )
}

export function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 16"
      width="18"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M1 8h17M12 2l6 6-6 6" />
    </svg>
  )
}

export function Eyebrow({
  children,
  tone = 'navy',
  className = '',
}: {
  children: ReactNode
  tone?: 'navy' | 'light' | 'cyan'
  className?: string
}) {
  const colors = {
    navy: 'text-[#0A1B3D]',
    light: 'text-[#BDEBFF]',
    cyan: 'text-[#0E86BE]',
  }
  return (
    <p
      className={`font-mono text-[11px] uppercase tracking-[0.22em] ${colors[tone]} ${className}`}
    >
      <span className="mr-2 inline-block h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-[#7B5CF0] align-middle" />
      {children}
    </p>
  )
}

export function Tag({
  children,
  tone = 'cyan',
}: {
  children: ReactNode
  tone?: 'cyan' | 'white' | 'navy' | 'dark'
}) {
  const tones = {
    cyan: 'bg-[#EAF6FC] text-[#0A1B3D] border-[#0A1B3D]/8',
    white: 'bg-white text-[#0A1B3D] border-[#0A1B3D]/10',
    navy: 'bg-[#0A1B3D] text-white border-transparent',
    dark: 'bg-white/8 text-[#DFF5FF] border-white/18',
  }
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.08em] ${tones[tone]}`}
    >
      {children}
    </span>
  )
}

export function StatusPill({
  children,
  tone = 'light',
}: {
  children: ReactNode
  tone?: 'light' | 'dark'
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.1em] uppercase ${
        tone === 'dark'
          ? 'border-white/22 bg-white/8 text-[#DFF5FF]'
          : 'border-[#7B5CF0]/25 bg-[#7B5CF0]/8 text-[#0A1B3D]'
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full rounded-full bg-[#7B5CF0] opacity-70" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#A98BFF]" />
      </span>
      {children}
    </span>
  )
}

export function Section({
  children,
  className = '',
  id,
}: {
  children: ReactNode
  className?: string
  id?: string
}) {
  return (
    <section id={id} className={`relative overflow-hidden ${className}`}>
      <div className="relative mx-auto w-full max-w-[1200px] px-6 md:px-10 xl:px-0">{children}</div>
    </section>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  tone = 'navy',
  align = 'left',
  action,
}: {
  eyebrow?: string
  title: ReactNode
  body?: string
  tone?: 'navy' | 'inverse'
  align?: 'left' | 'center'
  action?: ReactNode
}) {
  const inverse = tone === 'inverse'
  return (
    <div
      className={`flex flex-col gap-6 ${
        align === 'center' ? 'items-center text-center' : 'lg:flex-row lg:items-end lg:justify-between'
      }`}
    >
      <div className={align === 'center' ? 'max-w-[760px]' : 'max-w-[720px]'}>
        {eyebrow && <Eyebrow tone={inverse ? 'light' : 'navy'}>{eyebrow}</Eyebrow>}
        <h2
          className={`mt-4 text-balance text-[34px] leading-[1.06] font-semibold sm:text-[44px] lg:text-[56px] ${
            inverse ? 'text-white' : 'text-[#0A1B3D]'
          }`}
        >
          {title}
        </h2>
        {body && (
          <p
            className={`mt-5 max-w-[620px] text-[17px] leading-[1.65] ${
              inverse ? 'text-[#BDEBFF]' : 'text-[#4A5A70]'
            } ${align === 'center' ? 'mx-auto' : ''}`}
          >
            {body}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
