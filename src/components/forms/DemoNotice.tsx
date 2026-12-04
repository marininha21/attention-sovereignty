import { FlaskConical } from 'lucide-react';

/** Honest disclosure shown whenever no research endpoint is configured. */
export function DemoNotice({ children }: { children: React.ReactNode }) {
  return (
    <div role="note" className="flex gap-3 rounded-xl border border-[#D7FF3F]/40 bg-[#D7FF3F]/5 p-4 text-base text-[#F5F5F5]">
      <FlaskConical className="mt-1 size-5 shrink-0 text-[#D7FF3F]" aria-hidden="true" />
      <div className="space-y-1">{children}</div>
    </div>
  );
}
