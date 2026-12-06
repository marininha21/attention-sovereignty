import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, ChevronRight, ExternalLink, Shuffle, X } from 'lucide-react';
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
  type, name, checked, onChange, children, hint, icon,
}: {
  type: 'radio' | 'checkbox';
  name: string;
  checked: boolean;
  onChange: () => void;
  children: string;
  hint?: string;
  icon?: string;
}) {
  return (
    <label className="block cursor-pointer">
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="flex min-h-14 flex-col justify-center rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-3 transition-colors hover:border-white/30 peer-checked:border-[#D7FF3F] peer-checked:bg-[#D7FF3F]/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#D7FF3F]">
        <span className="flex items-center gap-2.5 font-[var(--font-display)] text-base font-semibold text-[#F5F5F5] sm:text-lg">
          {icon && (
            <span aria-hidden="true" className={cn('text-xl leading-none', checked ? 'text-[#D7FF3F]' : 'text-[#9AA0AA]')}>
              {icon}
            </span>
          )}
          {children}
        </span>
        {hint && <span className="mt-0.5 text-sm text-[#9AA0AA]">{hint}</span>}
      </span>
    </label>
  );
}

/**
 * Cinematic card image area.
 * - If the card has an imageUrl: shows a full-bleed photo with a source badge overlaid.
 * - Otherwise: shows an accent-colour illustrated treatment with a large symbol.
 */
function CardImage({ card }: { card: DemoCard }) {
  const [imgError, setImgError] = useState(false);
  const accent = card.accentColor ?? '#D7FF3F';
  const showPhoto = !!card.imageUrl && !imgError;

  if (showPhoto) {
    return (
      <div className="relative w-full overflow-hidden rounded-2xl bg-[#0B0B0D]" style={{ aspectRatio: '16/9' }}>
        <img
          src={card.imageUrl}
          alt=""
          aria-hidden="true"
          className="size-full object-cover"
          onError={() => setImgError(true)}
          loading="lazy"
        />
        {/* Bottom fade so category / title below reads clearly */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/4"
          style={{ background: 'linear-gradient(to top, rgba(11,11,13,0.7) 0%, transparent 100%)' }}
        />
        {/* Source attribution badge */}
        {card.imageSource && (
          <span className="absolute bottom-3 left-3 rounded-full border border-white/20 bg-[#0B0B0D]/70 px-2.5 py-1 text-[0.65rem] font-medium text-[#C8CBD1] backdrop-blur-sm">
            {card.imageSource}
          </span>
        )}
      </div>
    );
  }

  // Illustrated / accent treatment (fallback or intentional)
  return (
    <div
      className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl"
      style={{
        aspectRatio: '16/9',
        background: `radial-gradient(ellipse at 55% 45%, ${accent}22 0%, #0B0B0D 70%)`,
        border: `1px solid ${accent}22`,
      }}
    >
      {card.visual && (
        <span
          aria-hidden="true"
          className="select-none text-[5rem] leading-none sm:text-[7rem]"
          style={{ filter: `drop-shadow(0 0 40px ${accent}70)` }}
        >
          {card.visual}
        </span>
      )}
    </div>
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
  const [showExplore, setShowExplore] = useState(false);
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>(STORAGE_KEYS.bookmarks, [], bookmarkSerializer);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    headingRef.current?.focus();
    setShowExplore(false);
  }, [step, index]);

  const saved = useMemo(() => DEMO_CARDS.filter((c) => bookmarks.includes(c.id)), [bookmarks]);
  const setupIndex = SETUP_STEPS.indexOf(step);
  const card = cards[index];

  const toggleBookmark = (id: string) =>
    setBookmarks(bookmarks.includes(id) ? bookmarks.filter((b) => b !== id) : [...bookmarks, id]);

  const startSession = (chosenIntention: Intention, chosenTopics: TopicId[], chosenDuration: Duration) => {
    setCards(buildSession(chosenIntention, chosenTopics, chosenDuration));
    setIndex(0);
    setStep('session');
  };

  const surpriseMe = () => {
    const randomIntention = INTENTIONS[Math.floor(Math.random() * INTENTIONS.length)].id;
    const shuffled = [...TOPICS].sort(() => Math.random() - 0.5);
    const randomTopics = shuffled.slice(0, 2 + Math.floor(Math.random() * 2)).map((t) => t.id);
    setIntention(randomIntention);
    setTopics(randomTopics);
    setDuration(5);
    startSession(randomIntention, randomTopics, 5);
  };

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
      startSession(intention, topics, duration);
    }
  };

  const back = () => {
    setError('');
    if (step === 'interests') setStep('intention');
    else if (step === 'duration') setStep('interests');
  };

  const exitSession = () => { setCards([]); setIndex(0); setStep('intention'); };
  const endSession = () => { setIntention(null); setTopics([]); setDuration(null); exitSession(); };

  const onSessionKey = (e: React.KeyboardEvent) => {
    const target = e.target as HTMLElement;
    if (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (index < cards.length - 1) setIndex(index + 1); else setStep('done');
    } else if (e.key === 'ArrowLeft' && index > 0) {
      e.preventDefault();
      setIndex(index - 1);
    }
  };

  const stepTitle: Record<string, string> = {
    intention: 'What are you here for?',
    interests: 'What are you curious about?',
    duration: 'How much time do you want to spend?',
  };

  /* ─── Render ───────────────────────────────────────────────────────── */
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
        <p className="mt-6 max-w-2xl text-lg text-[#C8CBD1] sm:text-xl">
          Configure a short, finite sample session. No autoplay. No endless recommendations. Nothing you choose here
          leaves your browser.
        </p>

        {/* ── Player shell ─────────────────────────────────────────── */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-[#14161A]">

          {/* ── Setup steps ──────────────────────────────────────────── */}
          {setupIndex >= 0 && (
            <div className="p-5 sm:p-10">
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-[var(--font-display)] text-sm font-semibold uppercase tracking-[0.18em] text-[#D7FF3F]">
                    Step {setupIndex + 1} of 3
                  </p>
                  <div className="mt-3 flex gap-1.5" aria-hidden="true">
                    {SETUP_STEPS.map((s, i) => (
                      <span key={s} className={cn('h-1 flex-1 rounded-full', i <= setupIndex ? 'bg-[#D7FF3F]' : 'bg-white/10')} />
                    ))}
                  </div>
                </div>
                {setupIndex === 0 && (
                  <button
                    type="button"
                    onClick={surpriseMe}
                    className={cn(btn({ variant: 'secondary', size: 'sm' }), 'shrink-0 self-start sm:self-center')}
                  >
                    <Shuffle className="size-4" aria-hidden="true" />
                    Surprise me
                  </button>
                )}
              </div>

              <fieldset className="min-w-0 border-0 p-0">
                <legend className="mb-6 w-full">
                  <h3
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-[var(--font-display)] text-2xl font-bold leading-tight outline-offset-8 sm:text-3xl lg:text-4xl"
                  >
                    {stepTitle[step]}
                  </h3>
                </legend>

                {step === 'intention' && (
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {INTENTIONS.map((o) => (
                      <Pill key={o.id} type="radio" name="intention" checked={intention === o.id}
                        onChange={() => { setIntention(o.id); setError(''); }} hint={o.hint} icon={o.icon}>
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
                        <Pill key={t.id} type="checkbox" name="interests" checked={topics.includes(t.id)}
                          onChange={() => {
                            setError('');
                            setTopics(topics.includes(t.id) ? topics.filter((x) => x !== t.id) : [...topics, t.id]);
                          }}>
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
                        <Pill key={d.value} type="radio" name="duration" checked={duration === d.value}
                          onChange={() => { setDuration(d.value); setError(''); }}>
                          {d.label}
                        </Pill>
                      ))}
                    </div>
                    <p className="mt-5 max-w-xl text-sm text-[#9AA0AA]">
                      This demo contains a small illustrative sample. The session will show 3–5 cards regardless of
                      the time selected — fewer than a real session would contain.
                    </p>
                  </>
                )}
              </fieldset>

              <p role="alert" className="mt-5 min-h-6 text-sm font-medium text-[#ff8a8a]">{error}</p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {step !== 'intention' && (
                  <button type="button" onClick={back} className={btn({ variant: 'quiet' })}>
                    <ArrowLeft className="size-5" aria-hidden="true" /> Back
                  </button>
                )}
                <button type="button" onClick={next} className={btn()}>
                  {step === 'duration' ? 'Start session' : 'Continue'}
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* ── Active session ──────────────────────────────────────── */}
          {step === 'session' && card && (
            <div onKeyDown={onSessionKey}>
              {/* Session top bar */}
              <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-2 sm:px-6">
                <span className="font-[var(--font-display)] text-sm font-bold tracking-tight text-[#D7FF3F]">
                  attention.
                </span>
                <button type="button" onClick={exitSession} className="text-sm text-[#C8CBD1] transition-colors hover:text-[#F5F5F5]">
                  End session
                </button>
              </div>

              {/* Progress bar */}
              <div className="h-0.5 bg-white/10">
                <div
                  className="h-full bg-[#D7FF3F] transition-[width] duration-300"
                  style={{ width: `${((index + 1) / cards.length) * 100}%` }}
                  role="progressbar"
                  aria-label="Session progress"
                  aria-valuemin={0}
                  aria-valuemax={cards.length}
                  aria-valuenow={index + 1}
                  aria-valuetext={`${index + 1} of ${cards.length}`}
                />
              </div>

              {/* Counter row */}
              <div className="flex items-center justify-between px-5 py-3 sm:px-6">
                <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.14em] text-[#9AA0AA]">
                  Your session
                </p>
                <p className="text-sm text-[#9AA0AA]">{index + 1} of {cards.length}</p>
              </div>

              {/* Card content */}
              <article className="px-4 pb-4 sm:px-6 sm:pb-6" aria-live="polite">
                {/* Cinematic image */}
                <CardImage card={card} />

                {/* Category + metadata */}
                <div className="mt-4 flex items-center justify-between gap-3">
                  <p className="font-[var(--font-display)] text-xs font-semibold uppercase tracking-[0.14em] text-[#D7FF3F]">
                    {card.categoryLabel ?? topicLabel(card.topic)}
                  </p>
                </div>

                {/* Title */}
                <h3
                  ref={headingRef}
                  tabIndex={-1}
                  className="mt-2 font-[var(--font-display)] text-xl font-bold leading-snug outline-offset-8 sm:text-2xl lg:text-3xl"
                >
                  {card.title}
                </h3>

                {/* Metadata row: type · duration · bookmark */}
                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="text-sm text-[#9AA0AA]">
                    Visual sample · {card.seconds}s concept
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(card.id)}
                    aria-pressed={bookmarks.includes(card.id)}
                    aria-label={bookmarks.includes(card.id) ? `Remove "${card.title}" from saved` : `Save "${card.title}" for later`}
                    className="shrink-0 rounded-lg p-1.5 text-[#9AA0AA] transition-colors hover:text-[#D7FF3F]"
                  >
                    {bookmarks.includes(card.id)
                      ? <BookmarkCheck className="size-5 text-[#D7FF3F]" aria-hidden="true" />
                      : <Bookmark className="size-5" aria-hidden="true" />}
                  </button>
                </div>

                {/* Body text — revealed below the fold feel */}
                <p className="mt-4 text-base leading-relaxed text-[#C8CBD1] sm:text-lg">{card.body}</p>

                {/* Beyond the screen */}
                <div className="mt-5 rounded-xl border border-[#D7FF3F]/25 bg-[#D7FF3F]/5 px-4 py-3">
                  <p className="font-[var(--font-display)] text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#D7FF3F]">
                    Beyond the screen
                  </p>
                  <p className="mt-1.5 text-sm text-[#F5F5F5]">{card.offline}</p>
                </div>

                {/* Explore further */}
                {card.exploreFurther && (
                  <div className="mt-3">
                    {showExplore ? (
                      <div className="rounded-xl border border-white/10 bg-[#0B0B0D] px-4 py-3">
                        <p className="font-[var(--font-display)] text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#9AA0AA]">
                          Explore this topic
                        </p>
                        <p className="mt-1.5 text-sm text-[#C8CBD1]">{card.exploreFurther}</p>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setShowExplore(true)}
                        className="flex items-center gap-1.5 text-sm text-[#9AA0AA] transition-colors hover:text-[#D7FF3F]"
                      >
                        <ChevronRight className="size-4" aria-hidden="true" />
                        Explore this topic
                      </button>
                    )}
                  </div>
                )}
              </article>

              {/* Navigation bar */}
              <div className="flex items-center justify-between gap-3 border-t border-white/10 px-5 py-4 sm:px-6">
                <button
                  type="button"
                  onClick={() => setIndex(index - 1)}
                  disabled={index === 0}
                  className={btn({ variant: 'quiet', size: 'sm' })}
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Previous
                </button>
                {index < cards.length - 1 ? (
                  <button type="button" onClick={() => setIndex(index + 1)} className={btn({ size: 'sm' })}>
                    Next
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button type="button" onClick={() => setStep('done')} className={btn({ size: 'sm' })}>
                    Finish
                    <ArrowRight className="size-4" aria-hidden="true" />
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

          {/* ── Session complete ──────────────────────────────────── */}
          {step === 'done' && (
            <div className="px-5 py-16 text-center sm:px-10 sm:py-24">
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="font-[var(--font-display)] text-4xl font-bold leading-tight text-[#D7FF3F] outline-offset-8 sm:text-6xl"
              >
                That's your session.
              </h3>
              <p className="mx-auto mt-6 max-w-md text-xl text-[#F5F5F5]">
                Keep what inspired you. Explore further when you choose.
              </p>
              <div className="mx-auto mt-10 flex max-w-xs flex-col gap-3">
                {saved.length > 0 && (
                  <p className="text-sm text-[#9AA0AA]">
                    {saved.length} item{saved.length !== 1 ? 's' : ''} saved in your browser.
                  </p>
                )}
                <a href="#research" className={btn({ size: 'lg' })}>
                  Help shape this idea
                  <ExternalLink className="size-5" aria-hidden="true" />
                </a>
                <button type="button" onClick={endSession} className={btn({ variant: 'secondary', size: 'lg' })}>
                  New session
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── Saved bookmarks ──────────────────────────────────────────── */}
        <div className="mt-8" aria-live="polite">
          {saved.length > 0 && (
            <div className="rounded-2xl border border-white/10 p-5 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-[var(--font-display)] text-xl font-bold">
                  Saved for later ({saved.length})
                </h3>
                <button type="button" className={btn({ variant: 'ghost', size: 'sm' })} onClick={() => setBookmarks([])}>
                  Clear all
                </button>
              </div>
              <p className="mt-1 text-sm text-[#9AA0AA]">Stored only in this browser. Never sent anywhere.</p>
              <ul className="mt-4 divide-y divide-line">
                {saved.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-4 py-3">
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        {c.visual && !c.imageUrl && (
                          <span aria-hidden="true" className="shrink-0 text-lg leading-none">{c.visual}</span>
                        )}
                        <span className="block truncate font-[var(--font-display)] text-base font-semibold sm:text-lg">
                          {c.title}
                        </span>
                      </span>
                      <span className="text-sm text-[#9AA0AA]">{c.categoryLabel ?? topicLabel(c.topic)}</span>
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
