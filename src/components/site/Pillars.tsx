import { Container, Eyebrow, Section } from '@/components/site/primitives';
import { ASSETS } from '@/config/site';

export function Pillars() {
  return (
    <Section id="pillars" labelledBy="pillars-title" className="border-t border-white/10 bg-[#14161A]/40">
      <Container>
        <Eyebrow as="h2" id="pillars-title">
          The three pillars of sovereignty
        </Eyebrow>

        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          <div className="grid gap-5 lg:col-span-2">
            <article className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-7 sm:p-8">
              <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#9AA0AA]">Financial sovereignty</p>
              <h3 className="mt-5 font-[var(--font-display)] text-3xl font-bold leading-tight sm:text-4xl">Own your money.</h3>
              <p className="mt-3 text-lg text-[#C8CBD1]">Bitcoin.</p>
            </article>
            <article className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-7 sm:p-8">
              <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#9AA0AA]">Digital sovereignty</p>
              <h3 className="mt-5 font-[var(--font-display)] text-3xl font-bold leading-tight sm:text-4xl">Own your data.</h3>
              <p className="mt-3 text-lg text-[#C8CBD1]">Freedom tech.</p>
            </article>
          </div>

          <article className="relative overflow-hidden rounded-2xl border border-[#D7FF3F]/60 bg-[#14161A] p-8 sm:p-12 lg:col-span-3 lg:flex lg:flex-col lg:justify-end">
            <img
              src={ASSETS.hero}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 size-full object-cover object-[75%_50%] opacity-35"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-surface via-surface/70 to-surface/20" />
            <div className="relative lg:pt-52">
              <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#D7FF3F]">Attention sovereignty</p>
              <h3 className="mt-5 font-[var(--font-display)] text-5xl font-bold leading-[1.02] tracking-tight text-[#D7FF3F] sm:text-6xl lg:text-7xl">
                Own your mind.
              </h3>
              <p className="mt-4 text-xl text-[#F5F5F5]">Intentional technology.</p>
            </div>
          </article>
        </div>
      </Container>
    </Section>
  );
}
