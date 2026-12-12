import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'
import WhatsAppWidget from './WhatsAppWidget'

const titles: Record<string, string> = {
  '/': 'Muhammad Azhar Shahzad | UI/UX, Web & Graphic Designer',
  '/about': 'About | Muhammad Azhar Shahzad',
  '/projects': 'Selected Projects | Muhammad Azhar Shahzad',
  '/social': 'Social Media Designs | Muhammad Azhar Shahzad',
  '/contact': 'Contact | Muhammad Azhar Shahzad',
}

const DESCRIPTION =
  'Portfolio of Muhammad Azhar Shahzad, a Lahore-based remote UI/UX, web, WordPress, and graphic designer creating modern digital experiences for international clients.'

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

export default function RootLayout() {
  const { pathname } = useLocation()

  useEffect(() => {
    const title = titles[pathname] ?? 'Muhammad Azhar Shahzad | UI/UX, Web & Graphic Designer'
    document.title = title
    setMeta('name', 'description', DESCRIPTION)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', DESCRIPTION)
    setMeta('property', 'og:type', 'website')
  }, [pathname])

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-canvas focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppWidget />
      <ScrollRestoration />
    </div>
  )
}
