import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Brain,
  ChevronLeft,
  ChevronRight,
  Compass,
  Crown,
  Flame,
  Heart,
  Laugh,
  Mic,
  Music,
  Shield,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { type GalleryPhoto, type TraitCard, type TwinProfile } from '../data/twins';
import { PerspectiveTiltCard } from '../components/PerspectiveTiltCard';
import type { RouteView } from '../components/Navbar';

interface TwinDetailPageProps {
  profile: TwinProfile;
  otherProfile: TwinProfile;
  onNavigate: (view: RouteView) => void;
  motionPaused: boolean;
}

function TraitIcon({ icon, className }: { icon: TraitCard['icon']; className?: string }) {
  const props = { className: className ?? 'h-5 w-5' };
  switch (icon) {
    case 'brain':
      return <Brain {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'compass':
      return <Compass {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'laugh':
      return <Laugh {...props} />;
    case 'crown':
      return <Crown {...props} />;
    case 'mic':
      return <Mic {...props} />;
    case 'target':
      return <Target {...props} />;
    case 'heart':
      return <Heart {...props} />;
    case 'music':
      return <Music {...props} />;
    case 'award':
      return <Award {...props} />;
    default:
      return <Sparkles {...props} />;
  }
}

export function TwinDetailPage({
  profile,
  otherProfile,
  onNavigate,
  motionPaused,
}: TwinDetailPageProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? profile.gallery[selectedIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [profile.slug]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((i) => (i === null ? 0 : (i + 1) % profile.gallery.length));
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((i) =>
          i === null ? 0 : (i - 1 + profile.gallery.length) % profile.gallery.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, profile.gallery.length]);

  const isAdnan = profile.slug === 'adnan';

  return (
    <div className="relative pt-24 pb-36 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-20 sm:space-y-28">
      {/* Top breadcrumb & switch bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 hover:border-white/30 hover:bg-white/[0.08] transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Birthday Intro
        </button>

        <button
          type="button"
          onClick={() => onNavigate(otherProfile.slug)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
            isAdnan
              ? 'border-sky-400/35 bg-sky-500/10 text-sky-200 hover:bg-sky-500/20'
              : 'border-amber-400/35 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20'
          }`}
        >
          Switch to {otherProfile.shortName}’s Chapter
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Hero split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={motionPaused ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7 space-y-6"
        >
          <div
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono-code text-[11px] uppercase tracking-[0.22em] ${profile.theme.badgeBg} ${profile.theme.badgeText}`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: profile.theme.primary }}
            />
            Chapter {isAdnan ? '01' : '02'} · Turning 20
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[0.98]">
            <span className="text-white block">
              {profile.name.split(' ').slice(0, 2).join(' ')}
            </span>
            <span className={profile.theme.gradientClass}>
              {profile.name.split(' ').slice(2).join(' ')}
            </span>
          </h1>

          <p className="font-serif-accent italic text-xl sm:text-2xl text-zinc-200/95 leading-snug max-w-xl">
            {profile.quote}
          </p>

          <p className="text-sm sm:text-base leading-relaxed text-zinc-300/90 max-w-xl">
            {profile.introParagraph}
          </p>

          {/* Mini stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl glass-panel px-4 py-3 border border-white/10"
              >
                <p className="font-mono-code text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                  {stat.label}
                </p>
                <p
                  className={`mt-1 font-display text-base sm:text-lg font-bold ${profile.theme.gradientClass}`}
                >
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hero portrait with 3D tilt */}
        <motion.div
          initial={motionPaused ? false : { opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <PerspectiveTiltCard
            glowColor={profile.theme.glow}
            className={`rounded-3xl glass-panel p-2.5 border border-white/15 ${profile.theme.borderHover} shadow-2xl shadow-black/70`}
          >
            <div className="relative overflow-hidden rounded-[1.25rem] aspect-[3/4]">
              <img
                src={profile.heroImage}
                alt={profile.name}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                style={{ objectPosition: profile.heroObjectPosition ?? 'center top' }}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent p-5">
                <p className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-zinc-300">
                  {profile.tagline}
                </p>
              </div>
            </div>
          </PerspectiveTiltCard>
        </motion.div>
      </section>

      {/* Cinematic wide banner */}
      <motion.section
        initial={motionPaused ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="css-scroll-rise"
      >
        <div className="relative overflow-hidden rounded-3xl glass-panel p-2 border border-white/12 shadow-2xl shadow-black/60">
          <div className="relative overflow-hidden rounded-[1.2rem] aspect-[16/9] sm:aspect-[21/9]">
            <img
              src={profile.bannerImage}
              alt={`${profile.shortName} signature moment`}
              className="h-full w-full object-cover"
              style={{ objectPosition: isAdnan ? 'center center' : 'center 25%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className={`font-mono-code text-[10px] uppercase tracking-[0.25em] ${profile.theme.badgeText}`}>
                  Signature Frame
                </p>
                <p className="mt-1 font-serif-accent italic text-lg sm:text-2xl text-white max-w-2xl">
                  {profile.bannerCaption}
                </p>
              </div>
              <span className="font-display text-3xl sm:text-5xl font-extrabold text-white/25 tracking-tighter select-none">
                {profile.monogram}·20
              </span>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Personality trait cards */}
      <section className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className={`font-mono-code text-xs uppercase tracking-[0.24em] ${profile.theme.badgeText}`}>
              What Makes Him Unforgettable
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Inside {profile.shortName}’s World
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-xs">
            Hover or tilt each card to catch the spotlight — built for the way he shows up every day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {profile.traits.map((trait, idx) => (
            <motion.div
              key={trait.id}
              initial={motionPaused ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="h-full"
            >
              <PerspectiveTiltCard
                glowColor={profile.theme.glow}
                maxTilt={7}
                className={`h-full rounded-3xl glass-panel p-6 border border-white/10 ${profile.theme.borderHover} transition-colors flex flex-col justify-between`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                      {trait.label}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-2xl border ${profile.theme.badgeBg} ${profile.theme.badgeText}`}
                    >
                      <TraitIcon icon={trait.icon} className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white leading-snug">
                    {trait.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-300/90">
                    {trait.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/8">
                  <span className={`font-mono-code text-[10px] uppercase tracking-[0.2em] ${profile.theme.badgeText}`}>
                    {trait.tag}
                  </span>
                </div>
              </PerspectiveTiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className={`font-mono-code text-xs uppercase tracking-[0.24em] ${profile.theme.badgeText}`}>
              Curated Frames · Verified {profile.shortName}
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Photo Vault
            </h2>
          </div>
          <p className="text-xs font-mono-code text-zinc-400">
            Click any portrait to expand full-screen
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 items-stretch">
          {profile.gallery.map((photo, idx) => {
            const spanClass =
              photo.gridSpan === 'full'
                ? 'sm:col-span-2 lg:col-span-6'
                : photo.gridSpan === 'two-thirds'
                  ? 'sm:col-span-2 lg:col-span-4'
                  : photo.gridSpan === 'half'
                    ? 'sm:col-span-1 lg:col-span-3'
                    : 'sm:col-span-1 lg:col-span-2';

            const heightClass =
              photo.gridSpan === 'full'
                ? 'aspect-[16/9] lg:aspect-[21/9]'
                : photo.gridSpan === 'two-thirds'
                  ? 'aspect-[16/10] lg:h-[340px] lg:aspect-auto'
                  : photo.gridSpan === 'half'
                    ? 'aspect-[4/3] lg:h-[320px] lg:aspect-auto'
                    : 'aspect-[4/4] sm:aspect-[4/3] lg:h-[340px] lg:aspect-auto';

            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={motionPaused ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                onClick={() => setSelectedIndex(idx)}
                className={`group relative overflow-hidden rounded-3xl glass-panel p-2 border border-white/10 ${profile.theme.borderHover} text-left transition-all flex flex-col ${spanClass}`}
              >
                <div className={`relative w-full overflow-hidden rounded-[1.15rem] flex-1 ${heightClass}`}>
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: photo.objectPosition ?? 'center 20%' }}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-4">
                    <p className="text-xs sm:text-sm text-zinc-100 leading-snug">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Personal Letter */}
      <motion.section
        initial={motionPaused ? false : { opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-3xl glass-panel p-7 sm:p-12 border border-white/12"
      >
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl opacity-40"
          style={{ backgroundColor: profile.theme.primary }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-3xl space-y-5">
          <p className={`font-mono-code text-xs uppercase tracking-[0.24em] ${profile.theme.badgeText}`}>
            Personal Note
          </p>
          <h2 className="font-serif-accent italic text-3xl sm:text-4xl text-white">
            {profile.letterTitle}
          </h2>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-zinc-300">
            {profile.letterParagraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
          <p className={`pt-3 font-serif-accent italic text-lg sm:text-xl ${profile.theme.gradientClass}`}>
            {profile.signatureLine}
          </p>
        </div>
      </motion.section>

      {/* Bottom CTA to switch brother or go home */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Return to Twin Showcase
        </button>

        <button
          type="button"
          onClick={() => onNavigate(otherProfile.slug)}
          className={`inline-flex items-center gap-3 rounded-2xl border px-6 py-3.5 text-sm font-semibold transition-all ${
            isAdnan
              ? 'border-sky-400/40 bg-sky-500/15 text-sky-100 hover:bg-sky-500/25'
              : 'border-amber-400/40 bg-amber-500/15 text-amber-100 hover:bg-amber-500/25'
          }`}
        >
          Explore {otherProfile.name}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.caption}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl glass-panel border border-white/15 p-3 sm:p-4"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 border border-white/20 text-white hover:bg-white hover:text-black transition-colors"
                aria-label="Close photo preview"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative overflow-hidden rounded-2xl bg-black/60 max-h-[72vh] flex items-center justify-center">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption}
                  className="max-h-[72vh] w-auto object-contain rounded-xl"
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-4 px-2">
                <p className="text-xs sm:text-sm text-zinc-200">
                  {selectedPhoto.caption}
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + profile.gallery.length) %
                          profile.gallery.length
                      )
                    }
                    className="rounded-full border border-white/15 bg-white/5 p-2 text-white hover:bg-white/15 transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono-code text-xs text-zinc-400">
                    {selectedIndex + 1}/{profile.gallery.length}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % profile.gallery.length)
                    }
                    className="rounded-full border border-white/15 bg-white/5 p-2 text-white hover:bg-white/15 transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
