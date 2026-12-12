import { socialPosts } from '../data/social'
import SocialGlass from './SocialGlass'
import { Button, ExternalIcon } from './ui'

export default function SocialShowcase({ onGalleryPage = false }: { onGalleryPage?: boolean }) {
  return (
    <div className="social-showcase relative isolate mx-auto mt-10 max-w-[820px] px-6 md:px-10">
      <SocialGlass className="rounded-[28px] px-5 py-10 text-center sm:px-10 sm:py-14">
        <p className="inline-flex rounded-full border border-accent/35 bg-accent/10 px-4 py-2 font-mono text-xs text-ink">
          {socialPosts.length} selected samples
        </p>
        <h2 className="mt-6 text-balance text-[clamp(1.8rem,4.7vw,3.5rem)] leading-[1.06] font-bold">
          200+ client projects. <em className="accent-script">These are the strongest.</em>
        </h2>
        <p className="mx-auto mt-5 max-w-[54ch] leading-relaxed text-ink/85">
          Your industry is different? No problem. I have designed across a wide range of
          categories and can share relevant samples for your niche directly.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to={onGalleryPage ? undefined : '/social#gallery'} href={onGalleryPage ? '#gallery' : undefined}>
            Browse the full selection <ExternalIcon />
          </Button>
          <Button to="/contact" variant="outline">Request samples</Button>
        </div>
      </SocialGlass>
    </div>
  )
}
