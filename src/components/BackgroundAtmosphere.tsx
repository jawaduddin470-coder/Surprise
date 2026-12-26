import { motion, useScroll, useTransform } from 'framer-motion';

interface BackgroundAtmosphereProps {
  accent?: 'dual' | 'adnan' | 'ayan';
  motionPaused: boolean;
}

export function BackgroundAtmosphere({
  accent = 'dual',
  motionPaused,
}: BackgroundAtmosphereProps) {
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const orbTopY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const orbBottomY = useTransform(scrollYProgress, [0, 1], [0, -180]);

  const leftColor =
    accent === 'ayan'
      ? 'rgba(56, 189, 248, 0.14)'
      : 'rgba(245, 158, 11, 0.15)';
  const rightColor =
    accent === 'adnan'
      ? 'rgba(225, 29, 72, 0.13)'
      : 'rgba(56, 189, 248, 0.14)';

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* Base obsidian gradient */}
      <div className="absolute inset-0 bg-[#06070a]" />

      {/* Moving geometric dot + grid pattern */}
      <motion.div
        style={motionPaused ? undefined : { y: gridY }}
        className="absolute -inset-y-48 inset-x-0 bg-pattern-grid opacity-65"
      />

      {/* Subtle diagonal diamond weave overlay */}
      <div className="absolute inset-0 bg-pattern-diamond opacity-45" />

      {/* Ambient radial light orbs */}
      <motion.div
        style={
          motionPaused
            ? { background: `radial-gradient(circle, ${leftColor} 0%, transparent 68%)` }
            : {
                y: orbTopY,
                background: `radial-gradient(circle, ${leftColor} 0%, transparent 68%)`,
              }
        }
        className="absolute -left-48 -top-36 h-[640px] w-[640px] rounded-full blur-3xl"
      />

      <motion.div
        style={
          motionPaused
            ? { background: `radial-gradient(circle, ${rightColor} 0%, transparent 68%)` }
            : {
                y: orbBottomY,
                background: `radial-gradient(circle, ${rightColor} 0%, transparent 68%)`,
              }
        }
        className="absolute -right-48 top-[24vh] h-[680px] w-[680px] rounded-full blur-3xl"
      />

      <div
        className="absolute bottom-[-220px] left-1/2 h-[560px] w-[960px] -translate-x-1/2 rounded-full blur-3xl"
        style={{
          background:
            accent === 'adnan'
              ? 'radial-gradient(circle, rgba(225, 29, 72, 0.11) 0%, transparent 70%)'
              : accent === 'ayan'
                ? 'radial-gradient(circle, rgba(129, 140, 248, 0.13) 0%, transparent 70%)'
                : 'radial-gradient(circle, rgba(129, 140, 248, 0.09) 0%, transparent 70%)',
        }}
      />

      {/* Subtle acoustic guitar string lines across background */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        {[120, 260, 410, 560, 710, 820].map((y, idx) => (
          <path
            key={y}
            d={`M -40 ${y} Q 360 ${y + (idx % 2 === 0 ? -24 : 24)}, 720 ${y} T 1480 ${y}`}
            fill="none"
            stroke={idx < 3 ? '#f59e0b' : '#38bdf8'}
            strokeWidth={idx === 2 || idx === 3 ? '1.3' : '0.8'}
          />
        ))}
      </svg>

      {/* Soft vignette for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(4,5,8,0.82)_100%)]" />
    </div>
  );
}
