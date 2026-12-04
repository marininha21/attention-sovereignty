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
              <li key={principle} className="flex items-baseline gap-5 border-b border-white/10 py-6 sm:gap-7 sm:py-8">
                <span
                  aria-hidden="true"
                  className={`w-9 shrink-0 font-[var(--font-display)] text-base font-semibold tabular-nums sm:w-11 sm:text-lg ${isLast ? 'text-[#D7FF3F]' : 'text-[#9AA0AA]'}`}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className={`font-[var(--font-display)] text-xl font-semibold leading-snug sm:text-2xl ${isLast ? 'text-[#D7FF3F]' : 'text-[#F5F5F5]'}`}>
                  {principle}
                </span>
              </li>
            );
          })}
        </ol>

        <div className="mt-20 max-w-3xl">
          <p className="font-[var(--font-display)] text-3xl font-bold leading-tight text-[#F5F5F5] sm:text-5xl">{MANIFESTO_CLOSING[0]}</p>
          <p className="mt-2 font-[var(--font-display)] text-3xl font-bold leading-tight sm:text-5xl">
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
