import { SUBMISSIONS } from '@/config/site';

/**
 * Resolve the configured research endpoint. Returns `null` (= demo mode)
 * unless a well-formed https:// URL has been configured. Plain http, relative
 * URLs and anything unparsable are rejected on purpose.
 */
export function resolveEndpoint(): string | null {
  const fromEnv = (import.meta as { env?: Record<string, string | undefined> }).env?.VITE_SURVEY_ENDPOINT;
  const raw = (fromEnv || SUBMISSIONS.endpoint || '').trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}
