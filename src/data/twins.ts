export interface TraitCard {
  id: string;
  label: string;
  title: string;
  description: string;
  tag: string;
  icon:
    | 'sparkles'
    | 'brain'
    | 'flame'
    | 'compass'
    | 'shield'
    | 'laugh'
    | 'crown'
    | 'mic'
    | 'target'
    | 'heart'
    | 'music'
    | 'award';
}

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  aspect: 'portrait' | 'wide' | 'square';
  objectPosition?: string;
  gridSpan?: 'third' | 'half' | 'two-thirds' | 'full';
}

export interface TwinProfile {
  slug: 'adnan' | 'ayan';
  name: string;
  shortName: string;
  monogram: string;
  subtitle: string;
  tagline: string;
  quote: string;
  theme: {
    primary: string;
    secondary: string;
    glow: string;
    borderHover: string;
    badgeBg: string;
    badgeText: string;
    gradientClass: string;
  };
  heroImage: string;
  heroObjectPosition?: string;
  bannerImage: string;
  bannerCaption: string;
  stats: { label: string; value: string }[];
  introParagraph: string;
  traits: TraitCard[];
  gallery: GalleryPhoto[];
  letterTitle: string;
  letterParagraphs: string[];
  signatureLine: string;
}

export const ADNAN_PROFILE: TwinProfile = {
  slug: 'adnan',
  name: 'Shaik Adnan Hyder',
  shortName: 'Adnan',
  monogram: 'SA',
  subtitle: 'The Mind, The Melody & The Calm in Every Storm',
  tagline: 'Turning 20 · Guitarist · Strategist · Effortlessly Cool',
  quote: '“He knows what to do, when to say it, and somehow still makes the whole room laugh.”',
  theme: {
    primary: '#f59e0b',
    secondary: '#e11d48',
    glow: 'rgba(245, 158, 11, 0.24)',
    borderHover: 'hover:border-amber-400/50',
    badgeBg: 'bg-amber-500/10 border-amber-400/30',
    badgeText: 'text-amber-300',
    gradientClass: 'text-gradient-gold',
  },
  heroImage: '/images/adnan/adnan-suit.jpg',
  heroObjectPosition: 'center 20%',
  bannerImage: '/images/adnan/adnan-guitar-hero.jpg',
  bannerCaption: 'Midnight chords & quiet focus — where Adnan turns pressure into rhythm.',
  stats: [
    { label: 'Turning', value: '20' },
    { label: 'Vibe', value: 'Cool & Sharp' },
    { label: 'Craft', value: 'Acoustic & Vocals' },
    { label: 'Advice Rating', value: '10 / 10' },
  ],
  introParagraph:
    'Adnan is the rare kind of person who makes hard work look calm. Behind that effortless composure is an intellectual mind, razor-sharp judgment, genuine respect for everyone’s boundaries, and a sense of humor that guarantees no conversation is ever boring.',
  traits: [
    {
      id: 'adnan-cool',
      label: '01 · Composure',
      title: 'Manages Everything With Ease',
      description:
        'When things stack up, Adnan stays steady. He balances responsibilities, timing, and priorities with a calm precision that makes everyone around him breathe easier.',
      tag: 'Unbothered Precision',
      icon: 'compass',
    },
    {
      id: 'adnan-mind',
      label: '02 · Intellect',
      title: 'Sharp Mind, Better Decisions',
      description:
        'He thinks two steps ahead before choosing. When you need real advice—not just what you want to hear, but what actually helps—Adnan delivers every single time.',
      tag: 'Wise Counsel',
      icon: 'brain',
    },
    {
      id: 'adnan-funny',
      label: '03 · Energy',
      title: 'Zero Boring Conversations',
      description:
        'Deep talks one minute, uncontrollable laughter the next. His timing and wit turn ordinary hangouts into memories you replay long after the day ends.',
      tag: 'Effortlessly Funny',
      icon: 'laugh',
    },
    {
      id: 'adnan-hustle',
      label: '04 · Work Ethic',
      title: 'Hardworking & Dedicated',
      description:
        'Nothing is left to luck. Adnan shows up, puts in the real hours, and stays locked in on what matters—knowing exactly what to do at what time.',
      tag: 'Relentless Focus',
      icon: 'flame',
    },
    {
      id: 'adnan-respect',
      label: '05 · Character',
      title: 'Respects Every Boundary',
      description:
        'Real maturity is rare at 20. Adnan treats everyone with genuine dignity and knows how to honor boundaries without losing warmth or closeness.',
      tag: 'Quiet Class',
      icon: 'shield',
    },
    {
      id: 'adnan-music',
      label: '06 · Artistry',
      title: 'Guitar & Soulful Vocals',
      description:
        'Strings, melodies, and raw emotion. When Adnan picks up the guitar, the room slows down and listens—pure passion flowing out effortlessly.',
      tag: 'Acoustic Soul',
      icon: 'music',
    },
  ],
  gallery: [
    {
      id: 'adnan-g1',
      src: '/images/adnan/adnan-suit.jpg',
      caption: 'Sharp suit, calm stare — main character energy from day one.',
      aspect: 'portrait',
      objectPosition: 'center 18%',
      gridSpan: 'third',
    },
    {
      id: 'adnan-g3',
      src: '/images/adnan/adnan-pillars.jpg',
      caption: 'Under the golden pillars — timeless poise and style.',
      aspect: 'portrait',
      objectPosition: 'center 22%',
      gridSpan: 'third',
    },
    {
      id: 'adnan-g4',
      src: '/images/adnan/adnan-nehru-mirror.jpg',
      caption: 'Festive elegance, effortless confidence.',
      aspect: 'portrait',
      objectPosition: 'center 20%',
      gridSpan: 'third',
    },
    {
      id: 'adnan-g2',
      src: '/images/adnan/adnan-guitar-hero.jpg',
      caption: 'Late-night chords in the dark — pure acoustic atmosphere.',
      aspect: 'wide',
      objectPosition: 'center center',
      gridSpan: 'full',
    },
    {
      id: 'adnan-g5',
      src: '/images/adnan/adnan-guitar-kurta.jpg',
      caption: 'Tradition meets guitar strings — classic Adnan.',
      aspect: 'portrait',
      objectPosition: 'center 30%',
      gridSpan: 'half',
    },
    {
      id: 'adnan-g6',
      src: '/images/adnan/adnan-white-shirt.jpg',
      caption: 'Crisp, clean, and unmistakably composed.',
      aspect: 'portrait',
      objectPosition: 'center 20%',
      gridSpan: 'half',
    },
  ],
  letterTitle: 'To Adnan — on turning 20',
  letterParagraphs: [
    'We’ve come a long way since our school days, brother. Looking back, I’m genuinely grateful to have watched you grow into the man you are today—someone who blends discipline, intelligence, humor, and respect like it’s second nature.',
    'Thank you for every honest piece of advice, every laugh that turned a heavy day lighter, and for always knowing how to handle things with grace. I also owe you a real apology from the heart: whatever mistakes happened along the way were strictly from my end—never yours. I’m genuinely sorry for them, and truly grateful for your patience while I’ve tried to rectify things and keep our bond strong.',
    'Here’s to your twenties, Adnan: louder guitar riffs, bigger milestones, fearless decisions, and every success your hard work has been earning for years.',
  ],
  signatureLine: 'Always cheering for you — Happy 20th Birthday, brother.',
};

export const AYAN_PROFILE: TwinProfile = {
  slug: 'ayan',
  name: 'Shaik Ayan Hyder',
  shortName: 'Ayan',
  monogram: 'SY',
  subtitle: 'The Presence, The Leader & The Voice That Commands Respect',
  tagline: 'Turning 20 · Natural Leader · Orator · Unstoppable Drive',
  quote: '“Leadership isn’t loud for Ayan—it’s how he carries himself, listens, and inspires every room he enters.”',
  theme: {
    primary: '#38bdf8',
    secondary: '#818cf8',
    glow: 'rgba(56, 189, 248, 0.24)',
    borderHover: 'hover:border-sky-400/50',
    badgeBg: 'bg-sky-500/10 border-sky-400/30',
    badgeText: 'text-sky-300',
    gradientClass: 'text-gradient-cyan',
  },
  heroImage: '/images/ayan/ayan-suit-portrait.jpg',
  heroObjectPosition: 'center 22%',
  bannerImage: '/images/ayan/ayan-shades-wide.jpg',
  bannerCaption: 'Built for big stages and taller horizons — presence you feel before he even speaks.',
  stats: [
    { label: 'Turning', value: '20' },
    { label: 'Strength', value: 'Leadership' },
    { label: 'Craft', value: 'Guitar & Presence' },
    { label: 'Respect Factor', value: 'Unmatched' },
  ],
  introParagraph:
    'Ayan is leadership personified. Wherever he walks, he knows how to read the room, present his best self, and speak with real intellectual clarity. Dedicated to everything he touches, he still makes sure every voice and opinion around him feels genuinely heard and respected.',
  traits: [
    {
      id: 'ayan-leader',
      label: '01 · Leadership',
      title: 'Crazy Good Leadership Instincts',
      description:
        'People naturally look to Ayan when direction matters. He steps up without hesitation, sets the standard through action, and elevates everyone working alongside him.',
      tag: 'Born Captain',
      icon: 'crown',
    },
    {
      id: 'ayan-dedication',
      label: '02 · Drive',
      title: 'All-In Dedication',
      description:
        'Whatever Ayan commits to gets his full focus. No half measures—just relentless energy, consistency, and pride in doing things properly.',
      tag: 'Zero Shortcuts',
      icon: 'target',
    },
    {
      id: 'ayan-presence',
      label: '03 · Poise',
      title: 'Commands Any Room',
      description:
        'He knows how to act in any setting and how to showcase his personality authentically. Confidence without arrogance—sharp, composed, and unforgettable.',
      tag: 'Magnetic Presence',
      icon: 'sparkles',
    },
    {
      id: 'ayan-speech',
      label: '04 · Eloquence',
      title: 'Intellectual Way of Speaking',
      description:
        'Ayan chooses words with substance. Every conversation carries thought, clarity, and perspective that makes people genuinely listen and reflect.',
      tag: 'Sharp Articulation',
      icon: 'mic',
    },
    {
      id: 'ayan-respect',
      label: '05 · Empathy',
      title: 'Respects Every Opinion',
      description:
        'Strong leaders listen first. Ayan values every person’s viewpoint and treats others with deep, consistent respect no matter the disagreement.',
      tag: 'Grounded Leader',
      icon: 'heart',
    },
    {
      id: 'ayan-music',
      label: '06 · Rhythm',
      title: 'Melody & Brotherhood',
      description:
        'From guitar sessions to unforgettable singing moments, Ayan brings soul, passion, and heart—reminding everyone that strength and artistry belong together.',
      tag: 'Voice & Strings',
      icon: 'award',
    },
  ],
  gallery: [
    {
      id: 'ayan-g1',
      src: '/images/ayan/ayan-suit-portrait.jpg',
      caption: 'All black, calm focus — pure executive confidence.',
      aspect: 'square',
      objectPosition: 'center 22%',
      gridSpan: 'third',
    },
    {
      id: 'ayan-g3',
      src: '/images/ayan/ayan-suit-side.jpg',
      caption: 'Focused on the next move before anyone else sees it.',
      aspect: 'square',
      objectPosition: 'center 18%',
      gridSpan: 'third',
    },
    {
      id: 'ayan-g6',
      src: '/images/ayan/ayan-nehru-closeup.jpg',
      caption: 'Classic elegance — calm, thoughtful, and sharp.',
      aspect: 'square',
      objectPosition: 'center 22%',
      gridSpan: 'third',
    },
    {
      id: 'ayan-g4',
      src: '/images/ayan/ayan-shades-2.jpg',
      caption: 'Sharp shades, unmistakable leader stance.',
      aspect: 'wide',
      objectPosition: 'center 22%',
      gridSpan: 'half',
    },
    {
      id: 'ayan-g5',
      src: '/images/ayan/ayan-shades-1.jpg',
      caption: 'Unfazed presence under bright lights.',
      aspect: 'wide',
      objectPosition: 'center 20%',
      gridSpan: 'half',
    },
    {
      id: 'ayan-g2',
      src: '/images/ayan/ayan-shades-wide.jpg',
      caption: 'Skyline frame — aiming higher with every single step.',
      aspect: 'wide',
      objectPosition: 'center 24%',
      gridSpan: 'two-thirds',
    },
    {
      id: 'ayan-g7',
      src: '/images/ayan/ayan-guitar-strap.jpg',
      caption: 'Always carrying the rhythm along for the ride.',
      aspect: 'portrait',
      objectPosition: 'center 28%',
      gridSpan: 'third',
    },
  ],
  letterTitle: 'To Ayan — on turning 20',
  letterParagraphs: [
    'Knowing you since school has been one of the realest chapters of my life. Watching you develop that fearless leadership, sharp intellect, and unwavering respect for people has been genuinely inspiring.',
    'You carry yourself like someone destined to build big things—yet you never lose sight of the people around you. I also want to say sorry genuinely: every mistake along the way came strictly from my end, never yours. Thank you for your patience and grace while I’ve tried to rectify them, because brothers like you and Adnan mean the world to me.',
    'May your twenties open every door you deserve, Ayan—bigger stages, bolder visions, unforgettable melodies, and a life that reflects every ounce of heart you put into it.',
  ],
  signatureLine: 'Proud to call you my friend — Happy 20th Birthday, brother.',
};

export const STORY_MILESTONES = [
  {
    era: 'Chapter 01 · School Days',
    title: 'Where It All Started',
    description:
      'Long before suits, guitars, and turning 20—it began in school corridors, shared jokes, classroom chaos, and discovering two twin brothers who had each other’s backs like nobody else.',
    accent: 'amber' as const,
  },
  {
    era: 'Chapter 02 · Growing Up',
    title: 'My Mistakes, Real Apologies & Making It Right',
    description:
      'Real honesty matters more than ego. The mistakes along the way were strictly from my end—never theirs. I’m genuinely sorry for the times I fell short, and truly grateful to both of them for letting me learn, rectify my mistakes, and keep this bond alive.',
    accent: 'rose' as const,
  },
  {
    era: 'Chapter 03 · Finding Their Sound',
    title: 'Strings, Vocals & Shared Nights',
    description:
      'Guitar chords echoing through quiet evenings, soulful voices turning songs into memories, and proving that hard work and art belong together in the same heart.',
    accent: 'sky' as const,
  },
  {
    era: 'Chapter 04 · January 1, 2027',
    title: 'Welcome to Your Twenties',
    description:
      'Two brothers. Twenty years. One unforgettable bond. Cool, caring, hardworking, supportive, and endlessly inspiring—the best decade of your lives starts right now.',
    accent: 'violet' as const,
  },
];

export const DEFAULT_PLAYLIST = [
  {
    id: 'track-1',
    title: 'Twins Feature Session',
    artist: 'Adnan & Ayan Hyder · Enhanced Audio',
    src: '/audio/track-1.m4a',
    durationLabel: '2:44',
  },
  {
    id: 'track-2',
    title: 'Acoustic Moment II',
    artist: 'Adnan & Ayan Hyder · Enhanced Audio',
    src: '/audio/track-2.m4a',
    durationLabel: '0:33',
  },
  {
    id: 'track-3',
    title: 'Acoustic Moment III',
    artist: 'Adnan & Ayan Hyder · Enhanced Audio',
    src: '/audio/track-3.m4a',
    durationLabel: '0:38',
  },
];
