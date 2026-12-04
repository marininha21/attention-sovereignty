import { ArrowDown } from 'lucide-react';
import { ASSETS, BRAND } from '@/config/site';
import { btn } from '@/components/site/buttons';
import { Container, Lime } from '@/components/site/primitives';

export function Hero() {
  const [first, second, third] = BRAND.taglinePrimary;
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* Artwork: stacked above the copy on mobile, full-bleed on the right for desktop. */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[72%]">
        <img
          src={ASSETS.hero}
          alt="A lone figure stands on a misty hilltop at night, looking toward a glowing lime-green horizon framed by a power-button symbol."
          width={1600}
          height={900}
          fetchPriority="high"
          className="size-full object-cover object-[72%_50%] lg:object-right"
        />
        {/* Fades keep the headline readable on every viewport. */}
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-ink to-transparent lg:hidden" />
        <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-1/2 bg-gradient-to-r from-ink via-ink/70 to-transparent lg:block" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-1/4 bg-gradient-to-t from-ink to-transparent lg:block" />
      </div>

      <Container className="relative -mt-12 pb-20 sm:-mt-20 lg:mt-0 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center lg:pb-24">
        <div className="max-w-2xl lg:py-24">
          <p className="mb-6 font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#C8CBD1] sm:text-sm">
            {BRAND.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="font-[var(--font-display)] text-[2.75rem] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            <span className="block">{first}</span>
            <span className="block">{second}</span>
            <Lime className="block">{third}</Lime>
          </h1>
          <p className="mt-8 max-w-xl text-xl leading-relaxed text-[#F5F5F5] sm:text-2xl">
            Your attention is finite. Your time is non-renewable. Your mind is not a product.
          </p>
          <p className="mt-4 max-w-xl text-lg text-[#C8CBD1]">{BRAND.taglineSecondary}</p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#research" className={btn({ size: 'lg' })}>
              Shape the future
            </a>
            <a href="#manifesto" className={btn({ size: 'lg', variant: 'secondary' })}>
              Read the manifesto
              <ArrowDown className="size-5" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-8 max-w-md text-sm text-[#9AA0AA]">
            An independent, early-stage research project. There is no product yet: we are asking questions first.
          </p>
        </div>
      </Container>
    </section>
  );
}
