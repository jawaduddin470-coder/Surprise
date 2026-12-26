import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Guitar, Pause, Play, Sparkles } from 'lucide-react';

export type RouteView = 'home' | 'adnan' | 'ayan';

interface NavbarProps {
  activeView: RouteView;
  onNavigate: (view: RouteView, sectionId?: string) => void;
  motionPaused: boolean;
  onToggleMotion: () => void;
}

export function Navbar({
  activeView,
  onNavigate,
  motionPaused,
  onToggleMotion,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 sm:px-6 pt-3 sm:pt-4">
      <div
        className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-2xl shadow-black/50 py-2 px-3 sm:px-5'
            : 'bg-zinc-950/35 backdrop-blur-md border border-white/8 py-2.5 px-3.5 sm:px-5'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          {/* Brand mark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left group shrink-0"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/25 to-sky-500/25 border border-white/15 group-hover:border-amber-400/50 transition-colors">
              <Guitar className="h-4 w-4 text-amber-200" />
            </span>
            <span className="hidden sm:flex flex-col leading-tight">
              <span className="font-display text-xs font-bold tracking-wider text-white uppercase">
                Hyder Twins
              </span>
              <span className="font-mono-code text-[9px] text-zinc-400 tracking-[0.18em]">
                EST · 01.01.2007 → XX
              </span>
            </span>
          </button>

          {/* Navigation pills */}
          <nav
            className="flex items-center gap-1 sm:gap-1.5 rounded-xl bg-white/[0.04] p-1 border border-white/8"
            aria-label="Primary navigation"
          >
            {(
              [
                { id: 'home', label: 'Intro', color: 'text-white' },
                { id: 'adnan', label: 'Adnan', color: 'text-amber-300' },
                { id: 'ayan', label: 'Ayan', color: 'text-sky-300' },
              ] as const
            ).map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`relative rounded-lg px-2.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium transition-colors ${
                    isActive
                      ? `${item.color}`
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className={`absolute inset-0 rounded-lg border ${
                        item.id === 'adnan'
                          ? 'bg-amber-500/15 border-amber-400/35'
                          : item.id === 'ayan'
                            ? 'bg-sky-500/15 border-sky-400/35'
                            : 'bg-white/10 border-white/20'
                      }`}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onNavigate('home', 'our-story')}
              className="hidden md:inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <Sparkles className="h-3 w-3 text-rose-300" />
              Story
            </button>
          </nav>

          {/* Motion toggle (WCAG 2.2.2) */}
          <button
            type="button"
            onClick={onToggleMotion}
            className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10px] font-mono-code uppercase tracking-wider text-zinc-300 hover:border-white/25 hover:text-white transition-colors shrink-0"
            aria-label={motionPaused ? 'Resume ambient animations' : 'Pause ambient animations'}
          >
            {motionPaused ? (
              <Play className="h-3 w-3 text-emerald-300" />
            ) : (
              <Pause className="h-3 w-3 text-amber-300" />
            )}
            <span className="hidden md:inline">
              {motionPaused ? 'Motion Off' : 'Motion On'}
            </span>
          </button>
        </div>

        {/* Scroll progress hairline */}
        <div className="mt-2 h-[2px] w-full overflow-hidden rounded-full bg-white/8">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-gradient-to-r from-amber-400 via-rose-400 to-sky-400"
          />
        </div>
      </div>
    </header>
  );
}
