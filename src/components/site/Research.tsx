import { useState, type FormEvent } from 'react';
import { Check, Copy, Download, Trash2 } from 'lucide-react';
import { AgeConfirm } from '@/components/forms/AgeConfirm';
import { ChoiceGroup } from '@/components/forms/ChoiceGroup';
import { DemoNotice } from '@/components/forms/DemoNotice';
import { EarlyAccessForm } from '@/components/forms/EarlyAccessForm';
import { Fieldset, TextField } from '@/components/forms/Field';
import { btn } from '@/components/site/buttons';
import { Badge, Container, Eyebrow, H2, Lime, Section } from '@/components/site/primitives';
import { MAX_TEXT_LENGTH, SURVEY_QUESTIONS } from '@/content/survey';
import { STORAGE_KEYS } from '@/config/site';
import { useCopy } from '@/hooks/useCopy';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { downloadJson } from '@/lib/clipboard';
import { buildEnvelope, isDemoMode, submitEnvelope, type SubmissionEnvelope } from '@/lib/submission';
import {
  EMPTY_DRAFT,
  answeredRequiredCount,
  draftToPayload,
  sanitizeDraft,
  validateDraft,
  type SurveyDraft,
} from '@/lib/surveyDraft';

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
  const demo = isDemoMode();
  const [draft, setDraft] = useLocalStorage<SurveyDraft>(STORAGE_KEYS.surveyDraft, EMPTY_DRAFT, draftSerializer);
  const [adult, setAdult] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [outcome, setOutcome] = useState<Outcome>({ type: 'none' });
  const { state: copyState, copy } = useCopy();

  const { answered, total } = answeredRequiredCount(draft);

  const setAnswer = (id: string, values: string[]) => {
    setDraft({ ...draft, answers: { ...draft.answers, [id]: values } });
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: undefined }));
    setOutcome({ type: 'none' });
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found: Record<string, string | undefined> = validateDraft(draft);
    if (!adult) found.adult = 'Please confirm that you are 18 or older.';
    setErrors(found);

    const firstInvalid = SURVEY_QUESTIONS.find((q) => found[q.id])?.id;
    if (firstInvalid || found.adult) {
      document.getElementById(firstInvalid ? `survey-${firstInvalid}` : 'survey-adult')?.focus();
      return;
    }

    const envelope = buildEnvelope('survey', { ...draftToPayload(draft), adultConfirmed: true });
    setOutcome({ type: 'sending' });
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
  };

  return (
    <Section id="research" labelledBy="research-title" className="border-t border-white/10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>Research</Eyebrow>
              <H2 id="research-title">
                Help shape a <Lime>better digital future.</Lime>
              </H2>
              <div className="mt-8 space-y-5 text-lg text-[#C8CBD1]">
                <p>
                  This project is in an early validation phase. Before building anything, we want to know whether this
                  is a real problem worth solving, and whether our idea is the right answer.
                </p>
                <p className="text-[#F5F5F5]">
                  Honest feedback is valuable. That includes negative feedback. If you think this is a bad idea, we
                  especially want to hear why.
                </p>
                <p className="text-base text-[#9AA0AA]">Takes about three minutes. Adults aged 18 or older only.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#14161A] p-5 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center gap-3">
                {demo && <Badge>Demo mode</Badge>}
                <p className="text-sm text-[#9AA0AA]">
                  {answered} of {total} required questions answered
                </p>
              </div>

              {demo ? (
                <DemoNotice>
                  <p className="font-semibold">This form is a demo. Nothing is sent to the project.</p>
                  <p className="text-[#C8CBD1]">
                    No research endpoint is configured yet. Your answers are saved only in this browser as a local
                    draft, and you can export or copy them yourself.
                  </p>
                </DemoNotice>
              ) : (
                <p className="rounded-xl border border-white/10 p-4 text-[#C8CBD1]">
                  Your answers are anonymous. No name or account is needed. On submit they are sent once over HTTPS to
                  the project&apos;s research endpoint and are never published publicly.
                </p>
              )}
              <p className="mt-3 text-sm text-[#9AA0AA]">
                While you answer, a draft is stored in this browser&apos;s local storage so you do not lose it. It never
                leaves your device unless you press submit{demo ? ' (not possible in demo mode)' : ''}.
              </p>

              <form onSubmit={onSubmit} noValidate className="mt-10 space-y-12" aria-label="Research survey">
                {SURVEY_QUESTIONS.map((q, i) => {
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
                            rows={4}
                            maxLength={MAX_TEXT_LENGTH}
                            placeholder={q.placeholder}
                            value={draft.freeText}
                            onChange={(e) => {
                              setDraft({ ...draft, freeText: e.target.value });
                              setOutcome({ type: 'none' });
                            }}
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
                      index={i + 1}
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

                <div className="space-y-5 border-t border-white/10 pt-8">
                  <AgeConfirm id="survey-adult" checked={adult} onChange={setAdult} error={errors.adult} />
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <button type="submit" className={btn({ size: 'lg' })} disabled={outcome.type === 'sending'}>
                      {outcome.type === 'sending' ? 'Sending…' : demo ? 'Review my answers (demo)' : 'Submit anonymously'}
                    </button>
                    <button type="button" onClick={clearDraft} className={btn({ variant: 'ghost' })}>
                      <Trash2 className="size-4" aria-hidden="true" />
                      Clear saved answers
                    </button>
                  </div>
                </div>
              </form>

              <div role="status" aria-live="polite" className="mt-8 empty:hidden">
                {outcome.type === 'demo' && (
                  <div className="space-y-4 rounded-xl border border-[#D7FF3F]/40 bg-[#D7FF3F]/5 p-5">
                    <p className="font-[var(--font-display)] text-xl font-bold text-[#F5F5F5]">Not submitted. This is a demo.</p>
                    <p className="text-[#C8CBD1]">
                      Your answers are complete, but they have <strong className="text-[#F5F5F5]">not</strong> been sent to
                      the project. They exist only in this browser. If you would like to share them, export the file
                      or copy the JSON and send it to us yourself once a contact channel is published.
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
                    Thank you. Your anonymous answers were sent and your local draft has been cleared.
                  </p>
                )}
                {outcome.type === 'failed' && (
                  <p role="alert" className="rounded-xl border border-[#ff8a8a]/50 p-5 text-[#ffb0b0]">
                    {outcome.message} Your answers are still saved in this browser, so you can try again.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 p-5 sm:p-8">
              <EarlyAccessForm />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
