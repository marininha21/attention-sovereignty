import { ArrowDown } from 'lucide-react';
import { ASSETS, BRAND } from '@/config/site';
import { btn } from '@/components/site/buttons';
import { Container, Lime } from '@/components/site/primitives';

export function Hero() {
  const [first, second] = BRAND.taglinePrimary;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Artwork */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[72%]">
        <img
          src={ASSETS.hero}
          alt="A lone figure stands on a misty hilltop at night, looking toward a glowing lime-green horizon framed by a power-button symbol."
          width={1600}
          height={900}
          fetchPriority="high"
          className="size-full object-cover object-[72%_50%] lg:object-right"
        />
        {/* Gradient fades */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent lg:hidden" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:block" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-1/4 bg-gradient-to-t from-ink to-transparent lg:block" />
      </div>

      <Container className="relative -mt-8 pb-20 sm:-mt-16 lg:mt-0 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:pb-32">
        <div className="w-full max-w-2xl lg:py-32">
          {/* Eyebrow */}
          <p className="mb-6 font-[var(--font-display)] text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#C8CBD1] sm:text-xs">
            {BRAND.eyebrow}
          </p>

          {/* Headline */}
          <h1
            id="hero-title"
            className="font-[var(--font-display)] text-[clamp(2.25rem,7vw,5rem)] font-bold leading-[1.0] tracking-tight"
          >
            <span className="block text-[#F5F5F5]">{first}</span>
            <Lime className="block">{second}</Lime>
          </h1>

          {/* Tagline */}
          <p className="mt-8 max-w-lg text-base text-[#C8CBD1] sm:text-lg">
            {BRAND.taglineSecondary}
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#research" className={btn({ size: 'lg' })}>
              Shape the future
            </a>
            <a href="#manifesto" className={btn({ size: 'lg', variant: 'secondary' })}>
              Read the manifesto
              <ArrowDown className="size-5" aria-hidden="true" />
            </a>
          </div>

          {/* Disclaimer */}
          <p className="mt-8 max-w-md text-xs text-[#9AA0AA] sm:text-sm">
            An independent project exploring a better relationship with technology.
          </p>
        </div>
      </Container>
    </section>
  );
}
