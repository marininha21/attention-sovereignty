import { DEMO_CARDS, type DemoCard, type Intention } from '@/content/demoCards';
import { TOPICS, type TopicId } from '@/content/topics';

export type Duration = 5 | 10 | 15;

export const DURATIONS: { value: Duration; label: string; cards: number }[] = [
  { value: 5, label: '5 minutes', cards: 3 },
  { value: 10, label: '10 minutes', cards: 4 },
  { value: 15, label: '15 minutes', cards: 5 },
];

/**
 * Build a small, finite, deterministic sample session.
 *
 * - Cards come only from the selected topics, taken round-robin so a mixed
 *   selection feels varied; cards matching the chosen intention come first.
 * - If the selected topics hold too few cards, the session is simply shorter.
 *   There is no "more like this", no recommendation loop and no infinite list.
 * - The duration only decides how many sample cards are shown. It does NOT
 *   claim that the cards add up to that many minutes.
 */
export function buildSession(intention: Intention, topics: TopicId[], duration: Duration): DemoCard[] {
  const size = DURATIONS.find((d) => d.value === duration)?.cards ?? 3;

  const lanes = TOPICS.filter((t) => topics.includes(t.id)).map((t) =>
    DEMO_CARDS.filter((c) => c.topic === t.id).sort(
      (a, b) => Number(b.intentions.includes(intention)) - Number(a.intentions.includes(intention))
    )
  );

  const picked: DemoCard[] = [];
  for (let round = 0; picked.length < size; round++) {
    let added = false;
    for (const lane of lanes) {
      if (picked.length >= size) break;
      if (lane[round]) {
        picked.push(lane[round]);
        added = true;
      }
    }
    if (!added) break;
  }
  return picked;
}

/** Defensive parse of the stored bookmark list. */
export function sanitizeBookmarks(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const known = new Set(DEMO_CARDS.map((c) => c.id));
  return [...new Set(raw.filter((v): v is string => typeof v === 'string' && known.has(v)))];
}
