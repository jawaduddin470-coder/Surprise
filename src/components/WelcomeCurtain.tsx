import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Sparkles } from 'lucide-react';

interface WelcomeCurtainProps {
  visible: boolean;
  onBegin: () => void;
}

export function WelcomeCurtain({ visible, onBegin }: WelcomeCurtainProps) {
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onBegin();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, onBegin]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="welcome-curtain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          onClick={onBegin}
          role="dialog"
          aria-modal="true"
          aria-label="Tap to begin with sound"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#06070a]/92 backdrop-blur-2xl px-6 text-center cursor-pointer select-none"
        >
          {/* Ambient dual-tone aura */}
          <div
            className="pointer-events-none absolute h-[420px] w-[420px] sm:h-[580px] sm:w-[580px] rounded-full blur-[120px] opacity-40"
            style={{
              background:
                'radial-gradient(circle at 32% 45%, rgba(245,158,11,0.42), rgba(225,29,72,0.22) 45%, rgba(56,189,248,0.34) 78%, transparent 100%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-lg mx-auto space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span className="font-mono-code text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-zinc-200">
                01 · 01 · 2027 · Best Experienced With Sound
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="space-y-2.5"
            >
              <p className="font-serif-accent italic text-lg sm:text-2xl text-zinc-300">
                A surprise for two legends turning twenty
              </p>
              <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
                Adnan <span className="text-gradient-celebration">&amp;</span> Ayan
              </h1>
            </motion.div>

            {/* Pulsing Tap to Begin Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="pt-2 flex flex-col items-center gap-4"
            >
              <div className="relative inline-flex items-center justify-center">
                <span
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-400/50 via-rose-400/40 to-sky-400/50 blur-xl animate-pulse"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onBegin();
                  }}
                  className="relative inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm sm:text-base font-bold text-zinc-950 shadow-2xl shadow-amber-500/20 hover:bg-amber-300 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950 text-amber-300">
                    <Volume2 className="h-4 w-4" />
                  </span>
                  Tap to Begin
                </button>
              </div>

              <p className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                Tap anywhere to unmute music &amp; enter
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
