/**
 * Formstr / NIP-101 submission adapter.
 *
 * Fetches a form by naddr+viewKey, maps the site's typed answers
 * onto the form's field IDs (matched by label), and submits via
 * the @formstr/sdk using an ephemeral key (anonymous submission).
 *
 * No Nostr signer is required from the visitor — the SDK generates
 * a temporary keypair automatically for each submission.
 *
 * The form event (kind 30168) is fetched once and cached in memory
 * for the lifetime of the page, so subsequent submissions are fast.
 */

import { FormstrSDK } from '@formstr/sdk';
import type { NormalizedForm } from '@formstr/sdk/dist/types.js';

const sdk = new FormstrSDK();

/** In-memory cache of fetched + decrypted forms. */
const formCache = new Map<string, NormalizedForm>();

export async function fetchForm(naddr: string, viewKey: string): Promise<NormalizedForm> {
  const cacheKey = `${naddr}:${viewKey}`;
  if (formCache.has(cacheKey)) return formCache.get(cacheKey)!;
  const form = await sdk.fetchFormWithViewKey(naddr, viewKey);
  formCache.set(cacheKey, form);
  return form;
}

/**
 * Find the Formstr field whose label (stripped of HTML) best matches
 * a given question text. Returns the field ID or undefined.
 */
function findFieldId(form: NormalizedForm, labelFragment: string): string | undefined {
  const needle = labelFragment.toLowerCase().trim();
  for (const [id, field] of Object.entries(form.fields)) {
    const haystack = (field.labelHtml ?? '').toLowerCase();
    if (haystack.includes(needle)) return id;
  }
  return undefined;
}

/**
 * Resolve an answer value to the matching Formstr option ID.
 * Falls back to the raw value if no match is found.
 */
function resolveOptionId(form: NormalizedForm, fieldId: string, value: string): string {
  const field = form.fields[fieldId];
  if (!field?.options) return value;
  for (const opt of field.options) {
    if (opt.id === value) return value;
    if ((opt.labelHtml ?? '').toLowerCase().includes(value.toLowerCase())) return opt.id;
  }
  return value;
}

export type FormstrResult =
  | { status: 'submitted' }
  | { status: 'failed'; message: string };

/* -------------------------------------------------------------------- */
/* Survey                                                                 */
/* -------------------------------------------------------------------- */

export const SURVEY_NADDR =
  'naddr1qvzqqqr4mqpzpkph4n72thzxzgqrx6xxwckz3c3gdsnm84p0ku4m5fdw7mm0tyfwqy88wumn8ghj7mn0wvhxcmmv9uq3jamnwvaz7tmjv4kxz7fwwdhx7un59eek7cmfv9kz7qghwaehxw309aex2mrp0yh8qunfd4skctnwv46z7qgcwaehxw309aex2mrp0yhxvmmjd4ehgu3wv9c8qtcpr4mhxue69uhkummnw3ez6vp39eukz6mfdphkumn99e3k7mf0qy08wumn8ghj7un9d3shjtnwdaehgu3wwa5hyetydejhgtn2wqhsqpj32dx8ser5936fsd';
export const SURVEY_VIEW_KEY = '439dd0617542b308aefa433fa1be0bc0abcf3c89b88e18a0e318eace2c8aec62';

/** Map each site question ID to a fragment of the matching Formstr field label. */
const SURVEY_LABEL_FRAGMENTS: Record<string, string> = {
  q1: 'short-form video',
  q2: 'satisfied are you',
  q3: 'already tried',
  'q-habits-change': 'most like to change',
  q5: 'who might use',
  q6: 'content categories',
  'q-return': 'make you return',
  q4: 'likely would you be',
  'q-format': 'daily curated',
  q7: 'price would you',
  q8: 'payment methods',
  q9: 'make you choose',
};

export async function submitSurveyToFormstr(
  answers: Record<string, string[]>,
  textAnswers: Record<string, string>,
  otherText: string,
): Promise<FormstrResult> {
  try {
    const form = await fetchForm(SURVEY_NADDR, SURVEY_VIEW_KEY);
    const values: Record<string, string> = {};

    for (const [qId, fragment] of Object.entries(SURVEY_LABEL_FRAGMENTS)) {
      const fieldId = findFieldId(form, fragment);
      if (!fieldId) continue;

      // Text questions
      const textVal = (textAnswers[qId] ?? '').trim();
      if (textVal) {
        values[fieldId] = textVal;
        continue;
      }

      // Choice questions — multi-select joined with semicolons per NIP-101 spec
      const selected = answers[qId] ?? [];
      if (selected.length === 0) continue;

      const resolved = selected.map((v) => resolveOptionId(form, fieldId, v));
      values[fieldId] = resolved.join(';');
    }

    // "Other" free text for q3
    if (otherText.trim()) {
      const otherFieldId = findFieldId(form, 'tell us what') ?? findFieldId(form, 'other text');
      if (otherFieldId) values[otherFieldId] = otherText.trim();
    }

    await sdk.submit(form, values);
    return { status: 'submitted' };
  } catch (err) {
    console.error('[Formstr] survey submission failed', err);
    return { status: 'failed', message: 'Could not publish to Nostr. Please try again.' };
  }
}

/* -------------------------------------------------------------------- */
/* Early-access sign-up                                                   */
/* (configure NADDR + VIEW_KEY once you create this form on formstr.app) */
/* -------------------------------------------------------------------- */

export const EARLY_ACCESS_NADDR = 'naddr1qvzqqqr4mqpzqv8ftnldfd9utv3z9h5xxlpndeurqneu5f5yphuejjrcnngg8lf2qy88wumn8ghj7mn0wvhxcmmv9uq3wamnwvaz7tmjv4kxz7fwwpexjmtpdshxuet59uq3jamnwvaz7tmjv4kxz7fwwdhx7un59eek7cmfv9kz7qgawaehxw309ahx7um5wgknqvfw09skk6tgdahxuefwvdhk6tcprpmhxue69uhhyetvv9ujuen0wfkhxarj9eshqup0qy08wumn8ghj7un9d3shjtnwdaehgu3wwa5hyetydejhgtn2wqhsqpjf23urvn2y6dy0nd';
export const EARLY_ACCESS_VIEW_KEY = '10394ef2cdde29d07c5226911ecb4c1815420f36560c9508ec145f73cdb2d954';

export async function submitEarlyAccessToFormstr(contact: string): Promise<FormstrResult> {
  if (!EARLY_ACCESS_NADDR) {
    return { status: 'failed', message: 'Early-access form not yet configured on Nostr.' };
  }
  try {
    const form = await fetchForm(EARLY_ACCESS_NADDR, EARLY_ACCESS_VIEW_KEY);
    const fieldId =
      findFieldId(form, 'email') ??
      findFieldId(form, 'npub') ??
      findFieldId(form, 'contact');
    if (!fieldId) throw new Error('Contact field not found in form');
    await sdk.submit(form, { [fieldId]: contact });
    return { status: 'submitted' };
  } catch (err) {
    console.error('[Formstr] early-access submission failed', err);
    return { status: 'failed', message: 'Could not publish to Nostr. Please try again.' };
  }
}

/* -------------------------------------------------------------------- */
/* Founding creator interest                                              */
/* (configure NADDR + VIEW_KEY once you create this form on formstr.app) */
/* -------------------------------------------------------------------- */

export const CREATOR_INTEREST_NADDR = 'naddr1qvzqqqr4mqpzqamh4vamya6tuxxxrx6hyug2l8apy0j0kl0h5xc066972u9auee0qy88wumn8ghj7mn0wvhxcmmv9uq3jamnwvaz7tmjv4kxz7fwwdhx7un59eek7cmfv9kz7qghwaehxw309aex2mrp0yh8qunfd4skctnwv46z7qgcwaehxw309aex2mrp0yhxvmmjd4ehgu3wv9c8qtcpr4mhxue69uhkummnw3ez6vp39eukz6mfdphkumn99e3k7mf0qy08wumn8ghj7un9d3shjtnwdaehgu3wwa5hyetydejhgtn2wqhsqpjwg5uh2cmvg48rrl';
export const CREATOR_INTEREST_VIEW_KEY = '5f7307e58c07e385b8f25f74877580ff94550b7945429e19cc077ecd6cf84e3d';

export interface CreatorPayload {
  name: string;
  contact: string;
  category: string;
  link?: string;
  count: string;
  license: string;
  monetization: string;
  comments?: string;
}

const CREATOR_LABEL_FRAGMENTS: Record<keyof CreatorPayload, string> = {
  name: 'name or pseudonym',
  contact: 'email or npub',
  category: 'content category',
  link: 'link to existing',
  count: 'number of existing',
  license: 'license existing',
  monetization: 'monetization',
  comments: 'comments',
};

export async function submitCreatorInterestToFormstr(payload: CreatorPayload): Promise<FormstrResult> {
  if (!CREATOR_INTEREST_NADDR) {
    return { status: 'failed', message: 'Creator interest form not yet configured on Nostr.' };
  }
  try {
    const form = await fetchForm(CREATOR_INTEREST_NADDR, CREATOR_INTEREST_VIEW_KEY);
    const values: Record<string, string> = {};

    for (const [key, fragment] of Object.entries(CREATOR_LABEL_FRAGMENTS) as [keyof CreatorPayload, string][]) {
      const val = payload[key];
      if (!val) continue;
      const fieldId = findFieldId(form, fragment);
      if (!fieldId) continue;
      values[fieldId] = resolveOptionId(form, fieldId, val);
    }

    await sdk.submit(form, values);
    return { status: 'submitted' };
  } catch (err) {
    console.error('[Formstr] creator interest submission failed', err);
    return { status: 'failed', message: 'Could not publish to Nostr. Please try again.' };
  }
}
