import { ExternalLink } from 'lucide-react';
import { btn } from '@/components/site/buttons';
import { Container, Eyebrow, H2, Lime, Section } from '@/components/site/primitives';
import { CONTACT } from '@/config/site';
import { getNostrProfileLink } from '@/lib/nostrLinks';

export function Community() {
  const profile = getNostrProfileLink();

  return (
    <Section id="community" labelledBy="community-title" className="border-t border-white/10 bg-[#14161A]/40">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Community</Eyebrow>
            <H2 id="community-title">
              A movement <Lime>before</Lime> a platform.
            </H2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-[#C8CBD1] sm:text-xl lg:col-span-5 lg:pt-14">
            <p>
              We believe that open technology, independent creators, digital privacy and individual autonomy matter.
            </p>
            <p>
              We are starting on Nostr to explore a different relationship between humans and technology.
            </p>
            <p>
              Join the conversation. Challenge our assumptions. Help shape what comes next.
            </p>

            <div className="pt-4">
              {profile ? (
                <a href={profile.href} target="_blank" rel="noopener noreferrer" className={btn({ size: 'lg' })}>
                  Follow on Nostr
                  <ExternalLink className="size-5" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <div>
                  <button type="button" disabled className={btn({ size: 'lg' })}>
                    Follow on Nostr
                  </button>
                  <p className="mt-3 text-sm text-[#9AA0AA]">
                    Coming soon: the project's Nostr profile has not been configured yet.
                  </p>
                </div>
              )}
              {CONTACT.email && (
                <p className="mt-5 text-base">
                  Prefer email?{' '}
                  <a className="text-[#D7FF3F] underline underline-offset-4" href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
