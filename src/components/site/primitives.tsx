import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Page-width wrapper with consistent gutters. */
export function Container({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('mx-auto w-full max-w-6xl px-5 sm:px-8', className)} {...props} />;
}

/** A page section with consistent vertical rhythm and an anchor id. */
export function Section({
  id,
  className,
  children,
  labelledBy,
  ...props
}: ComponentProps<'section'> & { labelledBy?: string }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn('relative py-20 md:py-32', className)} {...props}>
      {children}
    </section>
  );
}

/** Small uppercase label with a lime rule. */
export function Eyebrow({
  children,
  className,
  as: Tag = 'p',
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: 'p' | 'h2';
  id?: string;
}) {
  return (
    <Tag
      id={id}
      className={cn('mb-6 flex items-center gap-3 font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[#C8CBD1] sm:text-sm', className)}
    >
      <span aria-hidden="true" className="h-px w-8 bg-[#D7FF3F]" />
      {children}
    </Tag>
  );
}

/** Lime-highlighted inline text. */
export function Lime({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('text-[#D7FF3F]', className)}>{children}</span>;
}

/** Section heading (h2). */
export function H2({ className, ...props }: ComponentProps<'h2'>) {
  return (
    <h2
      className={cn('font-[var(--font-display)] text-4xl font-bold leading-[1.05] tracking-tight text-[#F5F5F5] sm:text-5xl md:text-6xl', className)}
      {...props}
    />
  );
}

/** Visible label for demo / early-stage disclosures. */
export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-[#D7FF3F]/40 bg-[#D7FF3F]/10 px-3 py-1 font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.14em] text-[#D7FF3F]',
        className
      )}
    >
      {children}
    </span>
  );
}
