import { Container, Eyebrow, H2, Lime, Section } from '@/components/site/primitives';

export function Problem() {
  return (
    <Section id="problem" labelledBy="problem-title" className="border-t border-white/10">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow>The problem</Eyebrow>
            <H2 id="problem-title">
              Your attention is <Lime>not for sale.</Lime>
            </H2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-[#C8CBD1] sm:text-xl lg:col-span-6 lg:pt-14">
            <p>
              Many of today's digital platforms are designed to maximize engagement. The longer we watch, scroll and
              return, the more valuable our attention becomes to their business models.
            </p>
            <p className="font-[var(--font-display)] text-xl font-semibold text-[#F5F5F5] sm:text-2xl">
              But what if technology worked differently?
            </p>
            <p>
              What if digital experiences were designed to respect our time, support our curiosity and strengthen our
              ability to make conscious choices?
            </p>
            <p className="font-[var(--font-display)] text-xl font-semibold text-[#D7FF3F] sm:text-2xl">
              We are exploring an alternative.
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
