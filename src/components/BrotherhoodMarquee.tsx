import { motion } from 'framer-motion';

const ITEMS = [
  'SHAIK ADNAN HYDER',
  'TURNING 20',
  '01 · 01 · 2027',
  'SHAIK AYAN HYDER',
  'GUITARISTS & VOCALISTS',
  'SCHOOL DAYS TO TWENTY',
  'LEADERSHIP & WISDOM',
  'BROTHERHOOD FOR LIFE',
];

export function BrotherhoodMarquee({ motionPaused }: { motionPaused: boolean }) {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="relative overflow-hidden border-y border-white/8 bg-white/[0.02] py-4 select-none"
      aria-hidden="true"
    >
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        animate={motionPaused ? undefined : { x: ['0%', '-50%'] }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8">
            <span
              className={`font-display text-xs sm:text-sm font-bold tracking-[0.26em] ${
                idx % 3 === 0
                  ? 'text-amber-300/80'
                  : idx % 3 === 1
                    ? 'text-zinc-300/75'
                    : 'text-sky-300/80'
              }`}
            >
              {label}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
