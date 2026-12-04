import type { ComponentProps, ReactNode } from 'react';
import { cn } from '@/lib/utils';

/** Inline validation message, announced to assistive tech. */
export function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-sm font-medium text-[#ff8a8a]">
      {children}
    </p>
  );
}

/** A fieldset with legend, hint and error, focusable for error summaries. */
export function Fieldset({
  id,
  legend,
  hint,
  error,
  required,
  children,
  index,
}: {
  id: string;
  legend: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
  index?: number;
}) {
  return (
    <fieldset
      id={id}
      tabIndex={-1}
      aria-describedby={error ? `${id}-error` : hint ? `${id}-hint` : undefined}
      aria-invalid={error ? true : undefined}
      className="min-w-0 border-0 p-0 outline-offset-8"
    >
      <legend className="mb-3 flex gap-4 font-[var(--font-display)] text-xl font-semibold leading-snug text-[#F5F5F5] sm:text-2xl">
        {index !== undefined && (
          <span aria-hidden="true" className="shrink-0 text-[#D7FF3F] tabular-nums">
            {String(index).padStart(2, '0')}
          </span>
        )}
        <span>
          {legend}
          {required && <span className="sr-only"> (required)</span>}
        </span>
      </legend>
      {hint && (
        <p id={`${id}-hint`} className={cn('mb-3 text-sm text-[#9AA0AA]', index !== undefined && 'sm:pl-10')}>
          {hint}
        </p>
      )}
      <div className={cn(index !== undefined && 'sm:pl-10')}>
        {children}
        <FieldError id={`${id}-error`}>{error}</FieldError>
      </div>
    </fieldset>
  );
}

const inputBase =
  'w-full rounded-xl border bg-[#14161A] px-4 py-3 text-base text-[#F5F5F5] placeholder:text-[#9AA0AA] transition-colors focus-visible:border-[#D7FF3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7FF3F]';

/** Labelled text input / textarea / select wrapper. */
export function TextField({
  id,
  label,
  hint,
  error,
  required,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: (props: { id: string; 'aria-describedby'?: string; 'aria-invalid'?: true; className: string }) => ReactNode;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block font-[var(--font-display)] text-base font-semibold text-[#F5F5F5]">
        {label}
        {required ? <span className="sr-only"> (required)</span> : <span className="ml-2 text-sm font-normal text-[#9AA0AA]">optional</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mb-2 text-sm text-[#9AA0AA]">
          {hint}
        </p>
      )}
      {children({
        id,
        'aria-describedby': describedBy,
        'aria-invalid': error ? true : undefined,
        className: cn(inputBase, error ? 'border-[#ff8a8a]' : 'border-white/10'),
      })}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}

export const textInputProps = { autoComplete: 'off', autoCapitalize: 'off', spellCheck: false } satisfies ComponentProps<'input'>;
