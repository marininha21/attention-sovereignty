import { useId } from 'react';
import type { Option } from '@/content/survey';
import { cn } from '@/lib/utils';

interface ChoiceGroupProps {
  name: string;
  options: readonly Option[];
  multiple?: boolean;
  /** Selected option values (single choice: zero or one entry). */
  value: string[];
  onChange: (next: string[]) => void;
  columns?: 1 | 2;
}

/**
 * Accessible radio / checkbox group rendered as large tap targets.
 * Uses native inputs (visually hidden) so keyboard and screen-reader
 * behaviour is the browser's own.
 */
export function ChoiceGroup({ name, options, multiple = false, value, onChange, columns = 1 }: ChoiceGroupProps) {
  const uid = useId();

  const toggle = (opt: Option) => {
    if (!multiple) return onChange([opt.value]);
    const selected = value.includes(opt.value);
    if (selected) return onChange(value.filter((v) => v !== opt.value));
    if (opt.exclusive) return onChange([opt.value]);
    const exclusiveValues = options.filter((o) => o.exclusive).map((o) => o.value);
    onChange([...value.filter((v) => !exclusiveValues.includes(v)), opt.value]);
  };

  return (
    <div className={cn('grid gap-2', columns === 2 && 'sm:grid-cols-2')}>
      {options.map((opt) => {
        const id = `${uid}-${opt.value}`;
        const checked = value.includes(opt.value);
        return (
          <div key={opt.value}>
            <input
              id={id}
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              value={opt.value}
              checked={checked}
              onChange={() => toggle(opt)}
              className="peer sr-only"
            />
            <label
              htmlFor={id}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-[#14161A] px-4 py-3 text-base text-[#F5F5F5] transition-colors hover:border-white/30 peer-checked:border-[#D7FF3F] peer-checked:bg-[#D7FF3F]/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#D7FF3F]"
            >
              <span
                aria-hidden="true"
                className={cn(
                  'flex size-5 shrink-0 items-center justify-center border',
                  multiple ? 'rounded-md' : 'rounded-full',
                  checked ? 'border-[#D7FF3F] bg-[#D7FF3F]' : 'border-white/40'
                )}
              >
                {checked && (
                  <span className={cn('bg-[#0B0B0D]', multiple ? 'size-2.5 rounded-[2px]' : 'size-2 rounded-full')} />
                )}
              </span>
              <span>{opt.label}</span>
            </label>
          </div>
        );
      })}
    </div>
  );
}
