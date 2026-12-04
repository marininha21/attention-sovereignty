import { Container, Eyebrow, H2, Lime, Section } from '@/components/site/primitives';

export function Problem() {
  return (
    <Section id="problem" labelledBy="problem-title" className="border-t border-white/10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow>The problem</Eyebrow>
            <H2 id="problem-title">
              Your attention is <Lime>not for sale.</Lime>
            </H2>
          </div>
          <div className="space-y-6 text-xl leading-relaxed text-[#C8CBD1] lg:col-span-6 lg:pt-14">
            <p>Most digital platforms are designed to keep you watching, scrolling and coming back.</p>
            <p>Their business models depend on capturing as much of your attention as possible.</p>
            <p className="font-[var(--font-display)] text-2xl font-semibold text-[#F5F5F5] sm:text-3xl">What if technology worked differently?</p>
            <p>
              What if the best digital experience was the one that respected your time, enriched your mind and knew
              when to let you go?
            </p>
            <p className="font-[var(--font-display)] text-2xl font-semibold text-[#D7FF3F] sm:text-3xl">We are exploring an alternative.</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
