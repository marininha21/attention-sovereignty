import { TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';
import { STORAGE_KEYS } from '@/config/site';
import { isDemoMode } from '@/lib/submission';
import { Container, Section } from '@/components/site/primitives';

function Notice({ children }: { children: ReactNode }) {
  return (
    <div role="note" className="mb-10 flex gap-3 rounded-xl border border-[#D7FF3F]/40 bg-[#D7FF3F]/5 p-4 text-base text-[#F5F5F5]">
      <TriangleAlert className="mt-1 size-5 shrink-0 text-[#D7FF3F]" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}

/**
 * Simplified privacy section for the static site.
 * The operator must complete and review this before public launch.
 * No imprint is generated here — that is a jurisdiction-specific obligation
 * the operator must handle separately.
 */
export function Legal() {
  const demo = isDemoMode();
  return (
    <Section id="privacy" labelledBy="privacy-title" className="border-t border-white/10 py-16 md:py-24">
      <Container className="max-w-3xl">
        <Notice>
          <strong>Draft for the operator.</strong> Review and complete before public launch. This is not legal advice.
          Have a qualified professional check the final text for your jurisdiction.
        </Notice>
        <h2 id="privacy-title" className="font-[var(--font-display)] text-3xl font-bold sm:text-4xl">
          Privacy
        </h2>

        <div className="mt-8 space-y-8 text-base leading-relaxed text-[#C8CBD1]">
          <div>
            <h3 className="mb-2 font-[var(--font-display)] text-lg font-semibold text-[#F5F5F5]">The short version</h3>
            <ul className="list-disc space-y-2 pl-5">
              <li>No cookies. No advertising. No analytics. No third-party tracking scripts.</li>
              <li>No account required to browse. We never ask for a Nostr private key (nsec). Do not enter one here.</li>
              <li>
                Survey draft answers are saved in your browser&apos;s local storage (
                <code>{STORAGE_KEYS.surveyDraft}</code>) so you don&apos;t lose them. They stay on your device.
              </li>
              <li>
                Demo bookmarks are stored in local storage (<code>{STORAGE_KEYS.bookmarks}</code>). Never sent anywhere.
              </li>
              <li>
                {demo ? (
                  <>
                    <strong className="text-[#F5F5F5]">Currently nothing is transmitted.</strong> No endpoint is configured —
                    this site is in demo mode.
                  </>
                ) : (
                  <>
                    When you submit a form, its content is sent once over HTTPS to the project&apos;s research
                    endpoint. Survey answers, creator interest and early-access contacts are sent as separate
                    requests and are never linked to each other. Nothing is published as a public Nostr event.
                  </>
                )}
              </li>
              <li>
                Hosting: this site is served as a static Nsite via Nostr relays and Blossom servers. Those
                infrastructure operators may see connection data (IP address, timestamps) when you load the site;
                the site operator does not control this.
              </li>
              <li>
                Fonts are served from the system font stack. No font CDN requests are made. The Tailwind CSS runtime
                used to style this page is loaded from <code>esm.sh</code> — that CDN may log connection metadata.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-[var(--font-display)] text-lg font-semibold text-[#F5F5F5]">Age</h3>
            <p>During this research phase only adults aged 18 or older should submit responses.</p>
          </div>

          <div>
            <h3 className="mb-2 font-[var(--font-display)] text-lg font-semibold text-[#F5F5F5]">Contact and legal notices</h3>
            <p>
              Operator contact details, applicable legal notices (imprint, right of withdrawal, etc.) and the full
              data protection information required under applicable law are the operator&apos;s responsibility and must
              be added before this site is made public.
            </p>
          </div>

          <p className="text-sm text-[#9AA0AA]">
            Attention Sovereignty is an early-stage research project. Nothing on this site is financial advice or an
            offer to sell any product or service.
          </p>
        </div>
      </Container>
    </Section>
  );
}
