import type { TopicId } from '@/content/topics';

export type Intention = 'discover' | 'learn' | 'build' | 'think' | 'fun';

export const INTENTIONS: { id: Intention; label: string; hint: string; icon: string }[] = [
  { id: 'discover', label: 'Discover', hint: 'Surprise me with something new.', icon: '✦' },
  { id: 'learn', label: 'Learn', hint: 'Teach me one clear idea.', icon: '◎' },
  { id: 'build', label: 'Build', hint: 'Give me something I can do.', icon: '⬡' },
  { id: 'think', label: 'Think', hint: 'Give me a question to sit with.', icon: '◈' },
  { id: 'fun', label: 'Have fun', hint: 'Make me smile.', icon: '◌' },
];

export type MediaType = 'text' | 'image' | 'illustrated-story' | 'video';

export interface DemoCard {
  id: string;
  topic: TopicId;
  /** Human-readable category label shown in the player (overrides topicLabel if set). */
  categoryLabel?: string;
  intentions: Intention[];
  title: string;
  body: string;
  /** A small invitation to leave the screen. Every card has one. */
  offline: string;
  /** Rough reading time in seconds, for illustration only. */
  seconds: number;
  /** Media type for the visual player. */
  mediaType: MediaType;
  /**
   * URL for the card image. Use Wikimedia Commons or other confirmed
   * public-domain / CC0 sources only. Leave empty to fall back to the
   * accent-colour illustrated treatment.
   */
  imageUrl?: string;
  /** Short attribution shown as a pill badge on the image. */
  imageSource?: string;
  /** Optional visual accent color for illustrated / text cards. */
  accentColor?: string;
  /** Optional emoji or symbol to illustrate text / accent cards. */
  visual?: string;
  /** Optional "explore further" prompt. */
  exploreFurther?: string;
}

/**
 * Illustrative placeholder content, written for this demo.
 * Images are from Wikimedia Commons (public domain / CC0) or NASA public domain.
 * This is NOT licensed creator content and is not a real video catalogue.
 */
export const DEMO_CARDS: DemoCard[] = [
  // Bitcoin & Money
  {
    id: 'money-value',
    topic: 'bitcoin',
    categoryLabel: 'Bitcoin & Money',
    intentions: ['learn', 'think'],
    title: 'Why is money valuable?',
    body: 'Money works because many people agree it can be exchanged for what they need. Good money is durable, divisible, portable and hard to fake. The deeper question is who decides how much of it exists.',
    offline: 'Ask someone what they think makes a coin or a banknote worth anything.',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#D7FF3F',
    visual: '₿',
    exploreFurther: 'Read about the history of money, from shells to gold to digital.',
  },
  {
    id: 'satoshi',
    topic: 'bitcoin',
    categoryLabel: 'Bitcoin & Money',
    intentions: ['learn', 'discover'],
    title: 'What is a satoshi?',
    body: 'One bitcoin can be divided into 100 million smaller units called satoshis. That makes tiny payments possible — from a few cents to a few thousand — without rounding to the nearest dollar.',
    offline: 'Next time you pay for something small, notice how many steps the payment took.',
    seconds: 35,
    mediaType: 'illustrated-story',
    accentColor: '#D7FF3F',
    visual: '⚡',
  },
  {
    id: 'self-custody',
    topic: 'bitcoin',
    categoryLabel: 'Bitcoin & Money',
    intentions: ['think', 'build'],
    title: 'What does "self-custody" mean?',
    body: 'Self-custody means you hold the keys that control your money, instead of trusting a company to hold it for you. It brings freedom, and also responsibility: nobody can reset a lost key for you.',
    offline: 'Think of one valuable thing you would never hand to a stranger. Why that one?',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#D7FF3F',
    visual: '🔑',
    exploreFurther: 'Look into hardware wallets and how they work.',
  },

  // Privacy & Freedom Tech
  {
    id: 'encryption',
    topic: 'freedom-tech',
    categoryLabel: 'Privacy & Freedom Tech',
    intentions: ['learn', 'discover'],
    title: 'How encryption protects your privacy',
    body: 'Encryption scrambles a message with a key so that only someone holding the matching key can read it. Anyone who intercepts it along the way sees only noise. Your messages, photos and financial data stay yours.',
    offline: 'Close a curtain today and notice: privacy is not hiding something, it is choosing who sees what.',
    seconds: 35,
    mediaType: 'illustrated-story',
    accentColor: '#B8FF66',
    visual: '🔐',
    exploreFurther: 'Try Signal or another end-to-end encrypted messaging app.',
  },
  {
    id: 'open-protocol',
    topic: 'freedom-tech',
    categoryLabel: 'Privacy & Freedom Tech',
    intentions: ['think', 'learn'],
    title: 'What is an open protocol?',
    body: 'A protocol is a set of shared rules. Email is one: you can switch providers and still reach everyone. Open protocols let your identity and your audience move with you if an app disappears.',
    offline: 'Name one online service you would struggle to leave. What would make leaving easier?',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#B8FF66',
    visual: '🌐',
  },
  {
    id: 'backup-321',
    topic: 'freedom-tech',
    categoryLabel: 'Privacy & Freedom Tech',
    intentions: ['build'],
    title: 'The 3-2-1 backup rule',
    body: 'Keep three copies of what matters, on two different kinds of storage, with one copy somewhere else. It is a simple habit that turns a disaster into an inconvenience.',
    offline: 'Pick one folder you could not bear to lose and plan where its three copies would live.',
    seconds: 30,
    mediaType: 'illustrated-story',
    accentColor: '#9AA0AA',
    visual: '💾',
    exploreFurther: 'Set up an automated backup routine this week.',
  },

  // Science & Technology
  {
    id: 'black-hole',
    topic: 'science',
    categoryLabel: 'Science & Curiosity',
    intentions: ['discover', 'learn'],
    title: 'What happens inside a black hole?',
    body: 'Past the event horizon, nothing can escape — not even light. From outside, you would appear to freeze at the edge as time dilates. Inside, our best theories predict a singularity where they stop working.',
    offline: 'Look at the sky tonight. Everything you see is light that managed to escape from somewhere.',
    seconds: 45,
    mediaType: 'image',
    // NASA/ESA public domain: simulated black hole from the film Interstellar / Wikimedia Commons
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Black_hole_-_Messier_87_crop_max_res.jpg/1280px-Black_hole_-_Messier_87_crop_max_res.jpg',
    imageSource: 'Event Horizon Telescope / CC BY 4.0',
    exploreFurther: 'Look up the first ever photograph of a black hole, taken in 2019 by the Event Horizon Telescope.',
  },
  {
    id: 'dark-night-sky',
    topic: 'science',
    categoryLabel: 'Science & Curiosity',
    intentions: ['think', 'discover'],
    title: 'Why is the night sky dark?',
    body: 'If the universe were infinite, unchanging and full of stars, every line of sight would end on a star and the sky would glow white. It is dark because the universe has a finite age — only a limited amount of light has reached us.',
    offline: 'Step outside after dark for two minutes and just look up.',
    seconds: 45,
    mediaType: 'image',
    // NASA Hubble Deep Field — public domain
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Hubble_ultra_deep_field.jpg/1280px-Hubble_ultra_deep_field.jpg',
    imageSource: 'NASA / ESA — Public domain',
  },
  {
    id: 'gps',
    topic: 'science',
    categoryLabel: 'Science & Curiosity',
    intentions: ['learn'],
    title: 'How does GPS know where you are?',
    body: 'Satellites broadcast the exact time. Your device compares when signals from at least four satellites arrive and works out its position from the tiny differences. Your phone only listens; it does not tell the satellites anything.',
    offline: 'Find north without your phone: where does the sun set today?',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#FF9B3F',
    visual: '🛰️',
  },
  {
    id: 'optical-illusions',
    topic: 'science',
    categoryLabel: 'Psychology & Discovery',
    intentions: ['discover', 'fun'],
    title: 'Why does your brain see patterns?',
    body: 'Your brain does not see reality directly — it makes predictions based on past experience and fills in gaps. Optical illusions exploit these shortcuts. What you see as motion or depth is actually your brain\'s model of the world, not the world itself.',
    offline: 'Draw a simple spiral and watch how your perception shifts as you stare at the center.',
    seconds: 40,
    mediaType: 'illustrated-story',
    // Neon lime geometric impossible figure
    accentColor: '#D7FF3F',
    visual: '◈',
    exploreFurther: 'Search for the "Hermann grid illusion" and see your brain construct shapes that aren\'t there.',
  },

  // Languages
  {
    id: 'ichigo-ichie',
    topic: 'languages',
    categoryLabel: 'Languages & Culture',
    intentions: ['think', 'discover'],
    title: 'A Japanese phrase worth knowing',
    body: '"Ichigo ichie" (一期一会) is often translated as "one time, one meeting". It is a reminder to treat each encounter as unrepeatable, because this exact moment will never happen again.',
    offline: 'Give your full attention to the very next conversation you have.',
    seconds: 30,
    mediaType: 'illustrated-story',
    accentColor: '#FF6B6B',
    visual: '一',
    exploreFurther: 'Learn five more Japanese phrases this week — just five minutes a day.',
  },
  {
    id: 'saudade',
    topic: 'languages',
    categoryLabel: 'Languages & Culture',
    intentions: ['discover', 'think'],
    title: 'The word "saudade"',
    body: 'Portuguese has a word for a deep, affectionate longing for something or someone that is absent. It is often described as untranslatable — a kind of love combined with grief and hope.',
    offline: 'Who or what do you miss today? Consider telling them.',
    seconds: 30,
    mediaType: 'illustrated-story',
    accentColor: '#6B7CFF',
    visual: '🌊',
  },
  {
    id: 'thank-you',
    topic: 'languages',
    categoryLabel: 'Languages & Culture',
    intentions: ['learn', 'build', 'fun'],
    title: 'Thank you in five languages',
    body: 'Danke (German). Gracias (Spanish). Merci (French). Obrigado / Obrigada (Portuguese). Arigatō (Japanese). Learning to say thank you is the cheapest way to start a conversation anywhere.',
    offline: 'Say thank you out loud, in a language that is not yours, to someone today.',
    seconds: 30,
    mediaType: 'illustrated-story',
    accentColor: '#D7FF3F',
    visual: '🗣️',
  },

  // Music & Arts
  {
    id: 'first-chord',
    topic: 'music-arts',
    categoryLabel: 'Music & Skills',
    intentions: ['build', 'learn'],
    title: 'Your first guitar chord.',
    body: 'E minor is the friendliest first chord. Press the second fret of the A string with your middle finger and the second fret of the D string with your ring finger, then strum all six strings.',
    offline: 'No guitar? Hum a note and hold it until it fades. That is the whole idea of a chord: notes sounding together.',
    seconds: 35,
    mediaType: 'image',
    // Wikimedia Commons: guitar fretboard close-up, CC0
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/GuitareClassique5.png/1280px-GuitareClassique5.png',
    imageSource: 'Wikimedia Commons — CC BY-SA',
    exploreFurther: 'Learn the G and D chords and you can play hundreds of songs.',
  },
  {
    id: 'musical-chills',
    topic: 'music-arts',
    categoryLabel: 'Music & Arts',
    intentions: ['discover', 'think'],
    title: 'Why do some songs give you chills?',
    body: 'Music builds expectations and then plays with them. Researchers have linked those moments of anticipation and surprise to the brain\'s reward system. A well-placed key change can feel genuinely physical.',
    offline: 'Listen to one song all the way through, with nothing else going on.',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#FF6B9D',
    visual: '🎵',
  },
  {
    id: 'twelve-bar-blues',
    topic: 'music-arts',
    categoryLabel: 'Music & Arts',
    intentions: ['learn', 'fun'],
    title: 'The 12-bar blues in one minute',
    body: 'A huge amount of blues and early rock is built on one pattern: twelve bars using just three chords — I, IV and V. Once you hear it, you will notice it everywhere, from BB King to The Beatles.',
    offline: 'Tap four beats per bar and count to twelve. You are already playing the form.',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#B8FF66',
    visual: '🎹',
    exploreFurther: 'Find a 12-bar blues backing track and improvise over it.',
  },

  // Personal Growth
  {
    id: 'boredom',
    topic: 'personal-growth',
    categoryLabel: 'Personal Growth',
    intentions: ['think', 'discover'],
    title: 'Why boredom can be useful',
    body: 'When nothing is demanding your attention, your mind starts to wander. Researchers link that wandering state to creativity and long-term planning. Constant stimulation leaves little room for it.',
    offline: 'Next time you wait in line, leave your phone in your pocket for two minutes.',
    seconds: 35,
    mediaType: 'illustrated-story',
    accentColor: '#C8CBD1',
    visual: '☁️',
    exploreFurther: 'Try a ten-minute "do nothing" practice once this week.',
  },
  {
    id: 'slow-exhale',
    topic: 'personal-growth',
    categoryLabel: 'Personal Growth',
    intentions: ['build', 'learn'],
    title: 'The two-minute reset',
    body: 'Breathe in through your nose for four seconds, then out for six. Making the exhale longer than the inhale activates the parasympathetic nervous system — a widely used technique to settle down quickly.',
    offline: 'Try six slow breaths right now, before you move to the next card.',
    seconds: 30,
    mediaType: 'illustrated-story',
    accentColor: '#B8FF66',
    visual: '🌬️',
  },
  {
    id: 'evening-question',
    topic: 'personal-growth',
    categoryLabel: 'Personal Growth',
    intentions: ['think'],
    title: 'One question for tonight',
    body: '"What did I give my attention to today that I would choose again?" It takes ten seconds to ask and it quietly changes what you choose tomorrow.',
    offline: 'Write the answer on paper, not on a screen.',
    seconds: 25,
    mediaType: 'illustrated-story',
    accentColor: '#D7FF3F',
    visual: '🌙',
    exploreFurther: 'Start a one-sentence journal: one line per night for thirty days.',
  },

  // Practical Skills
  {
    id: 'bowline',
    topic: 'practical-skills',
    categoryLabel: 'Practical Skills',
    intentions: ['build', 'learn'],
    title: 'How to tie a bowline',
    body: 'Make a small loop in the rope. The rabbit comes up out of the hole, goes around the tree, and goes back down the hole. Pull tight. It makes a loop that will not slip and is still easy to untie.',
    offline: 'Grab a shoelace and practice until you can do it without thinking.',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#FF9B3F',
    visual: '🪢',
    exploreFurther: 'Learn two more knots: the cleat hitch and the clove hitch.',
  },
  {
    id: 'lateral-reading',
    topic: 'practical-skills',
    categoryLabel: 'Practical Skills',
    intentions: ['build', 'think'],
    title: 'Check a source in 60 seconds',
    body: 'Do not study a suspicious page — leave it. Open a new tab and search for who is behind it. Professional fact-checkers call this lateral reading and it is far more effective than reading deeply.',
    offline: 'Pick one claim you read today and trace it back to where it started.',
    seconds: 35,
    mediaType: 'illustrated-story',
    accentColor: '#C8CBD1',
    visual: '🔍',
    exploreFurther: 'Practice with three articles this week: fact-check the source, not just the story.',
  },
  {
    id: 'read-label',
    topic: 'practical-skills',
    categoryLabel: 'Practical Skills',
    intentions: ['build', 'learn'],
    title: 'Read an ingredient list',
    body: 'Ingredients are listed from the largest amount to the smallest. If sugar appears near the top, it is a main ingredient — no matter how healthy the front of the packaging looks.',
    offline: 'Check the ingredient list of the next thing you eat.',
    seconds: 30,
    mediaType: 'illustrated-story',
    accentColor: '#B8FF66',
    visual: '🏷️',
  },

  // Culture & Humor
  {
    id: 'pareidolia',
    topic: 'culture-humor',
    categoryLabel: 'Psychology & Discovery',
    intentions: ['fun', 'discover'],
    title: 'Why do you see faces in everything?',
    body: 'Electrical sockets, car fronts, toast: the brain is so primed to spot faces that it finds them in random patterns. The effect is called pareidolia — a feature, not a bug.',
    offline: 'Find three faces in objects around you right now.',
    seconds: 30,
    mediaType: 'illustrated-story',
    accentColor: '#FF6B9D',
    visual: '😶',
  },
  {
    id: 'why-laugh',
    topic: 'culture-humor',
    categoryLabel: 'Culture & Humor',
    intentions: ['think', 'fun'],
    title: 'Why do we laugh?',
    body: 'Laughter is mostly social. Studies suggest we laugh far more often around other people than alone, and often at things that are not particularly funny. It is a bonding signal that says "we are okay together."',
    offline: 'Make someone laugh today. Bonus points if it is in person.',
    seconds: 35,
    mediaType: 'illustrated-story',
    accentColor: '#D7FF3F',
    visual: '😄',
  },
  {
    id: 'stories',
    topic: 'culture-humor',
    categoryLabel: 'Culture & Humanity',
    intentions: ['think', 'discover'],
    title: 'Why does every culture tell stories?',
    body: 'Anthropologists find storytelling in every known human society. Stories carry warnings, values and jokes across generations without needing a single written word.',
    offline: 'Tell someone a story from your own life, out loud, without a screen.',
    seconds: 35,
    mediaType: 'illustrated-story',
    accentColor: '#FF9B3F',
    visual: '📖',
    exploreFurther: 'Read one short story by a writer from a country you have never visited.',
  },

  // Philosophy & Critical Thinking
  {
    id: 'ship-of-theseus',
    topic: 'philosophy',
    categoryLabel: 'Philosophy & Discovery',
    intentions: ['think', 'discover'],
    title: 'The Ship of Theseus',
    body: 'If you replace every plank of a ship, one by one, is it still the same ship? Ancient Greeks asked this. It applies to your body — most of your cells are replaced every few years. It applies to your mind too.',
    offline: 'Think about one thing in your life that has changed so much it might be entirely different now.',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#6B7CFF',
    visual: '⛵',
    exploreFurther: 'Look into the philosophy of personal identity — Locke and Parfit offer very different answers.',
  },
  {
    id: 'stoic-morning',
    topic: 'philosophy',
    categoryLabel: 'Philosophy & Thinking',
    intentions: ['think', 'build'],
    title: 'The Stoic morning question',
    body: 'Marcus Aurelius began each day by asking: "What do I control today, and what do I not?" The Stoics divided the world into two categories — things within our power and things outside it.',
    offline: 'Ask yourself the Stoic question right now. What is actually within your power today?',
    seconds: 35,
    mediaType: 'illustrated-story',
    accentColor: '#C8CBD1',
    visual: '🏛️',
    exploreFurther: 'Read the opening pages of Epictetus\'s Enchiridion — it is short and completely free.',
  },
  {
    id: 'socratic-question',
    topic: 'philosophy',
    categoryLabel: 'Philosophy & Discovery',
    intentions: ['think'],
    title: 'An interesting philosophical question',
    body: '"If you could know the exact date and time of your death, would you want to know?" There is no right answer. Some find it motivating. Others find it paralysing. What does your answer tell you about how you are living now?',
    offline: 'Sit with the question for a few minutes without reaching for a device.',
    seconds: 30,
    mediaType: 'illustrated-story',
    accentColor: '#FF6B9D',
    visual: '❓',
  },

  // Mathematics & Logic
  {
    id: 'fibonacci',
    topic: 'math',
    categoryLabel: 'Mathematics & Logic',
    intentions: ['discover', 'learn'],
    title: 'A surprising mathematical pattern',
    body: 'Start with 1 and 1. Add them: 2, 3, 5, 8, 13, 21... The ratio between consecutive Fibonacci numbers approaches the golden ratio. This pattern appears in sunflower seeds, galaxy spirals and human proportions.',
    offline: 'Count the spirals on a pinecone or sunflower head. You will almost certainly find a Fibonacci number.',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#D7FF3F',
    visual: '🌀',
    exploreFurther: 'Look at the Fibonacci sequence in nature using slow-motion footage of sunflower growth.',
  },
  {
    id: 'monty-hall',
    topic: 'math',
    categoryLabel: 'Mathematics & Logic',
    intentions: ['think', 'fun'],
    title: 'The Monty Hall problem',
    body: 'Three doors: one has a car, two have goats. You pick door 1. The host opens door 3, revealing a goat. Should you switch? Almost everyone says it doesn\'t matter. They are wrong. Switching wins two-thirds of the time.',
    offline: 'Try it with a friend using cups and a coin.',
    seconds: 45,
    mediaType: 'illustrated-story',
    accentColor: '#FF9B3F',
    visual: '🚪',
    exploreFurther: 'Simulate the Monty Hall problem 100 times and see the probability converge.',
  },
  {
    id: 'infinity',
    topic: 'math',
    categoryLabel: 'Mathematics & Logic',
    intentions: ['discover', 'think'],
    title: 'Some infinities are bigger than others',
    body: 'Georg Cantor proved that the infinity of real numbers is strictly larger than the infinity of whole numbers. There are as many numbers between 0 and 1 as there are in the entire number line.',
    offline: 'Try to imagine a number so large that adding one makes no difference. Notice how your mind resists it.',
    seconds: 40,
    mediaType: 'illustrated-story',
    accentColor: '#B8FF66',
    visual: '∞',
    exploreFurther: 'Look into Cantor\'s diagonal argument — the proof is elegant enough to follow without advanced maths.',
  },
];
