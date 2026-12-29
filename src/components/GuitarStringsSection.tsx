import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Guitar, Play } from 'lucide-react';

interface StringState {
  note: string;
  freq: number;
  color: string;
  amplitude: number;
  velocity: number;
  lastPluck: number;
}

const GUITAR_STRINGS: Omit<StringState, 'amplitude' | 'velocity' | 'lastPluck'>[] = [
  { note: 'E', freq: 164.81, color: '#f59e0b' },
  { note: 'A', freq: 220.0, color: '#fbbf24' },
  { note: 'D', freq: 293.66, color: '#fb7185' },
  { note: 'G', freq: 392.0, color: '#e879f9' },
  { note: 'B', freq: 493.88, color: '#818cf8' },
  { note: 'e', freq: 659.25, color: '#38bdf8' },
];

export function GuitarStringsSection({ motionPaused }: { motionPaused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stringsRef = useRef<StringState[]>(
    GUITAR_STRINGS.map((s) => ({ ...s, amplitude: 0, velocity: 0, lastPluck: 0 }))
  );
  const audioCtxRef = useRef<AudioContext | null>(null);
  const prevYRef = useRef<number | null>(null);
  const [lastNote, setLastNote] = useState<string>('Strum across the strings');

  const getCtx = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  };

  const pluckString = (idx: number, strength = 1) => {
    const st = stringsRef.current[idx];
    const nowMs = performance.now();
    if (nowMs - st.lastPluck < 95) return;
    st.lastPluck = nowMs;
    st.amplitude = Math.min(26, 18 * strength);
    st.velocity = 0;
    setLastNote(`${st.note} string · ${Math.round(st.freq)} Hz`);

    try {
      const ctx = getCtx();
      const now = ctx.currentTime;

      const osc = ctx.createOscillator();
      const harmonic = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(st.freq, now);
      harmonic.type = 'sine';
      harmonic.frequency.setValueAtTime(st.freq * 2, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, now);
      filter.frequency.exponentialRampToValueAtTime(420, now + 1.4);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.16 * Math.min(1, strength), now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

      osc.connect(filter);
      harmonic.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 1.7);
      harmonic.stop(now + 1.7);
    } catch {
      // Ignore if audio context unavailable
    }
  };

  const strumAll = () => {
    stringsRef.current.forEach((_, idx) => {
      window.setTimeout(() => pluckString(idx, 1.05), idx * 75);
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = canvas.clientWidth || 700;
    let height = canvas.clientHeight || 240;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || 700;
      height = canvas.clientHeight || 240;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let rafId = 0;
    let t = 0;

    const render = () => {
      t += 0.34;
      ctx.clearRect(0, 0, width, height);

      const strings = stringsRef.current;
      const spacing = height / (strings.length + 1);

      // Subtle fretboard fret bars
      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 1;
      for (let f = 1; f < 8; f++) {
        const fx = (width / 8) * f;
        ctx.beginPath();
        ctx.moveTo(fx, spacing * 0.6);
        ctx.lineTo(fx, height - spacing * 0.6);
        ctx.stroke();
      }

      strings.forEach((st, idx) => {
        const yBase = spacing * (idx + 1);

        if (!motionPaused) {
          st.amplitude *= 0.962;
          if (st.amplitude < 0.08) st.amplitude = 0;
        } else {
          st.amplitude = 0;
        }

        const wave = st.amplitude * Math.sin(t * (1.25 + idx * 0.14));

        // Glow while vibrating
        ctx.save();
        if (st.amplitude > 0.6) {
          ctx.shadowBlur = 14;
          ctx.shadowColor = st.color;
        }
        ctx.strokeStyle = st.amplitude > 0.6 ? st.color : 'rgba(255,255,255,0.34)';
        ctx.lineWidth = Math.max(1.2, 3.2 - idx * 0.32);

        ctx.beginPath();
        ctx.moveTo(0, yBase);
        ctx.quadraticCurveTo(width / 2, yBase + wave * 2.1, width, yBase);
        ctx.stroke();
        ctx.restore();

        // String note label on left
        ctx.fillStyle = st.amplitude > 0.6 ? st.color : 'rgba(255,255,255,0.45)';
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillText(st.note, 12, yBase - 8);
      });

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [motionPaused]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const spacing = rect.height / (stringsRef.current.length + 1);

    if (prevYRef.current !== null) {
      stringsRef.current.forEach((_, idx) => {
        const sy = spacing * (idx + 1);
        const crossedDown = prevYRef.current! < sy && y >= sy;
        const crossedUp = prevYRef.current! > sy && y <= sy;
        if (crossedDown || crossedUp) {
          pluckString(idx, 0.95);
        }
      });
    }
    prevYRef.current = y;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const spacing = rect.height / (stringsRef.current.length + 1);
    const closest = Math.min(
      stringsRef.current.length - 1,
      Math.max(0, Math.round(y / spacing) - 1)
    );
    pluckString(closest, 1.15);
    prevYRef.current = y;
  };

  return (
    <section className="relative py-10 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto">
      <motion.div
        initial={motionPaused ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75 }}
        className="rounded-[2rem] glass-panel border border-white/12 p-6 sm:p-8 space-y-5"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 font-mono-code text-[10px] uppercase tracking-[0.22em] text-amber-300">
              <Guitar className="h-3.5 w-3.5" />
              Playable Tribute · For the Guitarists
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Strum the Strings
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400">
              Glide your cursor (or tap) across the glowing strings to play real acoustic notes — <span className="font-mono-code text-zinc-200">{lastNote}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={strumAll}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-5 py-2.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 transition-colors cursor-pointer shrink-0"
          >
            <Play className="h-3.5 w-3.5" />
            Strum Chord
          </button>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/55">
          <canvas
            ref={canvasRef}
            onPointerMove={handlePointerMove}
            onPointerDown={handlePointerDown}
            onPointerLeave={() => {
              prevYRef.current = null;
            }}
            className="block h-[220px] sm:h-[250px] w-full cursor-pointer touch-none"
          />
        </div>
      </motion.div>
    </section>
  );
}
