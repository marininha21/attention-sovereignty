import { SUBMISSIONS } from '@/config/site';
import { resolveEndpoint } from '@/lib/endpoint';

/**
 * Survey submission adapter.
 *
 * The site is static (Nsite), so it has no backend of its own. This adapter is
 * the single place where research data could leave the browser:
 *
 * - No endpoint configured  -> `{ status: 'demo' }`. NOTHING is transmitted.
 * - https endpoint configured -> one JSON POST, no cookies, no referrer.
 *   `{ status: 'submitted' }` is only returned when the server answered 2xx.
 *
 * Survey answers, creator interest and early-access contacts are always sent
 * as SEPARATE requests, so anonymous research answers are never linked to a
 * contact address. Answers are never published as public Nostr events.
 *
 * Future: a Nostr adapter could send NIP-17 encrypted messages through the
 * user's own signer (NIP-07/NIP-46). Do not hand-roll cryptography for this.
 */

export type SubmissionKind = 'survey' | 'creator-interest' | 'early-access';

export interface SubmissionEnvelope {
  kind: SubmissionKind;
  schemaVersion: number;
  /** Day precision only, on purpose. */
  submittedOn: string;
  data: Record<string, unknown>;
}

export type SubmissionResult =
  | { status: 'demo' }
  | { status: 'submitted' }
  | { status: 'failed'; message: string };

export function isDemoMode(): boolean {
  return resolveEndpoint() === null;
}

export function buildEnvelope(kind: SubmissionKind, data: Record<string, unknown>): SubmissionEnvelope {
  return {
    kind,
    schemaVersion: SUBMISSIONS.schemaVersion,
    submittedOn: new Date().toISOString().slice(0, 10),
    data,
  };
}

export async function submitEnvelope(envelope: SubmissionEnvelope): Promise<SubmissionResult> {
  const endpoint = resolveEndpoint();
  if (!endpoint) return { status: 'demo' };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(envelope),
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      mode: 'cors',
    });
    if (!response.ok) {
      return { status: 'failed', message: `The server answered with status ${response.status}.` };
    }
    return { status: 'submitted' };
  } catch {
    return { status: 'failed', message: 'Could not reach the research server. Please try again later.' };
  }
}
