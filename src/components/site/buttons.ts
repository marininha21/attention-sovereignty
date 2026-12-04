import { cva, type VariantProps } from 'class-variance-authority';

/** Shared button look for <button> and <a>. */
export const btn = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-[var(--font-display)] font-semibold tracking-tight transition-colors disabled:pointer-events-none disabled:opacity-50 select-none whitespace-nowrap',
  {
    variants: {
      variant: {
        primary: 'bg-[#D7FF3F] text-[#0B0B0D] hover:bg-[#B8FF66] active:bg-[#B8FF66]',
        secondary: 'border border-white/25 text-[#F5F5F5] hover:border-[#D7FF3F] hover:text-[#D7FF3F]',
        ghost: 'text-[#C8CBD1] hover:text-[#F5F5F5]',
        quiet: 'border border-white/10 bg-[#14161A] text-[#C8CBD1] hover:border-white/30 hover:text-[#F5F5F5]',
      },
      size: {
        sm: 'min-h-10 px-4 text-sm',
        md: 'min-h-12 px-6 text-base',
        lg: 'min-h-14 px-8 text-lg',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  }
);

export type ButtonStyleProps = VariantProps<typeof btn>;
