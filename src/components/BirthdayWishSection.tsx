import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Flame, RotateCcw, Sparkles, Wand2 } from 'lucide-react';

const TOTAL_CANDLES = 20;

export function BirthdayWishSection({ motionPaused }: { motionPaused: boolean }) {
  const [lit, setLit] = useState<boolean[]>(() => Array(TOTAL_CANDLES).fill(true));
  const [wishRevealed, setWishRevealed] = useState(false);

  const litCount = lit.filter(Boolean).length;
  const allOut = litCount === 0;

  const celebrateWish = () => {
    const colors = ['#f59e0b', '#fde68a', '#fb7185', '#38bdf8', '#818cf8', '#ffffff'];
    confetti({
      particleCount: 160,
      spread: 120,
      startVelocity: 48,
      origin: { x: 0.5, y: 0.58 },
      colors,
    });
    confetti({
      particleCount: 90,
      spread: 90,
      origin: { x: 0.2, y: 0.6 },
      colors,
    });
    confetti({
      particleCount: 90,
      spread: 90,
      origin: { x: 0.8, y: 0.6 },
      colors,
    });
  };

  const blowCandle = (idx: number) => {
    if (!lit[idx]) return;
    setLit((prev) => {
      const next = [...prev];
      next[idx] = false;
      if (next.every((c) => !c)) {
        setWishRevealed(true);
        window.setTimeout(celebrateWish, 120);
      }
      return next;
    });
  };

  const blowAll = () => {
    setLit(Array(TOTAL_CANDLES).fill(false));
    setWishRevealed(true);
    window.setTimeout(celebrateWish, 100);
  };

  const relight = () => {
    setLit(Array(TOTAL_CANDLES).fill(true));
    setWishRevealed(false);
  };

  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 max-w-5xl mx-auto">
      <motion.div
        initial={motionPaused ? false : { opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-[2rem] glass-panel border border-white/12 p-7 sm:p-12 text-center"
      >
        {/* Warm glow behind candles while lit */}
        <div
          className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 h-56 w-[85%] rounded-full blur-[100px] transition-opacity duration-1000"
          style={{
            opacity: litCount > 0 ? 0.28 * (litCount / TOTAL_CANDLES) + 0.08 : 0,
            background:
              'radial-gradient(circle, rgba(245,158,11,0.55) 0%, rgba(56,189,248,0.35) 60%, transparent 100%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-4 py-1 font-mono-code text-[10px] uppercase tracking-[0.24em] text-amber-200">
            <Flame className="h-3.5 w-3.5" />
            Interactive Wish · {litCount} of 20 Candles Lit
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              Make a Wish for Your 20s
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto">
              Tap each glowing candle to blow it out—or hit the button below to blow out all 20 at once.
            </p>
          </div>

          {/* Interactive 20-Candle Row (10 Amber for Adnan, 10 Cyan for Ayan) */}
          <div className="mx-auto max-w-2xl pt-8 pb-4">
            <div className="flex flex-wrap items-end justify-center gap-x-2.5 gap-y-7 sm:gap-x-3.5 px-2">
              {lit.map((isLit, idx) => {
                const isAdnanSide = idx < 10;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => blowCandle(idx)}
                    aria-label={isLit ? `Blow out candle ${idx + 1}` : `Candle ${idx + 1} blown out`}
                    className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
                  >
                    {/* Flame or fading smoke wisp */}
                    <div className="relative h-8 w-5 flex items-end justify-center">
                      {isLit ? (
                        <motion.span
                          animate={
                            motionPaused
                              ? undefined
                              : {
                                  scaleY: [1, 1.24, 0.94, 1.16, 1],
                                  scaleX: [1, 0.88, 1.08, 0.95, 1],
                                  rotate: [-3, 3, -2, 2, -3],
                                }
                          }
                          transition={{
                            duration: 1.2 + (idx % 5) * 0.16,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className={`block h-5 w-3 rounded-full origin-bottom transition-transform group-hover:scale-125 ${
                            isAdnanSide
                              ? 'bg-gradient-to-t from-amber-500 via-amber-300 to-yellow-100 shadow-[0_0_16px_rgba(245,158,11,0.95)]'
                              : 'bg-gradient-to-t from-sky-500 via-cyan-300 to-white shadow-[0_0_16px_rgba(56,189,248,0.95)]'
                          }`}
                        />
                      ) : (
                        <motion.span
                          initial={{ opacity: 0.8, y: 0, scale: 0.6 }}
                          animate={{ opacity: 0, y: -22, scale: 1.8 }}
                          transition={{ duration: 1.1, ease: 'easeOut' }}
                          className="block h-3 w-3 rounded-full bg-zinc-300/60 blur-[2px]"
                        />
                      )}
                    </div>

                    {/* Wick */}
                    <span className="h-1.5 w-[2px] bg-zinc-400" />

                    {/* Candle Body */}
                    <span
                      className={`h-11 w-3 rounded-t-sm rounded-b-md border border-white/15 transition-all ${
                        isAdnanSide
                          ? isLit
                            ? 'bg-gradient-to-b from-amber-200 via-amber-400/90 to-rose-500/80'
                            : 'bg-zinc-800/80 opacity-60'
                          : isLit
                            ? 'bg-gradient-to-b from-sky-100 via-sky-400/90 to-indigo-500/80'
                            : 'bg-zinc-800/80 opacity-60'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Minimal sleek cake plinth */}
            <div className="mt-1 h-4 w-full rounded-full bg-gradient-to-r from-amber-500/35 via-white/25 to-sky-400/35 border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.75)]" />
            <div className="mx-auto mt-1.5 h-2.5 w-[88%] rounded-b-2xl bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 border-x border-b border-white/10" />
            <div className="mt-3 flex items-center justify-between px-4 font-mono-code text-[9px] uppercase tracking-[0.22em] text-zinc-500">
              <span className="text-amber-300/80">← 10 for Adnan</span>
              <span className="text-sky-300/80">10 for Ayan →</span>
            </div>
          </div>

          {/* Revealed Wish Message */}
          <AnimatePresence>
            {wishRevealed && (
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto max-w-xl rounded-2xl border border-amber-300/35 bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-sky-500/15 px-6 py-5 space-y-1.5"
              >
                <p className="inline-flex items-center gap-1.5 font-mono-code text-[10px] uppercase tracking-[0.22em] text-amber-200">
                  <Sparkles className="h-3.5 w-3.5" />
                  Wish Locked In For 2027
                </p>
                <p className="font-serif-accent italic text-lg sm:text-2xl text-white">
                  “May every chord you play, every room you lead, and every dream you chase come alive in your twenties.”
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Actions */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {!allOut ? (
              <button
                type="button"
                onClick={blowAll}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold text-zinc-950 hover:bg-amber-300 transition-colors shadow-lg shadow-amber-500/15 cursor-pointer"
              >
                <Wand2 className="h-4 w-4" />
                Blow Out All 20 Candles
              </button>
            ) : (
              <button
                type="button"
                onClick={relight}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-6 py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Relight Candles
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
