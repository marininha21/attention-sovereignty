import { Check, Copy } from 'lucide-react';
import { MANIFESTO_CLOSING, MANIFESTO_TITLE, PRINCIPLES, manifestoAsText } from '@/content/manifesto';
import { btn } from '@/components/site/buttons';
import { Container, Eyebrow, H2, Lime, Section } from '@/components/site/primitives';
import { useCopy } from '@/hooks/useCopy';

export function Manifesto() {
  const { state, copy } = useCopy();

  return (
    <Section id="manifesto" labelledBy="manifesto-title" className="border-t border-white/10">
      <Container>
        <Eyebrow>Manifesto</Eyebrow>
        <H2 id="manifesto-title" className="max-w-4xl">
          {MANIFESTO_TITLE}
        </H2>

        <ol className="mt-14 grid border-t border-white/10 md:grid-cols-2 md:gap-x-16">
          {PRINCIPLES.map((principle, i) => {
            const isLast = i === PRINCIPLES.length - 1;
            return (
              <li
                key={principle}
                className="group flex items-baseline gap-4 border-b border-white/10 py-5 transition-colors duration-150 sm:gap-6 sm:py-7 md:hover:border-[#D7FF3F]/30"
              >
                <span
                  aria-hidden="true"
                  className={`w-8 shrink-0 font-[var(--font-display)] text-sm font-semibold tabular-nums transition-colors duration-150 sm:w-10 sm:text-base md:group-hover:text-[#D7FF3F] ${isLast ? 'text-[#D7FF3F]' : 'text-[#9AA0AA]'}`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className={`min-w-0 font-[var(--font-display)] text-lg font-semibold leading-snug transition-colors duration-150 sm:text-xl lg:text-2xl md:group-hover:text-[#D7FF3F] ${isLast ? 'text-[#D7FF3F]' : 'text-[#F5F5F5]'}`}
                >
                  {principle}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 max-w-3xl">
          <p className="font-[var(--font-display)] text-[clamp(1.75rem,5vw,3rem)] font-bold leading-tight text-[#F5F5F5]">{MANIFESTO_CLOSING[0]}</p>
          <p className="mt-2 font-[var(--font-display)] text-[clamp(1.75rem,5vw,3rem)] font-bold leading-tight">
            <Lime>{MANIFESTO_CLOSING[1]}</Lime>
          </p>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <button type="button" className={btn({ variant: 'secondary' })} onClick={() => void copy(manifestoAsText())}>
            {state === 'copied' ? <Check className="size-5" aria-hidden="true" /> : <Copy className="size-5" aria-hidden="true" />}
            {state === 'copied' ? 'Copied' : 'Copy manifesto'}
          </button>
          <p role="status" aria-live="polite" className="text-sm text-[#C8CBD1]">
            {state === 'copied' && 'The manifesto is on your clipboard. Share it anywhere.'}
            {state === 'failed' && 'Your browser blocked copying. Please select the text above and copy it manually.'}
          </p>
        </div>
      </Container>
    </Section>
  );
}
