/**
 * Central configuration for the Attention Sovereignty site.
 *
 * Everything an operator needs to edit before publishing lives in this file:
 * the project's Nostr identity, contact links and the survey endpoint.
 * No secrets belong here: this file ships to every visitor's browser.
 * NEVER put an nsec, API key or bearer token in this file.
 */

export const BRAND = {
  name: 'Attention Sovereignty',
  descriptor: 'The Attention Sovereignty Movement',
  eyebrow: 'THE ATTENTION SOVEREIGNTY MOVEMENT',
  taglinePrimary: ['Own your data.', 'Own your attention.'],
  taglineSecondary: 'Because freedom starts with what you choose to give your attention to.',
  closingLine: 'Privacy-first. Human-first. Attention-aware.',
  brandSignature: 'Your attention. Your choice.',
} as const;

/**
 * Local asset paths. They are deliberately RELATIVE (no leading slash) so the
 * site works on any Nsite gateway. To replace artwork, overwrite the files in
 * `public/img/` (keep the file names, or change them here).
 */
export const ASSETS = {
  hero: 'img/hero.webp',
  logo: 'img/logo.webp',
  /** Power-button icon used in nav and footer. Hosted on Blossom. */
  icon: 'https://blossom.dreamith.to/339442d90273687f0fbbe3441de50cdeb11083e58e142ba95d5cf58e43f60cc0.png',
} as const;

/**
 * The project's public Nostr identity.
 *
 * Leave both empty until the project has an identity. While empty, the
 * "Follow on Nostr" button renders as a clearly-labelled disabled state
 * instead of a dead link.
 *
 * - `npub`: the project's public key (npub1...). Only ever a PUBLIC key.
 * - `profileUrl`: optional https:// URL to a profile page on any Nostr web client.
 *   Takes priority over `npub`.
 */
export const NOSTR = {
  npub: 'npub16lm38xfc8lt06tfa0m58zs3669k6f8rypm4wnlfadcru8cgrzf9qetw8rc',
  profileUrl: '',
  /** Used to build a profile link from `npub` when `profileUrl` is empty. */
  profileUrlTemplate: 'https://njump.me/{npub}',
} as const;

/** Optional public contact address. Leave empty to hide the link. */
export const CONTACT = {
  email: '',
} as const;

/**
 * Research submissions.
 *
 * `endpoint` must be an https:// URL that accepts a JSON POST. While empty,
 * every form runs in clearly-labelled DEMO mode: nothing is transmitted.
 * It can also be provided at build time via `VITE_SURVEY_ENDPOINT`.
 * See README, "Survey data limitations".
 */
export const SUBMISSIONS = {
  endpoint: '',
  /** Bump when the payload shape changes, so the receiving side can migrate. */
  schemaVersion: 1,
} as const;

/** localStorage keys. Everything the site stores lives under this namespace. */
export const STORAGE_KEYS = {
  surveyDraft: 'as.survey-draft.v1',
  bookmarks: 'as.demo-bookmarks.v1',
} as const;
