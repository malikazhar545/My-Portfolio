import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { BrandMark } from './Header'
import { ExternalIcon } from './ui'

const navLinks = [
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About' },
  { to: '/social', label: 'Social Designs' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="footer-scene relative isolate overflow-hidden border-t border-line">

      <div className="relative mx-auto w-full max-w-[1200px] px-6 pt-16 pb-6 md:px-10 xl:px-0">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Link to="/"><BrandMark /></Link>
            <p className="mt-6 max-w-[34ch] text-[15px] leading-[1.65] text-slate-muted">
              {site.tagline}
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
              Navigate
            </p>
            <ul className="mt-5 space-y-1">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="flex min-h-[44px] items-center text-[16px] text-white/85 transition-colors hover:text-accent"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">
              Connect
            </p>
            <ul className="mt-5 space-y-1">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex min-h-[44px] items-center text-[16px] text-white/85 transition-colors hover:text-accent"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-2 text-[16px] text-white/85 transition-colors hover:text-accent"
                >
                  WhatsApp {site.whatsapp}
                  <ExternalIcon />
                </a>
              </li>
              <li>
                <a
                  href={site.resume}
                  download
                  className="flex min-h-[44px] items-center text-[16px] text-white/85 transition-colors hover:text-accent"
                >
                  Download Resume
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/12 pt-6 font-mono text-[12px] tracking-[0.06em] text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Muhammad Azhar Shahzad.</p>
          <p>Designed in Lahore · Available worldwide</p>
        </div>
      </div>
    </footer>
  )
}
