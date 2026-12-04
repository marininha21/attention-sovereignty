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
}

export const SURVEY_QUESTIONS: Question[] = [
  {
    id: 'q1',
    type: 'single',
    required: true,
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
    id: 'q4',
    type: 'single',
    required: true,
    label: 'How likely would you be to try the experience described above?',
    options: [
      { value: 'very-likely', label: 'Very likely' },
      { value: 'somewhat-likely', label: 'Somewhat likely' },
      { value: 'unsure', label: 'Unsure' },
      { value: 'somewhat-unlikely', label: 'Somewhat unlikely' },
      { value: 'very-unlikely', label: 'Very unlikely' },
    ],
  },
  {
    id: 'q5',
    type: 'single',
    required: true,
    label: 'Who might use this product?',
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
    label: 'Which content categories would you be interested in?',
    hint: 'Select all that apply.',
    options: TOPICS.map((t) => ({ value: t.id, label: t.label })),
  },
  {
    id: 'q7',
    type: 'single',
    required: true,
    label: 'Which price would you realistically consider paying for an ad-free, curated content platform?',
    options: [
      { value: 'free-only', label: 'I would only use a free version' },
      { value: 'eur-3-5', label: '€3–5 per month' },
      { value: 'eur-6-10', label: '€6–10 per month' },
      { value: 'eur-11-15', label: '€11–15 per month' },
      { value: 'gt-eur-15', label: 'More than €15 per month' },
      { value: 'content-packs', label: 'I would prefer buying individual content packs' },
      { value: 'value4value', label: 'I would prefer voluntary Value4Value contributions' },
      { value: 'would-not-use', label: 'I would not use this product' },
    ],
  },
  {
    id: 'q8',
    type: 'single',
    required: true,
    label: 'Which payment methods would you prefer?',
    options: [
      { value: 'bitcoin-lightning', label: 'Bitcoin / Lightning' },
      { value: 'card-fiat', label: 'Card / Fiat' },
      { value: 'either', label: 'Either' },
      { value: 'n/a', label: 'Not applicable' },
    ],
  },
  {
    id: 'q9',
    type: 'text',
    required: false,
    label: 'What would make you choose this product instead of your existing alternatives?',
    hint: 'Optional. Honest and critical answers are especially welcome. Please do not include personal details.',
    placeholder: 'Your thoughts, doubts, ideas…',
  },
];

export const MAX_TEXT_LENGTH = 1500;
