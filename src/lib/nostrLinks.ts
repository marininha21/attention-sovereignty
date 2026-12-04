import { nip19 } from 'nostr-tools';
import { NOSTR } from '@/config/site';

export type NostrProfileLink = { href: string; label: string } | null;

/** Is this a syntactically valid npub (public key)? */
export function isValidNpub(value: string): boolean {
  try {
    return nip19.decode(value.trim()).type === 'npub';
  } catch {
    return false;
  }
}

/** Does the string look like a private key? We never accept these. */
export function looksLikeNsec(value: string): boolean {
  return /^nsec1/i.test(value.trim());
}

/**
 * Build the project's public Nostr profile link from config.
 * Returns `null` when nothing valid is configured, so the UI never renders a dead link.
 */
export function getNostrProfileLink(): NostrProfileLink {
  const url = NOSTR.profileUrl.trim();
  if (url) {
    try {
      if (new URL(url).protocol === 'https:') return { href: url, label: url };
    } catch {
      /* fall through to npub */
    }
  }
  const npub = NOSTR.npub.trim();
  if (npub && isValidNpub(npub)) {
    return { href: NOSTR.profileUrlTemplate.replace('{npub}', npub), label: npub };
  }
  return null;
}
