import { useEffect, useState } from 'react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

const TARGET_DATE = new Date('2027-01-01T00:00:00+05:30').getTime();

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_DATE - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, arrived: false };
}

export function CountdownClock({ compact = false }: { compact?: boolean }) {
  const [time, setTime] = useState<TimeLeft>(computeTimeLeft);

  useEffect(() => {
    const id = window.setInterval(() => setTime(computeTimeLeft()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (time.arrived) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-5 py-2 font-mono-code text-xs uppercase tracking-[0.22em] text-amber-200">
        <span className="h-2 w-2 rounded-full bg-amber-400 animate-pulse" />
        It’s Officially 01 · 01 · 2027 — Happy 20th!
      </div>
    );
  }

  const units = [
    { label: 'Days', value: String(time.days).padStart(2, '0') },
    { label: 'Hrs', value: String(time.hours).padStart(2, '0') },
    { label: 'Min', value: String(time.minutes).padStart(2, '0') },
    { label: 'Sec', value: String(time.seconds).padStart(2, '0') },
  ];

  return (
    <div
      className={`inline-flex items-center gap-2 sm:gap-3 ${compact ? '' : 'rounded-2xl glass-panel px-4 py-3 sm:px-6 sm:py-4'}`}
      aria-label="Countdown to January 1, 2027"
    >
      {units.map((u, idx) => (
        <div key={u.label} className="flex items-center gap-2 sm:gap-3">
          <div className="flex flex-col items-center min-w-[44px] sm:min-w-[56px]">
            <span
              className={`font-mono-code font-semibold tabular-nums tracking-tight text-white ${
                compact ? 'text-sm' : 'text-xl sm:text-3xl'
              }`}
            >
              {u.value}
            </span>
            <span
              className={`font-mono-code uppercase tracking-[0.2em] text-zinc-400 ${
                compact ? 'text-[9px]' : 'text-[10px]'
              }`}
            >
              {u.label}
            </span>
          </div>
          {idx < units.length - 1 && (
            <span className={`font-mono-code text-zinc-500 ${compact ? 'text-xs -mt-2' : 'text-xl -mt-4'}`}>
              :
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
