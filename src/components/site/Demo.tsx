import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Check, X } from 'lucide-react';
import { btn } from '@/components/site/buttons';
import { Badge, Container, Eyebrow, H2, Lime, Section } from '@/components/site/primitives';
import { DEMO_CARDS, INTENTIONS, type DemoCard, type Intention } from '@/content/demoCards';
import { TOPICS, topicLabel, type TopicId } from '@/content/topics';
import { STORAGE_KEYS } from '@/config/site';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { DURATIONS, buildSession, sanitizeBookmarks, type Duration } from '@/lib/demoSession';
import { cn } from '@/lib/utils';

const bookmarkSerializer = {
  serialize: (v: string[]) => JSON.stringify(v),
  deserialize: (s: string) => sanitizeBookmarks(JSON.parse(s)),
};

type Step = 'intention' | 'interests' | 'duration' | 'session' | 'done';
const SETUP_STEPS: Step[] = ['intention', 'interests', 'duration'];

/** Pill-style single/multi select used by the setup steps. */
function Pill({
  type,
  name,
  checked,
  onChange,
  children,
  hint,
}: {
  type: 'radio' | 'checkbox';
  name: string;
  checked: boolean;
  onChange: () => void;
  children: string;
  hint?: string;
}) {
  return (
    <label className="block cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="flex min-h-14 flex-col justify-center rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-3 transition-colors hover:border-white/30 peer-checked:border-[#D7FF3F] peer-checked:bg-[#D7FF3F]/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#D7FF3F]">
        <span className="flex items-center gap-2 font-[var(--font-display)] text-lg font-semibold text-[#F5F5F5]">
          {checked && <Check className="size-4 text-[#D7FF3F]" aria-hidden="true" />}
          {children}
        </span>
        {hint && <span className="text-sm text-[#9AA0AA]">{hint}</span>}
      </span>
    </label>
  );
}

export function Demo() {
  const [step, setStep] = useState<Step>('intention');
  const [intention, setIntention] = useState<Intention | null>(null);
  const [topics, setTopics] = useState<TopicId[]>([]);
  const [duration, setDuration] = useState<Duration | null>(null);
  const [cards, setCards] = useState<DemoCard[]>([]);
  const [index, setIndex] = useState(0);
  const [error, setError] = useState('');
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>(STORAGE_KEYS.bookmarks, [], bookmarkSerializer);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  // Move focus to the new heading on every step / card change (not on first render).
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [step, index]);

  const saved = useMemo(() => DEMO_CARDS.filter((c) => bookmarks.includes(c.id)), [bookmarks]);
  const setupIndex = SETUP_STEPS.indexOf(step);
  const card = cards[index];

  const toggleBookmark = (id: string) =>
    setBookmarks(bookmarks.includes(id) ? bookmarks.filter((b) => b !== id) : [...bookmarks, id]);

  const next = () => {
    setError('');
    if (step === 'intention') {
      if (!intention) return setError('Choose one intention to continue.');
      setStep('interests');
    } else if (step === 'interests') {
      if (topics.length === 0) return setError('Choose at least one interest to continue.');
      setStep('duration');
    } else if (step === 'duration') {
      if (!duration || !intention) return setError('Choose a session length to continue.');
      setCards(buildSession(intention, topics, duration));
      setIndex(0);
      setStep('session');
    }
  };

  const back = () => {
    setError('');
    if (step === 'interests') setStep('intention');
    else if (step === 'duration') setStep('interests');
  };

  const exitSession = () => {
    setCards([]);
    setIndex(0);
    setStep('intention');
  };

  /** Fully resets the demo. A new session is never started automatically. */
  const endSession = () => {
    setIntention(null);
    setTopics([]);
    setDuration(null);
    exitSession();
  };

  const onSessionKey = (e: React.KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (index < cards.length - 1) setIndex(index + 1);
      else setStep('done');
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      setIndex(index - 1);
    }
  };

  const stepTitle: Record<string, string> = {
    intention: 'What are you here for?',
    interests: 'What are you curious about?',
    duration: 'How long do you want?',
  };

  return (
    <Section id="demo" labelledBy="demo-title" className="border-t border-white/10">
      <Container>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Interactive demo</Badge>
          <p className="text-sm text-[#9AA0AA]">Illustrative sample content. Not a real video platform.</p>
        </div>
        <Eyebrow className="mt-8">Try the idea</Eyebrow>
        <H2 id="demo-title" className="max-w-4xl">
          A session that <Lime>ends.</Lime>
        </H2>
        <p className="mt-6 max-w-2xl text-xl text-[#C8CBD1]">
          Answer three quick questions and walk through a short, finite sample session. No autoplay, no endless
          recommendations. Nothing you choose here leaves your browser.
        </p>

        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#14161A]">
          {/* Setup steps */}
          {setupIndex >= 0 && (
            <div className="p-5 sm:p-10">
              <p className="font-[var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[#D7FF3F]">
                Step {setupIndex + 1} of 3
              </p>
              <div className="mt-3 flex gap-1.5" aria-hidden="true">
                {SETUP_STEPS.map((s, i) => (
                  <span key={s} className={cn('h-1 flex-1 rounded-full', i <= setupIndex ? 'bg-[#D7FF3F]' : 'bg-white/10')} />
                ))}
              </div>

              <fieldset className="mt-8 min-w-0 border-0 p-0">
                <legend className="mb-6 w-full">
                  <h3
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-[var(--font-display)] text-3xl font-bold leading-tight outline-offset-8 sm:text-4xl"
                  >
                    {stepTitle[step]}
                  </h3>
                </legend>

                {step === 'intention' && (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {INTENTIONS.map((o) => (
                      <Pill key={o.id} type="radio" name="intention" checked={intention === o.id} onChange={() => { setIntention(o.id); setError(''); }} hint={o.hint}>
                        {o.label}
                      </Pill>
                    ))}
                  </div>
                )}
                {step === 'interests' && (
                  <>
                    <p className="-mt-3 mb-5 text-sm text-[#9AA0AA]">Choose one or more.</p>
                    <div className="grid gap-3 sm:grid-cols-2">
                      {TOPICS.map((t) => (
                        <Pill
                          key={t.id}
                          type="checkbox"
                          name="interests"
                          checked={topics.includes(t.id)}
                          onChange={() => {
                            setError('');
                            setTopics(topics.includes(t.id) ? topics.filter((x) => x !== t.id) : [...topics, t.id]);
                          }}
                        >
                          {t.label}
                        </Pill>
                      ))}
                    </div>
                  </>
                )}
                {step === 'duration' && (
                  <>
                    <div className="grid gap-3 sm:grid-cols-3">
                      {DURATIONS.map((d) => (
                        <Pill key={d.value} type="radio" name="duration" checked={duration === d.value} onChange={() => { setDuration(d.value); setError(''); }}>
                          {d.label}
                        </Pill>
                      ))}
                    </div>
                    <p className="mt-5 max-w-xl text-sm text-[#9AA0AA]">
                      In this demo, your choice only sets the size of a small sample session (3, 4 or 5 cards). It is
                      not a promise that the cards add up to that time.
                    </p>
                  </>
                )}
              </fieldset>

              <p role="alert" className="mt-5 min-h-6 text-sm font-medium text-[#ff8a8a]">
                {error}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {step !== 'intention' && (
                  <button type="button" onClick={back} className={btn({ variant: 'quiet' })}>
                    <ArrowLeft className="size-5" aria-hidden="true" />
                    Back
                  </button>
                )}
                <button type="button" onClick={next} className={btn()}>
                  {step === 'duration' ? 'Start demo session' : 'Continue'}
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Session */}
          {step === 'session' && card && (
            <div onKeyDown={onSessionKey}>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-10">
                <div className="flex min-w-0 items-center gap-3">
                  <Badge>Demo</Badge>
                  <p className="truncate text-sm text-[#C8CBD1]">
                    Card {index + 1} of {cards.length}
                  </p>
                </div>
                <button type="button" onClick={exitSession} className={btn({ variant: 'quiet', size: 'sm' })}>
                  <X className="size-4" aria-hidden="true" />
                  Exit session
                </button>
              </div>

              <div
                role="progressbar"
                aria-label="Session progress"
                aria-valuemin={0}
                aria-valuemax={cards.length}
                aria-valuenow={index + 1}
                aria-valuetext={`Card ${index + 1} of ${cards.length}`}
                className="h-1 bg-white/10"
              >
                <div className="h-full bg-[#D7FF3F] transition-[width] duration-300" style={{ width: `${((index + 1) / cards.length) * 100}%` }} />
              </div>

              <article className="p-5 sm:p-10" aria-live="polite">
                <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.18em] text-[#9AA0AA]">
                  {topicLabel(card.topic)} · about {card.seconds} seconds
                </p>
                <h3
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-4 max-w-3xl font-[var(--font-display)] text-3xl font-bold leading-tight outline-offset-8 sm:text-5xl"
                >
                  {card.title}
                </h3>
                <p className="mt-6 max-w-2xl text-xl leading-relaxed text-[#C8CBD1]">{card.body}</p>

                <div className="mt-8 max-w-2xl rounded-xl border border-[#D7FF3F]/30 bg-[#D7FF3F]/5 p-5">
                  <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.18em] text-[#D7FF3F]">Beyond the screen</p>
                  <p className="mt-2 text-lg text-[#F5F5F5]">{card.offline}</p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleBookmark(card.id)}
                  aria-pressed={bookmarks.includes(card.id)}
                  className={cn(btn({ variant: 'quiet', size: 'sm' }), 'mt-8')}
                >
                  {bookmarks.includes(card.id) ? <BookmarkCheck className="size-4 text-[#D7FF3F]" aria-hidden="true" /> : <Bookmark className="size-4" aria-hidden="true" />}
                  {bookmarks.includes(card.id) ? 'Saved in this browser' : 'Save for later'}
                </button>
              </article>

              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-5 sm:px-10">
                <button type="button" onClick={() => setIndex(index - 1)} disabled={index === 0} className={btn({ variant: 'quiet' })}>
                  <ArrowLeft className="size-5" aria-hidden="true" />
                  Previous
                </button>
                {index < cards.length - 1 ? (
                  <button type="button" onClick={() => setIndex(index + 1)} className={btn()}>
                    Next
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </button>
                ) : (
                  <button type="button" onClick={() => setStep('done')} className={btn()}>
                    Finish session
                    <ArrowRight className="size-5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}

          {step === 'session' && !card && (
            <div className="p-8">
              <p className="text-[#C8CBD1]">No sample cards match this selection yet.</p>
              <button type="button" onClick={exitSession} className={cn(btn({ variant: 'quiet' }), 'mt-4')}>
                Back to start
              </button>
            </div>
          )}

          {/* Done */}
          {step === 'done' && (
            <div className="px-5 py-16 text-center sm:px-10 sm:py-24">
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="font-[var(--font-display)] text-4xl font-bold leading-tight text-[#D7FF3F] outline-offset-8 sm:text-6xl"
              >
                You&apos;re done for now.
              </h3>
              <p className="mx-auto mt-8 max-w-xl text-xl text-[#F5F5F5]">
                Take what inspired you and bring it into the real world.
              </p>
              <p className="mx-auto mt-3 max-w-xl font-[var(--font-display)] text-2xl font-semibold text-[#C8CBD1]">
                Life happens beyond the screen.
              </p>
              <button type="button" onClick={endSession} className={cn(btn({ size: 'lg' }), 'mt-12')}>
                End session
              </button>
            </div>
          )}
        </div>

        {/* Local bookmarks */}
        <div className="mt-8" aria-live="polite">
          {saved.length > 0 && (
            <div className="rounded-2xl border border-white/10 p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-[var(--font-display)] text-xl font-bold">Saved for later ({saved.length})</h3>
                <button type="button" className={btn({ variant: 'ghost', size: 'sm' })} onClick={() => setBookmarks([])}>
                  Clear all
                </button>
              </div>
              <p className="mt-1 text-sm text-[#9AA0AA]">Stored only in this browser. Never sent anywhere.</p>
              <ul className="mt-4 divide-y divide-line">
                {saved.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-4 py-3">
                    <span className="min-w-0">
                      <span className="block truncate font-[var(--font-display)] text-lg font-semibold">{c.title}</span>
                      <span className="text-sm text-[#9AA0AA]">{topicLabel(c.topic)}</span>
                    </span>
                    <button type="button" className={btn({ variant: 'quiet', size: 'sm' })} onClick={() => toggleBookmark(c.id)}>
                      Remove<span className="sr-only">: {c.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
