import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ASSETS, BRAND } from '@/config/site';
import { btn } from '@/components/site/buttons';
import { Container } from '@/components/site/primitives';
import { cn } from '@/lib/utils';

const LINKS = [
  { href: '#manifesto', label: 'Manifesto' },
  { href: '#experience', label: 'The Experience' },
  { href: '#research', label: 'Research' },
  { href: '#creators', label: 'Creators' },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0D]/90 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-[#D7FF3F] focus:px-4 focus:py-2 focus:font-semibold focus:text-[#0B0B0D]"
      >
        Skip to content
      </a>
      <Container className="flex h-16 items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3" aria-label={`${BRAND.name}, back to top`}>
          <img src={ASSETS.logo} alt="" width={36} height={36} className="size-9 rounded-full" />
          <span className="font-[var(--font-display)] text-base font-bold tracking-tight sm:text-lg">{BRAND.name}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-[0.95rem] text-[#C8CBD1] transition-colors hover:text-[#D7FF3F]">
              {l.label}
            </a>
          ))}
          <a href="#research" className={btn({ size: 'sm' })}>
            Shape the future
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/10 text-[#F5F5F5] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </Container>

      <nav
        id="mobile-menu"
        aria-label="Primary mobile"
        className={cn('border-t border-white/10 bg-[#0B0B0D] md:hidden', open ? 'block' : 'hidden')}
      >
        <Container className="flex flex-col gap-1 py-4">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-3 font-[var(--font-display)] text-lg font-semibold text-[#F5F5F5] hover:text-[#D7FF3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7FF3F]"
            >
              {l.label}
            </a>
          ))}
          <a href="#research" onClick={() => setOpen(false)} className={cn(btn({ size: 'md' }), 'mt-3 w-full')}>
            Shape the future
          </a>
        </Container>
      </nav>
    </header>
  );
}
