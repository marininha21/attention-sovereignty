import { isValidNpub, looksLikeNsec } from '@/lib/nostrLinks';

export type ContactCheck =
  | { ok: true; type: 'email' | 'npub'; value: string }
  | { ok: false; error: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validate an "email or npub" field. A private key (nsec) is rejected
 * outright and never echoed back, stored or transmitted.
 */
export function validateContact(input: string): ContactCheck {
  const value = input.trim();
  if (!value) return { ok: false, error: 'Please enter an email address or an npub.' };
  if (looksLikeNsec(value)) {
    return { ok: false, error: 'That looks like a private key (nsec). Never share it. Please enter your public key (npub) instead.' };
  }
  if (value.toLowerCase().startsWith('npub1')) {
    return isValidNpub(value) ? { ok: true, type: 'npub', value } : { ok: false, error: 'That npub does not look valid. Please check it.' };
  }
  if (EMAIL_RE.test(value)) return { ok: true, type: 'email', value };
  return { ok: false, error: 'Please enter a valid email address or an npub.' };
}
