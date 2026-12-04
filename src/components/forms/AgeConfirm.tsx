import { FieldError } from '@/components/forms/Field';

/** 18+ confirmation required before anything can be submitted. */
export function AgeConfirm({
  id,
  checked,
  onChange,
  error,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  error?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/10 bg-[#14161A] p-4 text-base text-[#F5F5F5]">
        <input
          id={id}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="mt-1 size-5 shrink-0 accent-[#d7ff3f]"
        />
        <span>
          I am 18 years or older. <span className="text-[#9AA0AA]">During this research phase, only adults should submit responses.</span>
        </span>
      </label>
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
