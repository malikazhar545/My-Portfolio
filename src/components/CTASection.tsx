import { site } from '../data/site'
import { Button, ExternalIcon, Section } from './ui'

export default function CTASection() {
  return (
    <Section className="border-t border-line bg-editorial py-20 lg:py-28">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-[clamp(2.75rem,7vw,6rem)] leading-[.96] font-black">
            Let’s build <em className="accent-script">together.</em>
          </h2>
          <p className="mt-5 max-w-lg text-slate-muted">
            Available for website, product design, and ongoing creative work.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button to="/contact">Discuss your project <ExternalIcon /></Button>
          <Button href={site.resume} download variant="outline">Download résumé</Button>
        </div>
      </div>
    </Section>
  )
}
