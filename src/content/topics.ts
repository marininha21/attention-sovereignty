/** Content categories shared by the product demo and the research survey. */
export const TOPICS = [
  { id: 'science', label: 'Science & Technology' },
  { id: 'languages', label: 'Languages' },
  { id: 'music-arts', label: 'Music & Arts' },
  { id: 'personal-growth', label: 'Personal Growth' },
  { id: 'practical-skills', label: 'Practical Skills' },
  { id: 'culture-humor', label: 'Culture & Humor' },
  { id: 'philosophy', label: 'Philosophy & Critical Thinking' },
  { id: 'freedom-tech', label: 'Privacy & Freedom Tech' },
  { id: 'bitcoin', label: 'Bitcoin & Money' },
  { id: 'math', label: 'Mathematics & Logic' },
] as const;

export type TopicId = (typeof TOPICS)[number]['id'];

export const topicLabel = (id: TopicId): string => TOPICS.find((t) => t.id === id)?.label ?? id;
