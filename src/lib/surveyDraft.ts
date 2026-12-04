import { MAX_TEXT_LENGTH, SURVEY_QUESTIONS } from '@/content/survey';

/** Everything the survey keeps in the browser. Contains no contact details. */
export interface SurveyDraft {
  /** Selected option values per question id (single choice = at most one entry). */
  answers: Record<string, string[]>;
  /** Free text attached to the "Other" option of question 3. */
  otherText: string;
  /** Optional free text answer to question 9. */
  freeText: string;
}

export const EMPTY_DRAFT: SurveyDraft = { answers: {}, otherText: '', freeText: '' };

/**
 * Turn untrusted JSON (from localStorage) into a valid draft. Unknown
 * questions and options are dropped, so a corrupted or tampered value can
 * never crash the form.
 */
export function sanitizeDraft(raw: unknown): SurveyDraft {
  if (typeof raw !== 'object' || raw === null) return EMPTY_DRAFT;
  const obj = raw as Record<string, unknown>;
  const rawAnswers = typeof obj.answers === 'object' && obj.answers !== null ? (obj.answers as Record<string, unknown>) : {};

  const answers: Record<string, string[]> = {};
  for (const q of SURVEY_QUESTIONS) {
    if (q.type === 'text') continue;
    const allowed = new Set((q.options ?? []).map((o) => o.value));
    const value = rawAnswers[q.id];
    if (!Array.isArray(value)) continue;
    const clean = value.filter((v): v is string => typeof v === 'string' && allowed.has(v));
    const unique = [...new Set(clean)];
    if (unique.length) answers[q.id] = q.type === 'single' ? unique.slice(0, 1) : unique;
  }

  const text = (v: unknown) => (typeof v === 'string' ? v.slice(0, MAX_TEXT_LENGTH) : '');
  return { answers, otherText: text(obj.otherText).slice(0, 200), freeText: text(obj.freeText) };
}

export type SurveyErrors = Record<string, string>;

/** Validate required questions. Returns an error message per question id. */
export function validateDraft(draft: SurveyDraft): SurveyErrors {
  const errors: SurveyErrors = {};
  for (const q of SURVEY_QUESTIONS) {
    if (!q.required) continue;
    const selected = draft.answers[q.id] ?? [];
    if (selected.length === 0) {
      errors[q.id] = q.type === 'multi' ? 'Please select at least one option.' : 'Please choose one option.';
    }
  }
  return errors;
}

/** Build the structured answer object that is exported or submitted. */
export function draftToPayload(draft: SurveyDraft): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const q of SURVEY_QUESTIONS) {
    if (q.type === 'text') continue;
    const selected = draft.answers[q.id] ?? [];
    out[q.id] = q.type === 'single' ? (selected[0] ?? null) : selected;
  }
  if ((draft.answers.q3 ?? []).includes('other') && draft.otherText.trim()) {
    out.q3_other = draft.otherText.trim();
  }
  if (draft.freeText.trim()) out.q9 = draft.freeText.trim();
  return out;
}

export function answeredRequiredCount(draft: SurveyDraft): { answered: number; total: number } {
  const required = SURVEY_QUESTIONS.filter((q) => q.required);
  const answered = required.filter((q) => (draft.answers[q.id] ?? []).length > 0).length;
  return { answered, total: required.length };
}
