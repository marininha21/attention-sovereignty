export const MANIFESTO_TITLE = 'The Attention Sovereignty Manifesto';

export const PRINCIPLES = [
  'Your attention belongs to you.',
  'Technology should serve humans, not exploit them.',
  'Curiosity is more valuable than compulsion.',
  "Entertainment doesn't have to be addictive.",
  'Privacy is a right, not a premium feature.',
  'Creators deserve value, not dependence on algorithms.',
  'Knowledge should empower independent thinking.',
  'Technology should enhance human agency, not undermine it.',
  'Life happens beyond the screen.',
  'Attention sovereignty is a form of freedom.',
] as const;

export const MANIFESTO_CLOSING = ["We don't want more of your attention.", 'We want you to own it.'] as const;

/** Plain-text version used by the "Copy manifesto" button. */
export function manifestoAsText(): string {
  const lines = PRINCIPLES.map((p, i) => `${String(i + 1).padStart(2, '0')}. ${p}`);
  return [MANIFESTO_TITLE, '', ...lines, '', ...MANIFESTO_CLOSING].join('\n');
}
