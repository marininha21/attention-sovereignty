import { TOPICS } from '@/content/topics';

export type QuestionType = 'single' | 'multi' | 'text';

export interface Option {
  value: string;
  label: string;
  /** Selecting this option clears all other options (e.g. "Nothing yet"). */
  exclusive?: boolean;
  /** Shows a free-text field when selected. */
  allowsText?: boolean;
}

export interface Question {
  id: string;
  type: QuestionType;
  label: string;
  required: boolean;
  options?: Option[];
  hint?: string;
  placeholder?: string;
  step?: number;
}

export const SURVEY_QUESTIONS: Question[] = [
  // Step 1 — Your digital habits
  {
    id: 'q1',
    type: 'single',
    required: true,
    step: 1,
    label: 'How much time do you typically spend consuming short-form videos per day?',
    options: [
      { value: 'lt15', label: 'Less than 15 minutes' },
      { value: '15-60', label: '15–60 minutes' },
      { value: '1-2h', label: '1–2 hours' },
      { value: 'gt2h', label: 'More than 2 hours' },
      { value: 'none', label: "I don't consume short-form videos" },
    ],
  },
  {
    id: 'q2',
    type: 'single',
    required: true,
    step: 1,
    label: 'How satisfied are you with that time?',
    options: [
      { value: 'very-satisfied', label: 'Very satisfied' },
      { value: 'somewhat-satisfied', label: 'Somewhat satisfied' },
      { value: 'neutral', label: 'Neutral' },
      { value: 'somewhat-dissatisfied', label: 'Somewhat dissatisfied' },
      { value: 'very-dissatisfied', label: 'Very dissatisfied' },
    ],
  },
  {
    id: 'q3',
    type: 'multi',
    required: true,
    step: 1,
    label: 'What have you already tried to improve your relationship with digital content?',
    hint: 'Select all that apply.',
    options: [
      { value: 'screen-time-limits', label: 'Screen time limits' },
      { value: 'app-blockers', label: 'App blockers' },
      { value: 'deleted-apps', label: 'Deleting social media apps' },
      { value: 'microlearning', label: 'Educational or microlearning apps' },
      { value: 'curated-feeds', label: 'Curated feeds' },
      { value: 'nothing', label: 'Nothing yet', exclusive: true },
      { value: 'other', label: 'Other', allowsText: true },
    ],
  },
  {
    id: 'q-habits-change',
    type: 'text',
    required: false,
    step: 1,
    label: 'What would you most like to change about your current digital content habits?',
    hint: 'Optional. Be as honest as you like.',
    placeholder: 'What frustrates you, or what are you missing?',
  },

  // Step 2 — Your interests
  {
    id: 'q5',
    type: 'single',
    required: true,
    step: 2,
    label: 'Who might use this kind of platform?',
    options: [
      { value: 'myself', label: 'Myself' },
      { value: 'teens', label: 'My teenage children' },
      { value: 'family', label: 'Myself and my family' },
      { value: 'nobody', label: 'Nobody in my household' },
    ],
  },
  {
    id: 'q6',
    type: 'multi',
    required: true,
    step: 2,
    label: 'Which content categories would you be interested in?',
    hint: 'Select all that apply.',
    options: TOPICS.map((t) => ({ value: t.id, label: t.label })),
  },
  {
    id: 'q-return',
    type: 'text',
    required: false,
    step: 2,
    label: 'What type of content would make you return to an intentional content platform?',
    hint: 'Optional.',
    placeholder: 'Your thoughts…',
  },

  // Step 3 — The future experience
  {
    id: 'q4',
    type: 'single',
    required: true,
    step: 3,
    label: 'How likely would you be to try the experience described on this page?',
    options: [
      { value: 'very-likely', label: 'Very likely' },
      { value: 'somewhat-likely', label: 'Somewhat likely' },
      { value: 'unsure', label: 'Unsure' },
      { value: 'somewhat-unlikely', label: 'Somewhat unlikely' },
      { value: 'very-unlikely', label: 'Very unlikely' },
    ],
  },
  {
    id: 'q-format',
    type: 'single',
    required: false,
    step: 3,
    label: 'Would you prefer a daily curated selection, topic-based collections, or sessions based on your chosen interests?',
    options: [
      { value: 'daily', label: 'A daily curated selection' },
      { value: 'topic', label: 'Topic-based collections' },
      { value: 'interest-sessions', label: 'Sessions based on my chosen interests' },
      { value: 'mix', label: 'A mix of these' },
      { value: 'no-preference', label: 'No preference' },
    ],
  },

  // Step 4 — Pricing and feedback
  {
    id: 'q7',
    type: 'single',
    required: true,
    step: 4,
    label: 'Which price would you realistically consider paying for an ad-free, curated content platform?',
    options: [
      { value: 'free-only', label: 'Free access only' },
      { value: 'eur-3-5', label: '€3–5 per month' },
      { value: 'eur-6-10', label: '€6–10 per month' },
      { value: 'eur-11-15', label: '€11–15 per month' },
      { value: 'gt-eur-15', label: 'More than €15 per month' },
      { value: 'content-packs', label: 'Individual creator packs' },
      { value: 'value4value', label: 'Voluntary Value4Value contributions' },
      { value: 'would-not-use', label: 'I would not use this product' },
    ],
  },
  {
    id: 'q8',
    type: 'single',
    required: true,
    step: 4,
    label: 'Which payment methods would you prefer?',
    options: [
      { value: 'bitcoin-lightning', label: 'Bitcoin / Lightning' },
      { value: 'card-fiat', label: 'Card / conventional payment' },
      { value: 'either', label: 'Either' },
      { value: 'n/a', label: 'Not applicable' },
    ],
  },
  {
    id: 'q9',
    type: 'text',
    required: false,
    step: 4,
    label: 'What would make you choose this product instead of your existing alternatives?',
    hint: 'Optional. Honest and critical answers are especially welcome. Please do not include personal details.',
    placeholder: 'Your thoughts, doubts, ideas…',
  },
];

export const SURVEY_STEPS = [
  { number: 1, label: 'Your digital habits' },
  { number: 2, label: 'Your interests' },
  { number: 3, label: 'The future experience' },
  { number: 4, label: 'Pricing and feedback' },
];

export const MAX_TEXT_LENGTH = 1500;
