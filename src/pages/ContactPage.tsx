import { useState } from 'react'
import { Glow, Orbit, StarField } from '../components/Celestial'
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
  'w-full rounded-[14px] border border-[#0A1B3D]/15 bg-white px-4 py-3.5 font-sans text-[16px] text-[#101820] transition-colors placeholder:text-[#4A5A70]/55 focus:border-[#0E86BE] focus:outline-none focus-visible:outline-none'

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
      <section className="relative overflow-hidden bg-[#EAF6FC] pt-[76px]">
        <StarField count={16} seed={512} tone="light" avoid={[10, 90]} />
        <Orbit className="-top-40 -right-28 h-[560px] w-[560px]" stroke="#0A1B3D" opacity={0.14} />
        <Glow className="-top-12 left-[10%]" color="rgba(31,168,224,.26)" blur={90} size={320} />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 py-20 md:px-10 lg:py-28 xl:px-0">
          <div className="max-w-[860px] animate-rise">
            <Eyebrow>Contact</Eyebrow>
            <h1 className="mt-6 text-balance text-[42px] leading-[1.02] font-bold text-[#0A1B3D] sm:text-[58px] lg:text-[76px]">
              Let&apos;s create something clear, modern, and effective.
            </h1>
            <p className="mt-7 max-w-[62ch] text-[18px] leading-[1.68] text-[#4A5A70] lg:text-[21px]">
              Available for remote design roles, freelance projects, website work, and ongoing
              creative support for international clients.
            </p>
          </div>
        </div>
      </section>

      <Section className="bg-white py-20 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <StatusPill>Open to opportunities</StatusPill>
            <h2 className="mt-6 text-balance text-[30px] leading-[1.1] font-semibold text-[#0A1B3D] sm:text-[40px]">
              Tell me what you&apos;re building.
            </h2>
            <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.7] text-[#4A5A70]">
              Share your goals, timeline, and the type of design support you need. I&apos;ll review
              the details and respond with the best next step.
            </p>

            <ul className="mt-10 space-y-4">
              {methods.map((m) => (
                <li key={m.label}>
                  <div className="rounded-[20px] border border-[#0A1B3D]/8 bg-[#EAF6FC] p-6 transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(10,27,61,.12)]">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-[#0E86BE] uppercase">
                      {m.label}
                    </p>
                    {m.href ? (
                      <a
                        href={m.href}
                        {...(m.external
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                        className="mt-2 inline-flex min-h-[32px] items-center gap-2 text-[17px] font-semibold text-[#0A1B3D] underline decoration-[#0E86BE]/40 underline-offset-4 transition-colors hover:text-[#087EEA]"
                      >
                        {m.value}
                        {m.external && <ExternalIcon />}
                      </a>
                    ) : (
                      <p className="mt-2 text-[17px] font-semibold text-[#0A1B3D]">{m.value}</p>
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
            className="rounded-[28px] border border-[#0A1B3D]/8 bg-[#EAF6FC] p-7 shadow-[0_14px_34px_rgba(10,27,61,.12)] sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-[14px] font-semibold text-[#0A1B3D]">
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
                <label htmlFor="email" className="mb-2 block text-[14px] font-semibold text-[#0A1B3D]">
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
              <label htmlFor="type" className="mb-2 block text-[14px] font-semibold text-[#0A1B3D]">
                Project type
              </label>
              <select
                id="type"
                name="type"
                className={`${fieldClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8" fill="none" stroke="%230A1B3D" stroke-width="1.6"><path d="M1 1.5 6 6.5 11 1.5"/></svg>')] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10`}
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
                className="mb-2 block text-[14px] font-semibold text-[#0A1B3D]"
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
              <p role="alert" className="mt-4 text-[14px] font-medium text-[#B4232A]">
                {error}
              </p>
            )}

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button type="submit" className="w-full sm:w-auto">
                Prepare email
              </Button>
              <p className="text-[13px] leading-relaxed text-[#4A5A70]">
                This form opens your email app with the enquiry already prepared.
              </p>
            </div>
          </form>
        </div>
      </Section>
    </>
  )
}
