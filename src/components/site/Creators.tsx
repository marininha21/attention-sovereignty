import { useState, type FormEvent } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { AgeConfirm } from '@/components/forms/AgeConfirm';
import { ChoiceGroup } from '@/components/forms/ChoiceGroup';
import { DemoNotice } from '@/components/forms/DemoNotice';
import { Fieldset, TextField, textInputProps } from '@/components/forms/Field';
import { btn } from '@/components/site/buttons';
import { Badge, Container, Eyebrow, H2, Lime, Section } from '@/components/site/primitives';
import { TOPICS } from '@/content/topics';
import { useCopy } from '@/hooks/useCopy';
import { downloadJson } from '@/lib/clipboard';
import { validateContact } from '@/lib/contact';
import { buildEnvelope, isDemoMode, submitEnvelope, type SubmissionEnvelope } from '@/lib/submission';

const BENEFITS = [
  'Keep ownership of your content.',
  'Non-exclusive content licensing.',
  'Reuse existing original content.',
  'Revenue sharing on paid content.',
  'Direct Lightning contributions.',
  'Transparent compensation.',
  'Freedom to publish elsewhere.',
];

const CATEGORY_OPTIONS = [...TOPICS.map((t) => ({ value: t.id, label: t.label })), { value: 'other', label: 'Something else' }];

const COUNT_OPTIONS = [
  { value: 'none', label: 'None yet' },
  { value: '1-10', label: '1–10' },
  { value: '11-50', label: '11–50' },
  { value: '51-200', label: '51–200' },
  { value: 'gt-200', label: 'More than 200' },
];

const LICENSE_OPTIONS = [
  { value: 'yes', label: 'Yes, I could license existing original content without upfront payment' },
  { value: 'maybe', label: 'Maybe, it depends on the terms' },
  { value: 'no', label: 'No, not without upfront payment' },
];

const MONETIZATION_OPTIONS = [
  { value: 'revenue-share', label: 'Revenue sharing on paid content' },
  { value: 'lightning', label: 'Direct Lightning contributions (Value4Value)' },
  { value: 'content-packs', label: 'Paid content packs' },
  { value: 'mix', label: 'A mix of these' },
  { value: 'unsure', label: 'Not sure yet' },
];

interface Form {
  name: string;
  contact: string;
  category: string;
  link: string;
  count: string;
  license: string;
  monetization: string;
  comments: string;
}

const EMPTY: Form = { name: '', contact: '', category: '', link: '', count: '', license: '', monetization: '', comments: '' };

type Errors = Partial<Record<keyof Form | 'adult', string>>;

function validate(f: Form, adult: boolean): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Please enter a name or pseudonym.';
  const c = validateContact(f.contact);
  if (!c.ok) e.contact = c.error;
  if (!f.category) e.category = 'Please choose a category.';
  if (f.link.trim()) {
    try {
      if (new URL(f.link.trim()).protocol !== 'https:') throw new Error('not https');
    } catch {
      e.link = 'Please enter a full link starting with https://';
    }
  }
  if (!f.count) e.count = 'Please choose a range.';
  if (!f.license) e.license = 'Please choose one option.';
  if (!f.monetization) e.monetization = 'Please choose one option.';
  if (!adult) e.adult = 'Please confirm that you are 18 or older.';
  return e;
}

const ORDER: (keyof Errors)[] = ['name', 'contact', 'category', 'link', 'count', 'license', 'monetization', 'adult'];

type Outcome =
  | { type: 'none' }
  | { type: 'sending' }
  | { type: 'demo'; envelope: SubmissionEnvelope }
  | { type: 'submitted' }
  | { type: 'failed'; message: string };

export function Creators() {
  const demo = isDemoMode();
  const [form, setForm] = useState<Form>(EMPTY);
  const [adult, setAdult] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [outcome, setOutcome] = useState<Outcome>({ type: 'none' });
  const { state: copyState, copy } = useCopy();

  const set = <K extends keyof Form>(key: K, value: Form[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setOutcome({ type: 'none' });
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const found = validate(form, adult);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      document.getElementById(`creator-${first}`)?.focus();
      return;
    }
    const contact = validateContact(form.contact);
    const envelope = buildEnvelope('creator-interest', {
      name: form.name.trim(),
      contactType: contact.ok ? contact.type : undefined,
      contact: form.contact.trim(),
      category: form.category,
      existingContentLink: form.link.trim() || undefined,
      approximateShortVideos: form.count,
      licenseWithoutUpfrontPayment: form.license,
      preferredMonetization: form.monetization,
      comments: form.comments.trim() || undefined,
      adultConfirmed: true,
    });
    setOutcome({ type: 'sending' });
    const result = await submitEnvelope(envelope);
    if (result.status === 'demo') setOutcome({ type: 'demo', envelope });
    else if (result.status === 'submitted') {
      setOutcome({ type: 'submitted' });
      setForm(EMPTY);
      setAdult(false);
    } else setOutcome({ type: 'failed', message: result.message });
  };

  return (
    <Section id="creators" labelledBy="creators-title" className="border-t border-white/10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow>Founding creators</Eyebrow>
            <H2 id="creators-title">
              Creators deserve <Lime>better, too.</Lime>
            </H2>
            <div className="mt-8 space-y-5 text-xl leading-relaxed text-[#C8CBD1]">
              <p>
                We are looking for independent creators who believe that valuable content should not depend on
                addictive algorithms.
              </p>
              <p>Help us explore a different creator economy.</p>
            </div>

            <h3 className="mt-12 font-[var(--font-display)] text-sm font-semibold uppercase tracking-[0.2em] text-[#9AA0AA]">
              Proposed founding creator benefits
            </h3>
            <ul className="mt-4 border-t border-white/10">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3 border-b border-white/10 py-3.5 text-lg text-[#F5F5F5]">
                  <Check className="mt-1.5 size-4 shrink-0 text-[#D7FF3F]" aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>

            <div role="note" className="mt-8 rounded-xl border border-white/10 bg-[#14161A] p-5 text-base text-[#C8CBD1]">
              <p className="font-semibold text-[#F5F5F5]">Please read this first.</p>
              <p className="mt-2">
                This project is in its research phase. These benefits are proposals we want to test, not promises. We
                cannot currently guarantee any earnings. No creators have joined yet, and no payouts exist.
              </p>
            </div>

            <a href="#creator-form" className={`${btn({ size: 'lg' })} mt-8 w-full sm:w-auto`}>
              I&apos;m interested in becoming a founding creator
            </a>
          </div>

          <div className="lg:col-span-6">
            <form
              id="creator-form"
              onSubmit={onSubmit}
              noValidate
              aria-labelledby="creator-form-title"
              className="space-y-7 rounded-2xl border border-white/10 bg-[#14161A] p-5 sm:p-8"
            >
              <div className="flex flex-wrap items-center gap-3">
                <h3 id="creator-form-title" className="font-[var(--font-display)] text-2xl font-bold">
                  Creator interest form
                </h3>
                {demo && <Badge>Demo mode</Badge>}
              </div>
              {demo ? (
                <DemoNotice>
                  <p className="font-semibold">Nothing is sent to the project.</p>
                  <p className="text-[#C8CBD1]">
                    No research endpoint is configured yet. You can fill this out to try the form and export your
                    entry yourself. Expressing interest is not a commitment on either side.
                  </p>
                </DemoNotice>
              ) : (
                <p className="text-[#C8CBD1]">
                  Expressing interest is not a commitment on either side. Your entry is sent once over HTTPS to the
                  project&apos;s research endpoint.
                </p>
              )}

              <TextField id="creator-name" label="Name or pseudonym" required error={errors.name}>
                {(p) => (
                  <input {...p} autoComplete="nickname" type="text" maxLength={100} value={form.name} onChange={(e) => set('name', e.target.value)} />
                )}
              </TextField>

              <TextField id="creator-contact" label="Email or npub" required error={errors.contact} hint="Public keys only. Never enter a private key (nsec).">
                {(p) => (
                  <input {...p} {...textInputProps} type="text" inputMode="email" maxLength={200} value={form.contact} onChange={(e) => set('contact', e.target.value)} />
                )}
              </TextField>

              <TextField id="creator-category" label="Content category" required error={errors.category}>
                {(p) => (
                  <select {...p} value={form.category} onChange={(e) => set('category', e.target.value)}>
                    <option value="">Choose a category…</option>
                    {CATEGORY_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                )}
              </TextField>

              <TextField id="creator-link" label="Link to existing content" error={errors.link} hint="A channel, profile or portfolio you are happy to share publicly.">
                {(p) => (
                  <input {...p} {...textInputProps} type="url" inputMode="url" maxLength={300} placeholder="https://" value={form.link} onChange={(e) => set('link', e.target.value)} />
                )}
              </TextField>

              <TextField id="creator-count" label="Approximate number of existing short videos" required error={errors.count}>
                {(p) => (
                  <select {...p} value={form.count} onChange={(e) => set('count', e.target.value)}>
                    <option value="">Choose a range…</option>
                    {COUNT_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                )}
              </TextField>

              <Fieldset id="creator-license" legend="Would you license existing original content without upfront payment?" required error={errors.license} hint="Non-exclusive. You would keep ownership and stay free to publish elsewhere.">
                <ChoiceGroup name="license" options={LICENSE_OPTIONS} value={form.license ? [form.license] : []} onChange={(v) => set('license', v[0] ?? '')} />
              </Fieldset>

              <Fieldset id="creator-monetization" legend="Preferred monetization model" required error={errors.monetization}>
                <ChoiceGroup name="monetization" options={MONETIZATION_OPTIONS} value={form.monetization ? [form.monetization] : []} onChange={(v) => set('monetization', v[0] ?? '')} />
              </Fieldset>

              <TextField id="creator-comments" label="Comments" hint="Concerns, questions, conditions. Critical feedback is welcome.">
                {(p) => <textarea {...p} rows={4} maxLength={1500} value={form.comments} onChange={(e) => set('comments', e.target.value)} />}
              </TextField>

              <AgeConfirm id="creator-adult" checked={adult} onChange={(v) => { setAdult(v); setErrors((e) => ({ ...e, adult: undefined })); }} error={errors.adult} />

              <button type="submit" className={btn({ size: 'lg' })} disabled={outcome.type === 'sending'}>
                {outcome.type === 'sending' ? 'Sending…' : demo ? 'Review my entry (demo)' : 'Send my interest'}
              </button>

              <div role="status" aria-live="polite" className="empty:hidden">
                {outcome.type === 'demo' && (
                  <div className="space-y-4 rounded-xl border border-[#D7FF3F]/40 bg-[#D7FF3F]/5 p-5">
                    <p className="font-[var(--font-display)] text-xl font-bold">Not submitted. This is a demo.</p>
                    <p className="text-[#C8CBD1]">
                      Your entry has <strong className="text-[#F5F5F5]">not</strong> been sent to the project and is not
                      stored anywhere. Export it if you want to keep or share it yourself.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <button type="button" className={btn({ variant: 'secondary', size: 'sm' })} onClick={() => downloadJson('attention-sovereignty-creator-interest.json', outcome.envelope)}>
                        <Download className="size-4" aria-hidden="true" />
                        Export JSON
                      </button>
                      <button type="button" className={btn({ variant: 'secondary', size: 'sm' })} onClick={() => void copy(JSON.stringify(outcome.envelope, null, 2))}>
                        {copyState === 'copied' ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                        {copyState === 'copied' ? 'Copied' : copyState === 'failed' ? 'Copy failed' : 'Copy JSON'}
                      </button>
                    </div>
                  </div>
                )}
                {outcome.type === 'submitted' && (
                  <p className="rounded-xl border border-[#D7FF3F]/40 bg-[#D7FF3F]/5 p-5 text-[#F5F5F5]">
                    Thank you. Your interest was sent. Nothing is promised yet, but we will be in touch if this moves forward.
                  </p>
                )}
                {outcome.type === 'failed' && (
                  <p role="alert" className="rounded-xl border border-[#ff8a8a]/50 p-5 text-[#ffb0b0]">
                    {outcome.message}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
