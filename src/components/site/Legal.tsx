import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { STORAGE_KEYS } from '@/config/site';
import { isDemoMode } from '@/lib/submission';
import { Container, Section } from '@/components/site/primitives';
import { btn } from '@/components/site/buttons';
import { cn } from '@/lib/utils';

export function Legal() {
  const demo = isDemoMode();
  const [open, setOpen] = useState(false);

  return (
    <Section id="privacy" labelledBy="privacy-title" className="border-t border-white/10 py-12 md:py-16">
      <Container className="max-w-3xl">
        {/* Compact toggle */}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="privacy-content"
          className="flex w-full items-center justify-between gap-4 rounded-xl border border-white/10 px-5 py-4 text-left transition-colors hover:border-white/20"
        >
          <h2 id="privacy-title" className="font-[var(--font-display)] text-base font-semibold text-[#C8CBD1]">
            Privacy
          </h2>
          {open ? (
            <ChevronUp className="size-5 shrink-0 text-[#9AA0AA]" aria-hidden="true" />
          ) : (
            <ChevronDown className="size-5 shrink-0 text-[#9AA0AA]" aria-hidden="true" />
          )}
        </button>

        <div
          id="privacy-content"
          hidden={!open}
          className={cn('mt-4 space-y-5 rounded-xl border border-white/10 p-5 text-sm leading-relaxed text-[#C8CBD1] sm:p-6')}
        >
          <p className="font-[var(--font-display)] text-base font-semibold text-[#F5F5F5]">Privacy matters.</p>

          <p>
            This is an early-stage research prototype. No account is required to browse it.
          </p>

          <ul className="space-y-2.5 pl-4">
            <li>
              Demo preferences and draft survey answers may be stored locally in your browser
              (keys: <code className="text-xs text-[#9AA0AA]">{STORAGE_KEYS.surveyDraft}</code>,{' '}
              <code className="text-xs text-[#9AA0AA]">{STORAGE_KEYS.bookmarks}</code>). They stay on your device.
            </li>
            <li>
              {demo ? (
                <>
                  <strong className="text-[#F5F5F5]">Currently nothing is transmitted.</strong> No submission endpoint
                  is configured — the site is running in demo mode.
                </>
              ) : (
                <>
                  Research responses are only transmitted if a functional submission service is configured and you
                  explicitly choose to submit them. Survey answers and creator interest forms are sent as separate
                  requests and are never published as public Nostr events.
                </>
              )}
            </li>
            <li>We do not request your Nostr private key. Never enter an nsec here.</li>
            <li>
              Hosting and infrastructure providers (Nostr relays, Blossom file servers) may process connection
              metadata when you load the site. The site operator does not control this.
            </li>
            <li>
              The Tailwind CSS runtime used to style this page is loaded from <code className="text-xs text-[#9AA0AA]">esm.sh</code> — that CDN may log connection metadata.
            </li>
          </ul>

          <p>
            Age: during this research phase, only adults aged 18 or older should submit responses.
          </p>

          <p className="text-xs text-[#9AA0AA]">
            Attention Sovereignty is an early-stage research project. Nothing on this site is financial advice or an
            offer to sell any product or service. Operator contact details, applicable legal notices and full data
            protection information required under applicable law must be added before this site is made public.
          </p>
        </div>
      </Container>
    </Section>
  );
}
