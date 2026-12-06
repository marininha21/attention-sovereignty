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

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 text-lg leading-relaxed text-[#C8CBD1] sm:text-xl lg:col-span-7">
            <p>Imagine a different kind of digital experience.</p>
            <p>
              Short videos, visual stories, fascinating ideas, practical skills and meaningful entertainment.
              Discover something new. Follow your curiosity. Explore a subject more deeply. Have fun.
            </p>
            <p>
              Without endless feeds, advertising or algorithms designed to keep you watching against your intentions.
            </p>
            <p className="text-[#F5F5F5]">
              You decide what to explore, how deeply to explore it and how much time you want to spend.
            </p>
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
              <p className="mt-3 text-base text-[#9AA0AA]">
                Not every digital interaction needs to be productive to be valuable.
                Entertainment, humor and curiosity matter too.
              </p>
            </div>
          </div>
        </div>

        <p className="mt-10 max-w-2xl text-sm text-[#9AA0AA]">
          This is a concept, not a released product. The demo below uses illustrative sample content to show the idea in action.
        </p>
      </Container>
    </Section>
  );
}
