import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Button } from './ui'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/social', label: 'Social Designs' },
  { to: '/contact', label: 'Contact' },
]

export function BrandMark({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <span className="flex items-center gap-3">
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-[14px] font-display text-[15px] font-extrabold tracking-tight ${
          tone === 'light'
            ? 'bg-white text-[#0A1B3D] shadow-[0_6px_18px_rgba(10,27,61,.18)]'
            : 'bg-white text-[#0A1B3D]'
        }`}
      >
        AZ
      </span>
      <span className="leading-[1.1]">
        <span
          className={`block font-sans text-[12px] font-medium ${
            tone === 'light' ? 'text-[#0A1B3D]/70' : 'text-[#BDEBFF]'
          }`}
        >
          Muhammad Azhar
        </span>
        <span
          className={`block font-display text-[15px] font-bold ${
            tone === 'light' ? 'text-[#0A1B3D]' : 'text-white'
          }`}
        >
          Shahzad
        </span>
      </span>
    </span>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-[220ms] ${
        scrolled
          ? 'border-b border-[#0A1B3D]/8 bg-[#EAF6FC]/85 shadow-[0_6px_24px_rgba(10,27,61,.08)] backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between px-6 md:px-10 xl:px-0">
        <Link to="/" aria-label="Muhammad Azhar Shahzad — home" className="shrink-0">
          <BrandMark />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `group relative flex min-h-[44px] items-center px-4 font-sans text-[15px] font-medium transition-colors ${
                  isActive ? 'text-[#0A1B3D]' : 'text-[#0A1B3D]/70 hover:text-[#0A1B3D]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {l.label}
                  <span
                    aria-hidden
                    className={`absolute inset-x-4 bottom-2.5 h-px origin-left bg-[#0A1B3D] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button to="/contact" size="sm">
            Let&apos;s work together
          </Button>
        </div>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[#0A1B3D] text-white transition-transform hover:-translate-y-0.5 lg:hidden"
        >
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? (
              <>
                <path d="M5 5l10 10" />
                <path d="M15 5 5 15" />
              </>
            ) : (
              <>
                <path d="M3 6h14" />
                <path d="M3 12h14" />
              </>
            )}
          </svg>
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden bg-[#0A1B3D] transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? 'max-h-[520px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col px-6 pt-2 pb-8">
          {links.map((l, i) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
              className={({ isActive }) =>
                `flex min-h-[52px] items-center border-b border-white/10 font-display text-[19px] font-semibold transition-all ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                } ${isActive ? 'text-[#78CBF5]' : 'text-white'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Button to="/contact" variant="white" className="mt-7 w-full">
            Let&apos;s work together
          </Button>
        </nav>
      </div>
    </header>
  )
}
