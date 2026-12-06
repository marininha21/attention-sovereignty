import { ASSETS, BRAND } from '@/config/site';
import { Container } from '@/components/site/primitives';

const LINKS = [
  { href: '#manifesto', label: 'Manifesto' },
  { href: '#research', label: 'Research' },
  { href: '#creators', label: 'Creators' },
  { href: '#community', label: 'Nostr' },
  { href: '#privacy', label: 'Privacy' },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-14">
      <Container>
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <img src={ASSETS.logo} alt="" width={40} height={40} className="size-10 rounded-full" loading="lazy" />
              <span className="font-[var(--font-display)] text-xl font-bold">{BRAND.name}</span>
            </div>
            <p className="mt-5 font-[var(--font-display)] text-lg font-semibold text-[#D7FF3F]">
              {BRAND.brandSignature}
            </p>
            <p className="mt-2 text-sm text-[#9AA0AA]">{BRAND.closingLine}</p>
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 text-[#C8CBD1]">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="inline-block py-1 transition-colors hover:text-[#D7FF3F]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-[#9AA0AA] sm:flex-row sm:justify-between">
          <p>An independent early-stage research project. No ads. No trackers.</p>
          <p>
            <a href="https://shakespeare.diy" target="_blank" rel="noopener noreferrer" className="hover:text-[#D7FF3F]">
              Vibed with Shakespeare
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
