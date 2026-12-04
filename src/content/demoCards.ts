import type { TopicId } from '@/content/topics';

export type Intention = 'discover' | 'learn' | 'build' | 'think' | 'fun';

export const INTENTIONS: { id: Intention; label: string; hint: string }[] = [
  { id: 'discover', label: 'Discover', hint: 'Surprise me with something new.' },
  { id: 'learn', label: 'Learn', hint: 'Teach me one clear idea.' },
  { id: 'build', label: 'Build', hint: 'Give me something I can do.' },
  { id: 'think', label: 'Think', hint: 'Give me a question to sit with.' },
  { id: 'fun', label: 'Have fun', hint: 'Make me smile.' },
];

export interface DemoCard {
  id: string;
  topic: TopicId;
  intentions: Intention[];
  title: string;
  body: string;
  /** A small invitation to leave the screen. Every card has one. */
  offline: string;
  /** Rough reading time in seconds, for illustration only. */
  seconds: number;
}

/**
 * Illustrative placeholder content, written for this demo.
 * It is NOT licensed creator content and is not a real video catalogue.
 */
export const DEMO_CARDS: DemoCard[] = [
  // Bitcoin & Money
  {
    id: 'money-value',
    topic: 'bitcoin',
    intentions: ['learn', 'think'],
    title: 'Why is money valuable?',
    body: 'Money works because many people agree it can be exchanged for what they need. Good money is durable, divisible, portable and hard to fake. The deeper question is who decides how much of it exists.',
    offline: 'Ask someone what they think makes a coin or a banknote worth anything.',
    seconds: 40,
  },
  {
    id: 'satoshi',
    topic: 'bitcoin',
    intentions: ['learn', 'discover'],
    title: 'What is a satoshi?',
    body: 'One bitcoin can be divided into 100 million smaller units called satoshis. That makes tiny payments possible, from a few cents to a few thousand, without rounding to the nearest dollar.',
    offline: 'Next time you pay for something small, notice how many steps the payment took.',
    seconds: 35,
  },
  {
    id: 'self-custody',
    topic: 'bitcoin',
    intentions: ['think', 'build'],
    title: 'What does "self-custody" mean?',
    body: 'Self-custody means you hold the keys that control your money, instead of trusting a company to hold it for you. It brings freedom, and also responsibility: nobody can reset a lost key for you.',
    offline: 'Think of one valuable thing you would never hand to a stranger. Why that one?',
    seconds: 40,
  },

  // Freedom Tech & Privacy
  {
    id: 'encryption',
    topic: 'freedom-tech',
    intentions: ['learn', 'discover'],
    title: 'How encryption protects your privacy',
    body: 'Encryption scrambles a message with a key so that only someone holding the matching key can read it. Anyone who intercepts it along the way sees only noise.',
    offline: 'Close a curtain today and notice: privacy is not hiding something, it is choosing who sees what.',
    seconds: 35,
  },
  {
    id: 'open-protocol',
    topic: 'freedom-tech',
    intentions: ['think', 'learn'],
    title: 'What is an open protocol?',
    body: 'A protocol is a set of shared rules. Email is one: you can switch providers and still reach everyone. Open protocols let your identity and your audience move with you if an app disappears.',
    offline: 'Name one online service you would struggle to leave. What would make leaving easier?',
    seconds: 40,
  },
  {
    id: 'backup-321',
    topic: 'freedom-tech',
    intentions: ['build'],
    title: 'The 3-2-1 backup rule',
    body: 'Keep three copies of what matters, on two different kinds of storage, with one copy somewhere else. It is a simple habit that turns a disaster into an inconvenience.',
    offline: 'Pick one folder you could not bear to lose and plan where its three copies would live.',
    seconds: 30,
  },

  // Science & Technology
  {
    id: 'black-hole',
    topic: 'science',
    intentions: ['discover', 'learn'],
    title: 'What happens inside a black hole?',
    body: 'Past the event horizon, nothing can escape, not even light. Nobody has observed what lies inside. Our best theories predict a point of infinite density at the center, which is also where they stop working.',
    offline: 'Look at the sky tonight. Everything you see is light that managed to escape from somewhere.',
    seconds: 45,
  },
  {
    id: 'dark-night-sky',
    topic: 'science',
    intentions: ['think', 'discover'],
    title: 'Why is the night sky dark?',
    body: 'If the universe were infinite, unchanging and full of stars, every line of sight would end on a star and the sky would glow. It is dark because the universe has a finite age, so only a limited amount of light has reached us.',
    offline: 'Step outside after dark for two minutes and just look up.',
    seconds: 45,
  },
  {
    id: 'gps',
    topic: 'science',
    intentions: ['learn'],
    title: 'How does GPS know where you are?',
    body: 'Satellites broadcast the exact time. Your device compares when signals from at least four satellites arrive and works out its position from the tiny differences. Your phone only listens; it does not tell the satellites anything.',
    offline: 'Find north without your phone: where does the sun set today?',
    seconds: 40,
  },

  // Languages
  {
    id: 'ichigo-ichie',
    topic: 'languages',
    intentions: ['think', 'discover'],
    title: 'A Japanese phrase worth knowing',
    body: '"Ichigo ichie" (一期一会) is often translated as "one time, one meeting". It is a reminder to treat each encounter as unrepeatable, because this exact moment will never happen again.',
    offline: 'Give your full attention to the very next conversation you have.',
    seconds: 30,
  },
  {
    id: 'saudade',
    topic: 'languages',
    intentions: ['discover', 'think'],
    title: 'The word "saudade"',
    body: 'Portuguese has a word for a deep, affectionate longing for something or someone that is absent. It is often described as hard to translate into a single English word.',
    offline: 'Who or what do you miss today? Consider telling them.',
    seconds: 30,
  },
  {
    id: 'thank-you',
    topic: 'languages',
    intentions: ['learn', 'build', 'fun'],
    title: 'Thank you in five languages',
    body: 'Danke (German). Gracias (Spanish). Merci (French). Obrigado or obrigada (Portuguese). Arigatō (Japanese). Learning to say thank you is the cheapest way to start a conversation anywhere.',
    offline: 'Say thank you out loud, in a language that is not yours, to someone today.',
    seconds: 30,
  },

  // Music & Arts
  {
    id: 'first-chord',
    topic: 'music-arts',
    intentions: ['build', 'learn'],
    title: 'Your first guitar chord',
    body: 'E minor is the friendliest first chord. Press the second fret of the A string with your middle finger and the second fret of the D string with your ring finger, then strum all six strings.',
    offline: 'No guitar? Hum a note and hold it until it fades. That is the whole idea of a chord: notes sounding together.',
    seconds: 35,
  },
  {
    id: 'musical-chills',
    topic: 'music-arts',
    intentions: ['discover', 'think'],
    title: 'Why do some songs give you chills?',
    body: 'Music builds expectations and then plays with them. Researchers have linked those moments of anticipation and surprise to the brain\'s reward system, which is why a well-placed key change can feel physical.',
    offline: 'Listen to one song all the way through, with nothing else going on.',
    seconds: 40,
  },
  {
    id: 'twelve-bar-blues',
    topic: 'music-arts',
    intentions: ['learn', 'fun'],
    title: 'The 12-bar blues in one minute',
    body: 'A huge amount of blues and early rock is built on one pattern: twelve bars using just three chords, usually called I, IV and V. Once you hear it, you will notice it everywhere.',
    offline: 'Tap four beats per bar and count to twelve. You are already playing the form.',
    seconds: 40,
  },

  // Personal Growth
  {
    id: 'boredom',
    topic: 'personal-growth',
    intentions: ['think', 'discover'],
    title: 'Why boredom can be useful',
    body: 'When nothing is demanding your attention, your mind starts to wander. Researchers link that wandering to creativity and planning. Constant stimulation leaves little room for it.',
    offline: 'Next time you wait in line, leave your phone in your pocket for two minutes.',
    seconds: 35,
  },
  {
    id: 'slow-exhale',
    topic: 'personal-growth',
    intentions: ['build', 'learn'],
    title: 'The two-minute reset',
    body: 'Breathe in through your nose for four seconds, then out for six. Making the exhale longer than the inhale is a widely used way to help the body settle down.',
    offline: 'Try six slow breaths right now, before you scroll to the next card.',
    seconds: 30,
  },
  {
    id: 'evening-question',
    topic: 'personal-growth',
    intentions: ['think'],
    title: 'One question for tonight',
    body: '"What did I give my attention to today that I would choose again?" It takes ten seconds to ask and it quietly changes what you choose tomorrow.',
    offline: 'Write the answer on paper, not on a screen.',
    seconds: 25,
  },

  // Practical Skills
  {
    id: 'bowline',
    topic: 'practical-skills',
    intentions: ['build', 'learn'],
    title: 'How to tie a bowline',
    body: 'Make a small loop in the rope. The rabbit comes up out of the hole, goes around the tree, and goes back down the hole. Pull tight. It makes a loop that will not slip and is still easy to untie.',
    offline: 'Grab a shoelace and practice until you can do it without thinking.',
    seconds: 40,
  },
  {
    id: 'lateral-reading',
    topic: 'practical-skills',
    intentions: ['build', 'think'],
    title: 'Check a source in 60 seconds',
    body: 'Do not study a suspicious page, leave it. Open a new tab and search for who is behind it and what others say about them. Professional fact-checkers call this lateral reading.',
    offline: 'Pick one claim you read today and trace it back to where it started.',
    seconds: 35,
  },
  {
    id: 'read-label',
    topic: 'practical-skills',
    intentions: ['build', 'learn'],
    title: 'Read an ingredient list',
    body: 'Ingredients are listed from the largest amount to the smallest. If sugar appears near the top, it is a main ingredient, no matter how healthy the front of the packaging looks.',
    offline: 'Check the ingredient list of the next thing you eat.',
    seconds: 30,
  },

  // Culture & Humor
  {
    id: 'pareidolia',
    topic: 'culture-humor',
    intentions: ['fun', 'discover'],
    title: 'Why do you see faces in everything?',
    body: 'Electrical sockets, car fronts, toast: the brain is so keen on spotting faces that it finds them in random patterns. The effect is called pareidolia, and it is a feature, not a bug.',
    offline: 'Find three faces in objects around you right now.',
    seconds: 30,
  },
  {
    id: 'why-laugh',
    topic: 'culture-humor',
    intentions: ['think', 'fun'],
    title: 'Why do we laugh?',
    body: 'Laughter is mostly social. Studies suggest we laugh far more often around other people than alone, and often at things that are not very funny at all. It is a way of saying "we are okay".',
    offline: 'Make someone laugh today. Bonus points if it is in person.',
    seconds: 35,
  },
  {
    id: 'stories',
    topic: 'culture-humor',
    intentions: ['think', 'discover'],
    title: 'Why does every culture tell stories?',
    body: 'Anthropologists find storytelling in every known human society. Stories carry warnings, values and jokes across generations without needing a single written word.',
    offline: 'Tell someone a story from your own life, out loud, without a screen.',
    seconds: 35,
  },
];
