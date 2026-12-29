import { useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowDown,
  ArrowRight,
  Guitar,
  Heart,
  PartyPopper,
  Sparkles,
} from 'lucide-react';
import { ADNAN_PROFILE, AYAN_PROFILE, STORY_MILESTONES } from '../data/twins';
import { CountdownClock } from '../components/CountdownClock';
import { PerspectiveTiltCard } from '../components/PerspectiveTiltCard';
import { TwinParticleHero } from '../components/TwinParticleHero';
import { BirthdayWishSection } from '../components/BirthdayWishSection';
import { GuitarStringsSection } from '../components/GuitarStringsSection';
import { BrotherhoodMarquee } from '../components/BrotherhoodMarquee';
import type { RouteView } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (view: RouteView) => void;
  motionPaused: boolean;
}

function fireCelebration() {
  const colors = ['#f59e0b', '#fde68a', '#fb7185', '#f43f5e', '#38bdf8', '#818cf8', '#c084fc', '#ffffff'];
  confetti({
    particleCount: 140,
    spread: 100,
    startVelocity: 52,
    scalar: 1.12,
    origin: { x: 0.18, y: 0.65 },
    colors,
  });
  confetti({
    particleCount: 140,
    spread: 100,
    startVelocity: 52,
    scalar: 1.12,
    origin: { x: 0.82, y: 0.65 },
    colors,
  });
  confetti({
    particleCount: 120,
    spread: 130,
    startVelocity: 40,
    scalar: 1.05,
    origin: { x: 0.5, y: 0.35 },
    colors,
  });
}

export function HomePage({ onNavigate, motionPaused }: HomePageProps) {
  const introRef = useRef<HTMLElement>(null);
  const revealRef = useRef<HTMLElement>(null);
  const hasCelebratedRef = useRef(false);

  const revealInView = useInView(revealRef, { once: true, amount: 0.35 });

  const { scrollYProgress: introScroll } = useScroll({
    target: introRef,
    offset: ['start start', 'end start'],
  });
  const introScale = useTransform(introScroll, [0, 1], [1, 0.9]);
  const introOpacity = useTransform(introScroll, [0, 0.78], [1, 0]);
  const introY = useTransform(introScroll, [0, 1], [0, -70]);

  useEffect(() => {
    if (revealInView && !hasCelebratedRef.current && !motionPaused) {
      hasCelebratedRef.current = true;
      const timer = window.setTimeout(fireCelebration, 250);
      return () => window.clearTimeout(timer);
    }
  }, [revealInView, motionPaused]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative pb-36">
      {/* ACT 0: VIRAL INTERACTIVE PARTICLE PORTRAIT HERO (BOTH TWINS TOGETHER) */}
      <TwinParticleHero
        motionPaused={motionPaused}
        onScrollNext={() => scrollToSection('emotional-intro')}
      />

      {/* Sleek editorial scrolling marquee */}
      <BrotherhoodMarquee motionPaused={motionPaused} />

      {/* ACT 1: EMOTIONAL OPENING TEASER */}
      <section
        id="emotional-intro"
        ref={introRef}
        className="relative min-h-[92svh] flex flex-col items-center justify-center px-4 sm:px-6 pt-24 pb-20 text-center overflow-hidden"
      >
        {/* Subtle dual-hue emotional halo behind the headline */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-[110px]"
          style={{
            background:
              'radial-gradient(circle at 35% 45%, rgba(245,158,11,0.38) 0%, rgba(225,29,72,0.18) 40%, rgba(56,189,248,0.28) 78%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <motion.div
          style={
            motionPaused
              ? undefined
              : { scale: introScale, opacity: introOpacity, y: introY }
          }
          className="relative z-10 max-w-4xl mx-auto space-y-7 sm:space-y-8"
        >
          <motion.div
            initial={motionPaused ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-amber-300/20 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md"
          >
            <Heart className="h-3 w-3 text-rose-300 fill-rose-300/60" />
            <span className="font-mono-code text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-zinc-200/95">
              From School Days to Twenty · 01 · 01 · 2027
            </span>
          </motion.div>

          <motion.div
            initial={motionPaused ? false : { opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3"
          >
            <p className="font-serif-accent italic text-lg sm:text-2xl md:text-3xl text-zinc-300/95 tracking-normal">
              Some people pass through your life. You two became home in the story.
            </p>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-extrabold tracking-tight leading-[0.98]">
              <span className="text-white block">Guess what’s coming?</span>
              <span className="block text-gradient-celebration mt-1.5">
                Twenty years of light.
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={motionPaused ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.32 }}
            className="mx-auto max-w-2xl space-y-4"
          >
            <p className="text-sm sm:text-base md:text-[1.08rem] text-zinc-200/90 leading-relaxed">
              We’ve laughed in the same classrooms since school and grown up side by side. Through every late-night guitar note, every piece of honest advice, every unforgettable laugh, and the respect you’ve always shown—you’ve both made the journey something truly worth celebrating.
            </p>
            <p className="font-serif-accent italic text-sm sm:text-base text-amber-200/85">
              This midnight, <span className="text-white not-italic font-medium">January 1st, 2027</span>, is for the two brothers who stayed real through it all.
            </p>
          </motion.div>

          {/* Emotional chapter preview pills */}
          <motion.div
            initial={motionPaused ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.44 }}
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1"
          >
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.18em] text-zinc-300">
              Adnan · Mind &amp; Melody
            </span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.18em] text-zinc-300">
              Ayan · Leader &amp; Voice
            </span>
            <span className="text-zinc-600 hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline-block rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.18em] text-rose-200/90">
              One Unbreakable Bond
            </span>
          </motion.div>

          <motion.div
            initial={motionPaused ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.56 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2"
          >
            <button
              type="button"
              onClick={() => scrollToSection('birthday-reveal')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors shadow-xl shadow-amber-500/15"
            >
              Open the Surprise
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('twin-portals')}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-zinc-200 hover:border-white/35 hover:bg-white/[0.08] transition-colors"
            >
              Meet Adnan &amp; Ayan
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        </motion.div>

        {/* Bottom scroll cue */}
        <motion.div
          animate={motionPaused ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-500"
          aria-hidden="true"
        >
          <span className="font-mono-code text-[9px] uppercase tracking-[0.3em]">
            Scroll slowly
          </span>
          <div className="h-8 w-[1px] bg-gradient-to-b from-amber-400/70 to-transparent" />
        </motion.div>
      </section>

      {/* ACT 2: THE MASSIVE BIRTHDAY REVEAL */}
      <section
        id="birthday-reveal"
        ref={revealRef}
        className="relative py-24 sm:py-36 px-4 sm:px-6 text-center"
      >
        <motion.div
          initial={motionPaused ? false : { opacity: 0, scale: 0.9, y: 48 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-5xl mx-auto space-y-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-4 py-1.5 font-mono-code text-[11px] uppercase tracking-[0.26em] text-amber-200">
            <Sparkles className="h-3.5 w-3.5" />
            01 · 01 · 2027 — Chapter Twenty
          </div>

          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[6.8rem] font-extrabold tracking-tight leading-[0.94]">
            <span className="block text-white">HAPPY</span>
            <span className="block text-gradient-celebration my-1">
              20TH BIRTHDAY
            </span>
          </h2>

          <p className="font-serif-accent italic text-2xl sm:text-4xl text-zinc-100/95">
            Shaik <span className="text-amber-300">Adnan</span> Hyder &amp; Shaik{' '}
            <span className="text-sky-300">Ayan</span> Hyder
          </p>

          <p className="mx-auto max-w-2xl text-sm sm:text-base text-zinc-400 leading-relaxed">
            Caring, cool, hardworking, supportive, and deeply genuine — here’s to twenty unforgettable years of the Hyder twins and the music, laughter, and wisdom they bring everywhere they go.
          </p>

          <div className="flex flex-col items-center gap-6 pt-4">
            <CountdownClock />

            <button
              type="button"
              onClick={fireCelebration}
              className="inline-flex items-center gap-2.5 rounded-full border border-amber-400/40 bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-sky-500/20 px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:border-amber-300/70 hover:scale-105 transition-all"
            >
              <PartyPopper className="h-4 w-4 text-amber-300" />
              Pop Birthday Confetti
            </button>
          </div>
        </motion.div>
      </section>

      {/* ACT 2B: INTERACTIVE 20-CANDLE BIRTHDAY WISH CAKE */}
      <BirthdayWishSection motionPaused={motionPaused} />

      {/* ACT 3: SPLIT TWIN PORTALS (Adnan vs Ayan — Zero Mix-Up!) */}
      <section
        id="twin-portals"
        className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-6xl mx-auto space-y-12"
      >
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-zinc-400">
            Two Distinct Souls · One Unbreakable Bond
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Choose a Chapter to Explore
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            Each brother gets his own dedicated page, curated photos, personality breakdown, and personal birthday note.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-8">
          {/* ADNAN CARD */}
          <motion.div
            initial={motionPaused ? false : { opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="css-scroll-rise"
          >
            <PerspectiveTiltCard
              glowColor={ADNAN_PROFILE.theme.glow}
              className="h-full rounded-[2rem] glass-panel p-3 border border-amber-400/20 hover:border-amber-400/55 transition-colors shadow-2xl shadow-black/60"
            >
              <div className="flex flex-col h-full">
                <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/5]">
                  <img
                    src={ADNAN_PROFILE.heroImage}
                    alt="Shaik Adnan Hyder in maroon suit"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-black/25 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-amber-400/40 bg-black/65 backdrop-blur-md px-3.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.22em] text-amber-200">
                    Twin 01 · The Mind &amp; Melody
                  </span>
                  <div className="absolute bottom-5 left-5 right-5">
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                      Shaik Adnan Hyder
                    </h3>
                    <p className="mt-1 font-serif-accent italic text-base text-amber-200/95">
                      Cool · Intellectual · Funny · Respectful
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-6">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Works relentlessly yet makes everything look effortless. Gives the sharpest advice, makes smart decisions, knows boundaries, and guarantees every conversation is unforgettable.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {['Smart Decisions', 'Hardworking', 'Zero Boredom', 'Guitarist'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-amber-400/25 bg-amber-500/10 px-3 py-1 font-mono-code text-[10px] text-amber-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('adnan')}
                    className="group w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-500 px-6 py-3.5 text-sm font-bold text-zinc-950 hover:brightness-110 transition-all shadow-lg shadow-amber-500/20"
                  >
                    Enter Adnan’s Chapter
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </PerspectiveTiltCard>
          </motion.div>

          {/* AYAN CARD */}
          <motion.div
            initial={motionPaused ? false : { opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="css-scroll-rise"
          >
            <PerspectiveTiltCard
              glowColor={AYAN_PROFILE.theme.glow}
              className="h-full rounded-[2rem] glass-panel p-3 border border-sky-400/20 hover:border-sky-400/55 transition-colors shadow-2xl shadow-black/60"
            >
              <div className="flex flex-col h-full">
                <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/5]">
                  <img
                    src={AYAN_PROFILE.heroImage}
                    alt="Shaik Ayan Hyder in black suit"
                    className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-black/25 to-transparent" />
                  <span className="absolute top-4 left-4 rounded-full border border-sky-400/40 bg-black/65 backdrop-blur-md px-3.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.22em] text-sky-200">
                    Twin 02 · The Leader &amp; Voice
                  </span>
                  <div className="absolute bottom-5 left-5 right-5">
                    <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-white">
                      Shaik Ayan Hyder
                    </h3>
                    <p className="mt-1 font-serif-accent italic text-base text-sky-200/95">
                      Leader · Dedicated · Eloquent · Grounded
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-6">
                  <p className="text-sm leading-relaxed text-zinc-300">
                    Natural leadership woven into everything he does. Knows how to command any room, speaks with intellectual clarity, and respects every single person and opinion.
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {['Born Leader', 'Dedicated', 'Eloquent', 'Respectful'].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono-code text-[10px] text-sky-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('ayan')}
                    className="group w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-sky-400 to-indigo-500 px-6 py-3.5 text-sm font-bold text-zinc-950 hover:brightness-110 transition-all shadow-lg shadow-sky-500/20"
                  >
                    Enter Ayan’s Chapter
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </PerspectiveTiltCard>
          </motion.div>
        </div>
      </section>

      {/* PLAYABLE 6-STRING ACOUSTIC GUITAR TRIBUTE */}
      <GuitarStringsSection motionPaused={motionPaused} />

      {/* SHARED ACOUSTIC / MUSIC INTERLUDE */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 max-w-6xl mx-auto">
        <motion.div
          initial={motionPaused ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] glass-panel p-2.5 border border-white/12 shadow-2xl shadow-black/70"
        >
          <div className="relative overflow-hidden rounded-[1.5rem] aspect-[16/9] sm:aspect-[21/9]">
            <img
              src="/images/adnan/adnan-guitar-hero.jpg"
              alt="Acoustic guitar session"
              className="h-full w-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/30" />
            <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-12 max-w-2xl space-y-4">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-400/35 bg-black/50 px-3.5 py-1 font-mono-code text-[10px] uppercase tracking-[0.22em] text-amber-200">
                <Guitar className="h-3.5 w-3.5" />
                Soundtrack Ready
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                Real Sessions, Enhanced &amp; Playing Live
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-lg">
                Your three audio recordings are mastered and looping seamlessly across every page — starting with the featured 2:47 session, followed by both acoustic moments, then cycling right back automatically.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ACT 4: OUR STORY TIMELINE (School → 20) */}
      <section
        id="our-story"
        className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-5xl mx-auto space-y-14"
      >
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <p className="font-mono-code text-xs uppercase tracking-[0.26em] text-rose-300">
            School Days → Twenty
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            The Story We Share
          </h2>
          <p className="text-sm sm:text-base text-zinc-400">
            From school corridors to twenty years strong—a celebration of loyalty, laughter, music, and two brothers who always stand tall.
          </p>
        </div>

        <div className="relative space-y-6 sm:space-y-8">
          {/* Center vertical guide line */}
          <div
            className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1px] -translate-x-1/2 bg-gradient-to-b from-amber-400/50 via-rose-400/40 to-sky-400/50"
            aria-hidden="true"
          />

          {STORY_MILESTONES.map((step, idx) => {
            const isLeft = idx % 2 === 0;
            const accentClass =
              step.accent === 'amber'
                ? 'border-amber-400/35 text-amber-300'
                : step.accent === 'rose'
                  ? 'border-rose-400/35 text-rose-300'
                  : step.accent === 'sky'
                    ? 'border-sky-400/35 text-sky-300'
                    : 'border-indigo-400/35 text-indigo-300';

            return (
              <motion.div
                key={step.era}
                initial={motionPaused ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className={`relative grid grid-cols-1 md:grid-cols-2 gap-6 items-center ${
                  isLeft ? '' : 'md:text-left'
                }`}
              >
                <div className={isLeft ? 'md:pr-10' : 'md:col-start-2 md:pl-10'}>
                  <div className="rounded-3xl glass-panel p-6 sm:p-7 border border-white/10 hover:border-white/25 transition-colors space-y-3">
                    <span
                      className={`inline-block rounded-full border px-3 py-1 font-mono-code text-[10px] uppercase tracking-[0.2em] ${accentClass}`}
                    >
                      {step.era}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-zinc-300">
                      {step.description}
                    </p>
                  </div>
                </div>
                {/* Center dot */}
                <span
                  className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-3.5 w-3.5 rounded-full bg-zinc-950 border-2 border-amber-300 shadow-[0_0_16px_rgba(245,158,11,0.7)]"
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ACT 5: CLOSING TOAST */}
      <section className="px-4 sm:px-6 max-w-5xl mx-auto pt-8">
        <motion.div
          initial={motionPaused ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="relative overflow-hidden rounded-[2rem] glass-panel p-8 sm:p-14 text-center border border-white/12 space-y-6"
        >
          <div
            className="pointer-events-none absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-500/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 space-y-5">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500/20 to-sky-500/20 border border-white/15">
              <Heart className="h-5 w-5 text-rose-300" />
            </div>

            <h2 className="font-serif-accent italic text-3xl sm:text-5xl text-white">
              Here’s to 20, Adnan &amp; Ayan.
            </h2>

            <p className="mx-auto max-w-xl text-sm sm:text-base text-zinc-300 leading-relaxed">
              May your twenties be louder, brighter, wiser, and fuller than anything you’ve dreamed yet. Keep leading, keep creating, keep playing those guitars — you’ve got a friend cheering for both of you always.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={fireCelebration}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 hover:bg-amber-300 transition-colors"
              >
                <PartyPopper className="h-4 w-4" />
                Celebrate Again
              </button>
              <button
                type="button"
                onClick={() => onNavigate('adnan')}
                className="rounded-full border border-amber-400/35 bg-amber-500/10 px-5 py-3 text-xs sm:text-sm font-medium text-amber-200 hover:bg-amber-500/20 transition-colors"
              >
                Adnan’s Page
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ayan')}
                className="rounded-full border border-sky-400/35 bg-sky-500/10 px-5 py-3 text-xs sm:text-sm font-medium text-sky-200 hover:bg-sky-500/20 transition-colors"
              >
                Ayan’s Page
              </button>
            </div>

            <p className="pt-6 font-mono-code text-[10px] uppercase tracking-[0.26em] text-zinc-500">
              Made with brotherhood for January 1, 2027 · Shaik Adnan &amp; Shaik Ayan Hyder
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
