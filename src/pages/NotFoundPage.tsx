import { Button, Eyebrow } from '../components/ui'

export default function NotFoundPage() {
  return (
    <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-editorial pt-[76px]">
      <div className="relative mx-auto w-full max-w-[1200px] px-6 py-20 md:px-10 xl:px-0">
        <div className="max-w-[620px]">
          <Eyebrow>404</Eyebrow>
          <h1 className="mt-6 text-balance text-[38px] leading-[1.05] font-bold text-ink sm:text-[52px] lg:text-[64px]">
            This page is not part of the design system.
          </h1>
          <p className="mt-6 max-w-[48ch] text-[18px] leading-[1.68] text-slate-muted">
            Return to the portfolio and continue exploring the selected work.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/">Go home</Button>
            <Button to="/projects" variant="outline">
              View projects
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
