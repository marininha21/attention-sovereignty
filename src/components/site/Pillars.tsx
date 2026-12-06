import { Container, Eyebrow, Section } from '@/components/site/primitives';
import { ASSETS } from '@/config/site';

export function Pillars() {
  return (
    <Section id="pillars" labelledBy="pillars-title" className="border-t border-white/10 bg-[#14161A]/40">
      <Container>
        <Eyebrow as="h2" id="pillars-title">
          Three principles. One freedom.
        </Eyebrow>

        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          {/* Two smaller cards — stack on mobile, 2-col on small tablets */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1">
            <article className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-6 sm:p-8">
              <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#9AA0AA]">Digital sovereignty</p>
              <h3 className="mt-4 font-[var(--font-display)] text-2xl font-bold leading-tight sm:text-3xl">Own your data.</h3>
              <p className="mt-3 text-base text-[#C8CBD1] lg:text-lg">Privacy, independence and control over your digital identity.</p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-6 sm:p-8">
              <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#9AA0AA]">Intentional living</p>
              <h3 className="mt-4 font-[var(--font-display)] text-2xl font-bold leading-tight sm:text-3xl">Own your time.</h3>
              <p className="mt-3 text-base text-[#C8CBD1] lg:text-lg">Use technology to enrich your life, not replace it.</p>
            </article>
          </div>

          {/* Featured card */}
          <article className="relative min-h-[280px] overflow-hidden rounded-2xl border border-[#D7FF3F]/60 bg-[#14161A] p-8 sm:min-h-[320px] sm:p-10 lg:col-span-3 lg:flex lg:min-h-0 lg:flex-col lg:justify-end lg:p-12">
            <img
              src={ASSETS.hero}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[75%_50%] opacity-35"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-surface via-surface/60 to-surface/10" />
            <div className="relative lg:pt-52">
              <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#D7FF3F]">Attention sovereignty</p>
              <h3 className="mt-4 font-[var(--font-display)] text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.02] tracking-tight text-[#D7FF3F]">
                Own your attention.
              </h3>
              <p className="mt-4 text-lg text-[#F5F5F5] sm:text-xl">Choose what deserves your time, energy and focus.</p>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}
