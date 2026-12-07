import { useState, type FormEvent } from 'react';
import { AgeConfirm } from '@/components/forms/AgeConfirm';
import { TextField, textInputProps } from '@/components/forms/Field';
import { btn } from '@/components/site/buttons';
import { submitEarlyAccessToFormstr } from '@/lib/formstr';
import { validateContact } from '@/lib/contact';

type Status =
  | { type: 'idle' }
  | { type: 'sending' }
  | { type: 'submitted' }
  | { type: 'failed'; message: string };

/**
 * Optional early-access signup. Deliberately separate from the survey so
 * anonymous answers are never tied to a contact address.
 * Submits via Formstr / Nostr (kind 1069, ephemeral key, NIP-44 encrypted).
 */
export function EarlyAccessForm() {
  const [contact, setContact] = useState('');
  const [adult, setAdult] = useState(false);
  const [errors, setErrors] = useState<{ contact?: string; adult?: string }>({});
  const [status, setStatus] = useState<Status>({ type: 'idle' });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const check = validateContact(contact);
    const next = {
      contact: check.ok ? undefined : check.error,
      adult: adult ? undefined : 'Please confirm that you are 18 or older.',
    };
    setErrors(next);
    if (next.contact || next.adult) {
      document.getElementById(next.contact ? 'ea-contact' : 'ea-adult')?.focus();
      return;
    }
    if (!check.ok) return;

    setStatus({ type: 'sending' });
    const result = await submitEarlyAccessToFormstr(check.value);
    if (result.status === 'submitted') {
      setStatus({ type: 'submitted' });
      setContact('');
      setAdult(false);
    } else {
      setStatus({ type: 'failed', message: result.message });
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5" aria-labelledby="early-access-title">
      <h3 id="early-access-title" className="font-[var(--font-display)] text-2xl font-bold">
        Stay in the loop
      </h3>
      <p className="text-[#C8CBD1]">
        Leave an email address or a Nostr public key (npub) if you would like a heads-up when this moves forward.
        Entirely optional and separate from the survey.
      </p>

      <TextField id="ea-contact" label="Email or npub" required error={errors.contact}>
        {(p) => (
          <input
            {...p}
            {...textInputProps}
            type="text"
            inputMode="email"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="you@example.com or npub1…"
            maxLength={200}
          />
        )}
      </TextField>
      <p className="text-sm text-[#9AA0AA]">Public keys only. Never enter a private key (nsec).</p>

      <AgeConfirm id="ea-adult" checked={adult} onChange={setAdult} error={errors.adult} />

      <button type="submit" className={btn({ variant: 'secondary' })} disabled={status.type === 'sending'}>
        {status.type === 'sending' ? 'Publishing to Nostr…' : 'Sign up via Nostr'}
      </button>

      <div role="status" aria-live="polite">
        {status.type === 'submitted' && (
          <p className="rounded-xl border border-[#D7FF3F]/40 bg-[#D7FF3F]/5 p-4 text-[#F5F5F5]">
            Thank you. Your contact was published to Nostr, separately from any survey answers.
          </p>
        )}
        {status.type === 'failed' && (
          <p role="alert" className="rounded-xl border border-[#ff8a8a]/50 p-4 text-[#ffb0b0]">
            {status.message}
          </p>
        )}
      </div>
    </form>
  );
}
