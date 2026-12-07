import { useState, type FormEvent } from 'react';
import { Check, ChevronDown, ChevronUp, Copy, Download, Trash2 } from 'lucide-react';
import { AgeConfirm } from '@/components/forms/AgeConfirm';
import { ChoiceGroup } from '@/components/forms/ChoiceGroup';
import { DemoNotice } from '@/components/forms/DemoNotice';
import { EarlyAccessForm } from '@/components/forms/EarlyAccessForm';
import { Fieldset, TextField } from '@/components/forms/Field';
import { btn } from '@/components/site/buttons';
import { Badge, Container, Eyebrow, H2, Lime, Section } from '@/components/site/primitives';
import { MAX_TEXT_LENGTH, SURVEY_QUESTIONS, SURVEY_STEPS } from '@/content/survey';
import { STORAGE_KEYS } from '@/config/site';
import { useCopy } from '@/hooks/useCopy';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { downloadJson } from '@/lib/clipboard';
import { buildEnvelope, isDemoMode, submitEnvelope, type SubmissionEnvelope } from '@/lib/submission';
import { submitSurveyToFormstr, SURVEY_NADDR } from '@/lib/formstr';
import {
  EMPTY_DRAFT,
  answeredRequiredCount,
  draftToPayload,
  sanitizeDraft,
  validateDraft,
  type SurveyDraft,
} from '@/lib/surveyDraft';
import { cn } from '@/lib/utils';

const draftSerializer = {
  serialize: (d: SurveyDraft) => JSON.stringify(d),
  deserialize: (s: string) => sanitizeDraft(JSON.parse(s)),
};

type Outcome =
  | { type: 'none' }
  | { type: 'sending' }
  | { type: 'demo'; envelope: SubmissionEnvelope }
  | { type: 'submitted' }
  | { type: 'failed'; message: string };

export function Research() {
  // The survey is live if a Formstr naddr is configured OR an HTTP endpoint is set.
  const demo = !SURVEY_NADDR && isDemoMode();
  const [draft, setDraft] = useLocalStorage<SurveyDraft>(STORAGE_KEYS.surveyDraft, EMPTY_DRAFT, draftSerializer);
  const [adult, setAdult] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [outcome, setOutcome] = useState<Outcome>({ type: 'none' });
  const [surveyOpen, setSurveyOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const { state: copyState, copy } = useCopy();

  const { answered, total } = answeredRequiredCount(draft);
  const totalSteps = SURVEY_STEPS.length;

  const questionsForStep = (step: number) => SURVEY_QUESTIONS.filter((q) => q.step === step);

  const setAnswer = (id: string, values: string[]) => {
    setDraft({ ...draft, answers: { ...draft.answers, [id]: values } });
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: undefined }));
    setOutcome({ type: 'none' });
  };

  const setTextAnswer = (id: string, value: string) => {
    setDraft({ ...draft, textAnswers: { ...draft.textAnswers, [id]: value } });
    setOutcome({ type: 'none' });
  };

  const validateStep = (step: number): boolean => {
    const qs = questionsForStep(step).filter((q) => q.required && q.type !== 'text');
    const found: Record<string, string | undefined> = {};
    for (const q of qs) {
      const selected = draft.answers[q.id] ?? [];
      if (selected.length === 0) {
        found[q.id] = q.type === 'multi' ? 'Please select at least one option.' : 'Please choose one option.';
      }
    }
    setErrors((prev) => ({ ...prev, ...found }));
    if (Object.keys(found).length > 0) {
      const firstId = qs.find((q) => found[q.id])?.id;
      if (firstId) document.getElementById(`survey-${firstId}`)?.focus();
      return false;
    }
    return true;
  };

  const goNext = () => {
    if (!validateStep(currentStep)) return;
    if (currentStep < totalSteps) setCurrentStep(currentStep + 1);
  };

  const goBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found: Record<string, string | undefined> = validateDraft(draft);
    if (!adult) found.adult = 'Please confirm that you are 18 or older.';
    setErrors(found);

    const firstInvalid = SURVEY_QUESTIONS.find((q) => found[q.id])?.id;
    if (firstInvalid || found.adult) {
      // Navigate to the step with the first error
      if (firstInvalid) {
        const q = SURVEY_QUESTIONS.find((q) => q.id === firstInvalid);
        if (q?.step) setCurrentStep(q.step);
        setTimeout(() => document.getElementById(`survey-${firstInvalid}`)?.focus(), 100);
      } else {
        document.getElementById('survey-adult')?.focus();
      }
      return;
    }

    setOutcome({ type: 'sending' });

    // If a Formstr form is configured, submit to Nostr directly.
    if (SURVEY_NADDR) {
      const result = await submitSurveyToFormstr(draft.answers, draft.textAnswers, draft.otherText);
      if (result.status === 'submitted') {
        setOutcome({ type: 'submitted' });
        setDraft(EMPTY_DRAFT);
        setAdult(false);
      } else {
        setOutcome({ type: 'failed', message: result.message });
      }
      return;
    }

    // Fallback: HTTP endpoint or demo mode
    const envelope = buildEnvelope('survey', { ...draftToPayload(draft), adultConfirmed: true });
    const result = await submitEnvelope(envelope);
    if (result.status === 'demo') setOutcome({ type: 'demo', envelope });
    else if (result.status === 'submitted') {
      setOutcome({ type: 'submitted' });
      setDraft(EMPTY_DRAFT);
      setAdult(false);
    } else setOutcome({ type: 'failed', message: result.message });
  };

  const clearDraft = () => {
    setDraft(EMPTY_DRAFT);
    setErrors({});
    setOutcome({ type: 'none' });
    setAdult(false);
    setCurrentStep(1);
  };

  const isLastStep = currentStep === totalSteps;
  const stepInfo = SURVEY_STEPS[currentStep - 1];

  return (
    <Section id="research" labelledBy="research-title" className="border-t border-white/10">
      <Container>
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">Research</Eyebrow>
          <H2 id="research-title">
            Help shape a <Lime>better digital future.</Lime>
          </H2>
          <p className="mt-6 text-xl leading-relaxed text-[#C8CBD1]">
            We're exploring a different relationship with digital content. Before building the platform, we want to
            understand what people actually need.
          </p>
          <p className="mt-3 text-lg text-[#F5F5F5]">Your honest feedback will help shape what comes next.</p>
          <p className="mt-5 text-sm text-[#9AA0AA]">Takes about 3 minutes. Adults aged 18 or older only.</p>
        </div>

        {/* Survey entry point */}
        <div className="mx-auto mt-12 max-w-2xl">
          {/* Compact entry / toggle */}
          {!surveyOpen ? (
            <div className="rounded-2xl border border-white/10 bg-[#14161A] p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    {demo && <Badge>Demo mode</Badge>}
                    <p className="text-sm text-[#9AA0AA]">
                      {answered > 0 ? `${answered} of ${total} required questions answered` : `${total} required questions`}
                    </p>
                  </div>
                  {answered > 0 && (
                    <p className="mt-2 text-sm text-[#D7FF3F]">You have a saved draft — continue where you left off.</p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setSurveyOpen(true)}
                  className={btn({ size: 'lg' })}
                  aria-expanded={false}
                  aria-controls="survey-form"
                >
                  {answered > 0 ? 'Continue survey' : 'Take the 3-minute survey'}
                  <ChevronDown className="size-5" aria-hidden="true" />
                </button>
              </div>
              {demo && (
                <p className="mt-4 text-sm text-[#9AA0AA]">
                  Demo mode: answers are saved locally only. Nothing is transmitted.
                </p>
              )}
            </div>
          ) : (
            <div
              id="survey-form"
              className="rounded-2xl border border-white/10 bg-[#14161A] p-5 sm:p-8"
              role="region"
              aria-label="Research survey"
            >
              {/* Survey header */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {demo && <Badge>Demo mode</Badge>}
                  <p className="text-sm text-[#9AA0AA]">
                    {answered} of {total} required answered
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSurveyOpen(false)}
                  className={btn({ variant: 'quiet', size: 'sm' })}
                  aria-expanded={true}
                  aria-controls="survey-form"
                >
                  <ChevronUp className="size-4" aria-hidden="true" />
                  Collapse
                </button>
              </div>

              {demo ? (
                <DemoNotice>
                  <p className="font-semibold">This form is a demo. Nothing is sent to the project.</p>
                  <p className="text-[#C8CBD1]">
                    Your answers are saved only in this browser as a local draft. You can export them yourself.
                  </p>
                </DemoNotice>
              ) : (
                <p className="rounded-xl border border-white/10 p-4 text-sm text-[#C8CBD1]">
                  Your answers are anonymous. No name or account is needed. On submit they are sent once over HTTPS
                  and are never published publicly.
                </p>
              )}

              {/* Step progress */}
              <div className="mt-6" aria-label={`Survey progress: step ${currentStep} of ${totalSteps}`}>
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.18em] text-[#D7FF3F]">
                    Step {currentStep} of {totalSteps} — {stepInfo.label}
                  </p>
                </div>
                <div className="flex gap-1.5" aria-hidden="true">
                  {SURVEY_STEPS.map((s) => (
                    <span
                      key={s.number}
                      className={cn('h-1 flex-1 rounded-full transition-colors', s.number <= currentStep ? 'bg-[#D7FF3F]' : 'bg-white/10')}
                    />
                  ))}
                </div>
              </div>

              {/* Step questions */}
              <div className="mt-8 space-y-10">
                {questionsForStep(currentStep).map((q, i) => {
                  const fieldId = `survey-${q.id}`;
                  if (q.type === 'text') {
                    return (
                      <TextField
                        key={q.id}
                        id={fieldId}
                        label={q.label}
                        hint={q.hint}
                      >
                        {(p) => (
                          <textarea
                            {...p}
                            rows={3}
                            maxLength={MAX_TEXT_LENGTH}
                            placeholder={q.placeholder}
                            value={draft.textAnswers[q.id] ?? ''}
                            onChange={(e) => setTextAnswer(q.id, e.target.value)}
                          />
                        )}
                      </TextField>
                    );
                  }
                  const selected = draft.answers[q.id] ?? [];
                  const otherOption = q.options?.find((o) => o.allowsText);
                  const showOther = otherOption && selected.includes(otherOption.value);
                  return (
                    <Fieldset
                      key={q.id}
                      id={fieldId}
                      index={SURVEY_QUESTIONS.filter((x) => x.step! <= currentStep).indexOf(q) + 1}
                      legend={q.label}
                      hint={q.hint}
                      required={q.required}
                      error={errors[q.id]}
                    >
                      <ChoiceGroup
                        name={q.id}
                        options={q.options ?? []}
                        multiple={q.type === 'multi'}
                        value={selected}
                        onChange={(v) => setAnswer(q.id, v)}
                        columns={q.id === 'q6' ? 2 : 1}
                      />
                      {showOther && (
                        <TextField id={`${fieldId}-other`} label="Please tell us what" className="mt-3">
                          {(p) => (
                            <input
                              {...p}
                              type="text"
                              maxLength={200}
                              value={draft.otherText}
                              onChange={(e) => setDraft({ ...draft, otherText: e.target.value })}
                            />
                          )}
                        </TextField>
                      )}
                    </Fieldset>
                  );
                })}
              </div>

              {/* Submit area (last step only) */}
              {isLastStep && (
                <div className="mt-10 space-y-5 border-t border-white/10 pt-8">
                  <AgeConfirm id="survey-adult" checked={adult} onChange={setAdult} error={errors.adult} />
                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                    <button
                      type="button"
                      onClick={(e) => void onSubmit(e as unknown as FormEvent)}
                      className={btn({ size: 'lg' })}
                      disabled={outcome.type === 'sending'}
                    >
                      {outcome.type === 'sending' ? 'Publishing to Nostr…' : demo ? 'Review my answers (demo)' : 'Submit anonymously via Nostr'}
                    </button>
                    <button type="button" onClick={clearDraft} className={btn({ variant: 'ghost' })}>
                      <Trash2 className="size-4" aria-hidden="true" />
                      Clear saved answers
                    </button>
                  </div>
                </div>
              )}

              {/* Step navigation */}
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                {currentStep > 1 && (
                  <button type="button" onClick={goBack} className={btn({ variant: 'quiet' })}>
                    ← Back
                  </button>
                )}
                {!isLastStep && (
                  <button type="button" onClick={goNext} className={btn()}>
                    Next: {SURVEY_STEPS[currentStep]?.label} →
                  </button>
                )}
              </div>

              {/* Outcome messages */}
              <div role="status" aria-live="polite" className="mt-6 empty:hidden">
                {outcome.type === 'demo' && (
                  <div className="space-y-4 rounded-xl border border-[#D7FF3F]/40 bg-[#D7FF3F]/5 p-5">
                    <p className="font-[var(--font-display)] text-xl font-bold text-[#F5F5F5]">Not submitted. This is a demo.</p>
                    <p className="text-[#C8CBD1]">
                      Your answers are complete, but they have{' '}
                      <strong className="text-[#F5F5F5]">not</strong> been sent to the project. They exist only in
                      this browser.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        className={btn({ variant: 'secondary', size: 'sm' })}
                        onClick={() => downloadJson('attention-sovereignty-survey-answers.json', outcome.envelope)}
                      >
                        <Download className="size-4" aria-hidden="true" />
                        Export JSON
                      </button>
                      <button
                        type="button"
                        className={btn({ variant: 'secondary', size: 'sm' })}
                        onClick={() => void copy(JSON.stringify(outcome.envelope, null, 2))}
                      >
                        {copyState === 'copied' ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                        {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy JSON'}
                      </button>
                    </div>
                  </div>
                )}
                {outcome.type === 'submitted' && (
                  <p className="rounded-xl border border-[#D7FF3F]/40 bg-[#D7FF3F]/5 p-5 text-[#F5F5F5]">
                    Thank you. Your anonymous answers were published to Nostr and your local draft has been cleared.
                  </p>
                )}
                {outcome.type === 'failed' && (
                  <p role="alert" className="rounded-xl border border-[#ff8a8a]/50 p-5 text-[#ffb0b0]">
                    {outcome.message} Your answers are still saved in this browser, so you can try again.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Early access — separate from anonymous research */}
          <div className="mt-6 rounded-2xl border border-white/10 p-5 sm:p-8">
            <EarlyAccessForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
