import { useState } from 'react'
import { Button, Eyebrow, ExternalIcon, Section, StatusPill } from '../components/ui'
import { site } from '../data/site'

const projectTypes = [
  'Website design',
  'UI/UX design',
  'WordPress / Elementor',
  'Social media design',
  'Remote design role',
  'Other',
]

const fieldClass =
  'w-full rounded-[14px] border border-line bg-surface px-4 py-3.5 font-sans text-[16px] text-ink transition-colors placeholder:text-slate-muted/55 focus:border-accent focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-accent/25'

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    type: projectTypes[0],
    details: '',
  })
  const [error, setError] = useState<string | null>(null)

  const update = (key: keyof typeof form) => (value: string) =>
    setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.details.trim()) {
      setError('Please add your name, email, and a short description of the project.')
      return
    }
    setError(null)
    const subject = `${form.type} enquiry — ${form.name}`
    const body = `Name: ${form.name}\nEmail: ${form.email}\nProject type: ${form.type}\n\n${form.details}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`
  }

  const methods = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, external: false },
    { label: 'WhatsApp', value: site.whatsapp, href: site.whatsappHref, external: true },
    { label: 'Location', value: site.location },
  ]

  return (
    <>
      <section className="relative overflow-hidden bg-editorial pt-[76px]">
        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-20 md:px-10 lg:py-28 xl:px-0">
          <div className="max-w-[860px] animate-rise">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-6 text-balance text-[42px] leading-[1.02] font-bold text-ink sm:text-[58px] lg:text-[76px]">
              Let&apos;s talk about <em className="accent-script">your project.</em>
            </h1>
            <p className="mt-7 max-w-[62ch] text-[18px] leading-[1.68] text-slate-muted lg:text-[21px]">
              Available for remote design roles, freelance projects, website work, and ongoing
              creative support for international clients.
            </p>
          </div>
        </div>
      </section>

      <Section className="contact-scene isolate bg-surface py-20 lg:py-28">
        <div className="contact-orbit" aria-hidden="true" />
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <StatusPill>Open to opportunities</StatusPill>
            <h2 className="mt-6 text-balance text-[30px] leading-[1.1] font-semibold text-ink sm:text-[40px]">
              Tell me what you&apos;re building.
            </h2>
            <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.7] text-slate-muted">
              Share your goals, timeline, and the type of design support you need. I&apos;ll review
              the details and respond with the best next step.
            </p>

            <ul className="mt-10 space-y-4">
              {methods.map((m) => (
                <li key={m.label}>
                  <div className="rounded-[20px] border border-line bg-panel p-6 transition-all hover:-translate-y-0.5 ">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                      {m.label}
                    </p>
                    {m.href ? (
                      <a
                        href={m.href}
                        {...(m.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="mt-2 inline-flex min-h-[32px] items-center gap-2 text-[17px] font-semibold text-ink underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent"
                      >
                        {m.value}
                        {m.external && <ExternalIcon />}
                      </a>
                    ) : (
                      <p className="mt-2 text-[17px] font-semibold text-ink">{m.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Button href={site.resume} download variant="outline">
                Download resume
              </Button>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="contact-panel glass-surface relative z-10 rounded-[28px] p-7 sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-[14px] font-semibold text-ink">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  className={fieldClass}
                  value={form.name}
                  onChange={(e) => update('name')(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-[14px] font-semibold text-ink">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={fieldClass}
                  value={form.email}
                  onChange={(e) => update('email')(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="type" className="mb-2 block text-[14px] font-semibold text-ink">
                Project type
              </label>
              <select
                id="type"
                name="type"
                className={`${fieldClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" fill="none" stroke="%23b9b1aa" stroke-width="1.6"><path d="M1 1.5 6 6.5 11 1.5"/></svg>')] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10`}
                value={form.type}
                onChange={(e) => update('type')(e.target.value)}
              >
                {projectTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>

            <div className="mt-5">
              <label
                htmlFor="details"
                className="mb-2 block text-[14px] font-semibold text-ink"
              >
                Project details
              </label>
              <textarea
                id="details"
                name="details"
                rows={6}
                className={`${fieldClass} resize-y`}
                value={form.details}
                onChange={(e) => update('details')(e.target.value)}
                required
              />
            </div>

            {error && (
              <p role="alert" className="mt-4 text-[14px] font-medium text-[#ff9998]">
                {error}
              </p>
            )}

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button type="submit" className="w-full sm:w-auto">
                Prepare email
              </Button>
              <p className="text-[13px] leading-relaxed text-slate-muted">
                This form opens your email app with the enquiry already prepared.
              </p>
            </div>
          </form>
        </div>
      </Section>
    </>
  )
}
