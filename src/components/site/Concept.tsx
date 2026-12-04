import { Container, Badge, Eyebrow, H2, Lime, Section } from '@/components/site/primitives';
import { TOPICS } from '@/content/topics';

export function Concept() {
  return (
    <Section id="experience" labelledBy="concept-title" className="border-t border-white/10 bg-[#14161A]/40">
      <Container>
        <div className="mb-8">
          <Badge>Early product concept</Badge>
        </div>
        <Eyebrow>The Experience</Eyebrow>
        <H2 id="concept-title" className="max-w-4xl">
          What if scrolling had <Lime>a purpose?</Lime>
        </H2>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 text-xl leading-relaxed text-[#C8CBD1] lg:col-span-7">
            <p>
              Imagine a digital experience where short-form content becomes a gateway to curiosity, independent
              thinking, practical skills and real-world discovery.
            </p>
            <p>Explore science, Bitcoin, freedom tech, languages, music, culture, humor and personal growth.</p>
            <ul className="flex flex-wrap gap-2 pt-2" aria-label="Topics to explore">
              {TOPICS.map((t) => (
                <li key={t.id} className="rounded-full border border-white/10 px-4 py-1.5 text-sm text-[#F5F5F5]">
                  {t.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-7 sm:p-9">
              <ul className="space-y-3 font-[var(--font-display)] text-2xl font-bold leading-tight sm:text-3xl">
                <li>No endless feeds.</li>
                <li>No ads.</li>
                <li>No manipulative algorithms.</li>
              </ul>
              <p className="mt-8 border-t border-white/10 pt-6 text-xl text-[#D7FF3F]">
                You decide how much time you want to spend.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-2xl text-sm text-[#9AA0AA]">
          This is a concept, not a released product. Nothing here is for sale, and the demo below uses illustrative
          sample content only.
        </p>
      </Container>
    </Section>
  );
}
