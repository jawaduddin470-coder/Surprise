import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Sparkles, RefreshCw } from 'lucide-react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  homeX: number;
  homeY: number;
  r: number;
  g: number;
  b: number;
  tr: number;
  tg: number;
  tb: number;
  color: string;
  colorDirty: boolean;
  size: number;
  alpha: number;
  phase: number;
}

interface SampleTarget {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
  alpha: number;
}

const TWIN_FRAMES = [
  {
    src: '/images/twins/twins-together-2.jpg',
    label: 'Frame 01 · Urban Edge',
  },
  {
    src: '/images/twins/twins-together-1.jpg',
    label: 'Frame 02 · Garden Icon',
  },
];

// Ambient floating memory cards around the particle stage
const ORBIT_MEMORIES = [
  { src: '/images/adnan/adnan-suit.jpg', top: '14%', left: '4%', rotate: -7, size: 'w-24 sm:w-28 md:w-32' },
  { src: '/images/ayan/ayan-suit-portrait.jpg', top: '16%', right: '4%', rotate: 6, size: 'w-28 sm:w-32 md:w-36' },
  { src: '/images/adnan/adnan-guitar-kurta.jpg', bottom: '20%', left: '5%', rotate: 5, size: 'w-24 sm:w-28' },
  { src: '/images/ayan/ayan-shades-2.jpg', bottom: '22%', right: '5%', rotate: -6, size: 'w-28 sm:w-36' },
  { src: '/images/adnan/adnan-pillars.jpg', top: '46%', left: '1.5%', rotate: -3, size: 'w-20 sm:w-24 hidden lg:block' },
  { src: '/images/ayan/ayan-nehru-closeup.jpg', top: '48%', right: '1.5%', rotate: 4, size: 'w-20 sm:w-24 hidden lg:block' },
];

function sampleImageToTargets(
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number
): { targets: SampleTarget[]; step: number } {
  const maxW = Math.min(canvasW * (canvasW < 640 ? 0.94 : 0.66), 800);
  const maxH = Math.min(canvasH * (canvasW < 640 ? 0.62 : 0.74), 620);
  const imgRatio = img.naturalWidth / img.naturalHeight;

  let drawW = maxW;
  let drawH = drawW / imgRatio;
  if (drawH > maxH) {
    drawH = maxH;
    drawW = drawH * imgRatio;
  }

  const offsetX = (canvasW - drawW) / 2;
  const offsetY = (canvasH - drawH) / 2 - (canvasW < 640 ? 28 : 14);

  const off = document.createElement('canvas');
  const ow = Math.max(180, Math.round(drawW));
  const oh = Math.max(140, Math.round(drawH));
  off.width = ow;
  off.height = oh;
  const octx = off.getContext('2d', { willReadFrequently: true });
  if (!octx) return { targets: [], step: 5 };

  octx.drawImage(img, 0, 0, ow, oh);
  const { data } = octx.getImageData(0, 0, ow, oh);

  // Balanced density: crisp photographic clarity + silky smooth 60fps on Safari & Chrome
  const step = canvasW < 540 ? 6 : 5;
  const targets: SampleTarget[] = [];

  for (let y = 0; y < oh; y += step) {
    for (let x = 0; x < ow; x += step) {
      const idx = (y * ow + x) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];

      const nx = (x / ow - 0.5) * 2;
      const ny = (y / oh - 0.5) * 2;
      const dist = Math.sqrt(
        Math.pow(Math.abs(nx), 2.4) * 0.92 + Math.pow(Math.abs(ny), 2.4) * 0.88
      );
      if (dist > 1.06) continue;

      const edgeFade = dist > 0.86 ? Math.max(0, 1 - (dist - 0.86) / 0.2) : 1;

      targets.push({
        x: offsetX + x,
        y: offsetY + y,
        r,
        g,
        b,
        alpha: edgeFade,
      });
    }
  }

  return { targets, step };
}

function buildParticlesFromTargets(
  targets: SampleTarget[],
  step: number,
  width: number,
  height: number,
  current: Particle[],
  instant: boolean
): Particle[] {
  const baseSize = step * 0.43; // Full, crisp, zero-gap mosaic dots

  if (current.length === 0) {
    return targets.map((t) => {
      if (instant) {
        return {
          x: t.x,
          y: t.y,
          vx: 0,
          vy: 0,
          homeX: t.x,
          homeY: t.y,
          r: t.r,
          g: t.g,
          b: t.b,
          tr: t.r,
          tg: t.g,
          tb: t.b,
          color: `rgba(${t.r},${t.g},${t.b},${t.alpha.toFixed(2)})`,
          colorDirty: false,
          size: baseSize,
          alpha: t.alpha,
          phase: Math.random() * Math.PI * 2,
        };
      }
      const angle = Math.random() * Math.PI * 2;
      const spread = 90 + Math.random() * 220;
      return {
        x: t.x + Math.cos(angle) * spread,
        y: t.y + Math.sin(angle) * spread,
        vx: 0,
        vy: 0,
        homeX: t.x,
        homeY: t.y,
        r: t.r,
        g: t.g,
        b: t.b,
        tr: t.r,
        tg: t.g,
        tb: t.b,
        color: `rgba(${t.r},${t.g},${t.b},${t.alpha.toFixed(2)})`,
        colorDirty: false,
        size: baseSize,
        alpha: t.alpha,
        phase: Math.random() * Math.PI * 2,
      };
    });
  }

  return targets.map((t, i) => {
    const prev = current[i % current.length];
    return {
      x: prev.x,
      y: prev.y,
      vx: prev.vx * 0.35 + (Math.random() - 0.5) * 2.2,
      vy: prev.vy * 0.35 + (Math.random() - 0.5) * 2.2,
      homeX: t.x,
      homeY: t.y,
      r: prev.r,
      g: prev.g,
      b: prev.b,
      tr: t.r,
      tg: t.g,
      tb: t.b,
      color: prev.color,
      colorDirty: true,
      size: baseSize,
      alpha: t.alpha,
      phase: prev.phase,
    };
  });
}

interface TwinParticleHeroProps {
  motionPaused: boolean;
  onScrollNext: () => void;
}

export function TwinParticleHero({ motionPaused, onScrollNext }: TwinParticleHeroProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeFrame, setActiveFrame] = useState(0);
  const [readyCount, setReadyCount] = useState(0);

  const imagesRef = useRef<(HTMLImageElement | null)[]>([null, null]);
  const particlesRef = useRef<Particle[]>([]);
  const activeFrameRef = useRef(0);
  const shockwaveRef = useRef<{ x: number; y: number; radius: number; active: boolean }>({
    x: 0,
    y: 0,
    radius: 0,
    active: false,
  });

  // Load each same-origin image independently — draw Frame 0 IMMEDIATELY when ready!
  // (No crossOrigin='anonymous' which can intermittently fail/stall on Safari + Vercel cache)
  useEffect(() => {
    let cancelled = false;

    const handleLoaded = (idx: number, img: HTMLImageElement) => {
      if (cancelled || !img.naturalWidth) return;
      imagesRef.current[idx] = img;

      const container = containerRef.current;
      if (container && (idx === activeFrameRef.current || particlesRef.current.length === 0)) {
        const w = container.clientWidth || window.innerWidth;
        const h = container.clientHeight || window.innerHeight;
        const { targets, step } = sampleImageToTargets(img, w, h);
        if (targets.length > 0) {
          particlesRef.current = buildParticlesFromTargets(
            targets,
            step,
            w,
            h,
            particlesRef.current,
            false
          );
        }
      }

      setReadyCount((c) => c + 1);
    };

    TWIN_FRAMES.forEach((frame, idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => handleLoaded(idx, img);
      img.src = frame.src;
      if (img.complete && img.naturalWidth > 0) {
        handleLoaded(idx, img);
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  // Morph smoothly when activeFrame changes (only if target image is already ready)
  useEffect(() => {
    activeFrameRef.current = activeFrame;
    const container = containerRef.current;
    const img = imagesRef.current[activeFrame];
    if (!container || !img || !img.naturalWidth) return;

    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    const { targets, step } = sampleImageToTargets(img, w, h);
    if (targets.length > 0) {
      particlesRef.current = buildParticlesFromTargets(
        targets,
        step,
        w,
        h,
        particlesRef.current,
        false
      );
    }
  }, [activeFrame]);

  // Auto-morph ONLY once BOTH images are loaded
  useEffect(() => {
    if (motionPaused || readyCount < TWIN_FRAMES.length) return;
    const id = window.setInterval(() => {
      setActiveFrame((prev) => (prev + 1) % TWIN_FRAMES.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, [motionPaused, readyCount]);

  // Main silky 60fps canvas animation loop (zero per-frame string allocations in steady state)
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      radius: width < 640 ? 84 : 112,
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pointer.radius = width < 640 ? 84 : 112;

      const img =
        imagesRef.current[activeFrameRef.current] ??
        imagesRef.current.find((im) => im && im.naturalWidth > 0) ??
        null;
      if (img) {
        const { targets, step } = sampleImageToTargets(img, width, height);
        if (targets.length > 0) {
          particlesRef.current = buildParticlesFromTargets(
            targets,
            step,
            width,
            height,
            [],
            true
          );
        }
      }
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
      pointer.x = -9999;
      pointer.y = -9999;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      shockwaveRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 0,
        active: true,
      };
    };

    window.addEventListener('resize', resize);
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave);
    container.addEventListener('click', handleClick);

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 0.016;
      ctx.clearRect(0, 0, width, height);

      const sw = shockwaveRef.current;
      if (sw.active) {
        sw.radius += 18;
        if (sw.radius > Math.max(width, height) * 0.65) {
          sw.active = false;
        }
      }

      const list = particlesRef.current;
      const pr = pointer.radius;
      const prSq = pr * pr;
      const pActive = pointer.active && !motionPaused;
      const px = pointer.x;
      const py = pointer.y;

      for (let i = 0; i < list.length; i++) {
        const p = list[i];

        if (!motionPaused) {
          const breathX = Math.sin(time + p.phase) * 0.55;
          const breathY = Math.cos(time * 0.85 + p.phase) * 0.55;

          const hx = p.homeX + breathX;
          const hy = p.homeY + breathY;
          p.vx += (hx - p.x) * 0.095;
          p.vy += (hy - p.y) * 0.095;

          if (pActive) {
            const dx = p.x - px;
            const dy = p.y - py;
            const distSq = dx * dx + dy * dy;
            if (distSq < prSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const force = 1 - dist / pr;
              const push = force * force * 18;
              p.vx += (dx / dist) * push;
              p.vy += (dy / dist) * push;
            }
          }

          if (sw.active) {
            const sdx = p.x - sw.x;
            const sdy = p.y - sw.y;
            const sdist = Math.sqrt(sdx * sdx + sdy * sdy);
            const band = Math.abs(sdist - sw.radius);
            if (band < 46 && sdist > 0.01) {
              const sPush = (1 - band / 46) * 4.8;
              p.vx += (sdx / sdist) * sPush;
              p.vy += (sdy / sdist) * sPush;
            }
          }

          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;

          if (p.colorDirty) {
            const dr = p.tr - p.r;
            const dg = p.tg - p.g;
            const db = p.tb - p.b;
            if (Math.abs(dr) + Math.abs(dg) + Math.abs(db) < 3) {
              p.r = p.tr;
              p.g = p.tg;
              p.b = p.tb;
              p.colorDirty = false;
            } else {
              p.r += dr * 0.14;
              p.g += dg * 0.14;
              p.b += db * 0.14;
            }
            p.color = `rgba(${p.r | 0},${p.g | 0},${p.b | 0},${p.alpha.toFixed(2)})`;
          }
        } else {
          p.x = p.homeX;
          p.y = p.homeY;
          if (p.colorDirty) {
            p.r = p.tr;
            p.g = p.tg;
            p.b = p.tb;
            p.colorDirty = false;
            p.color = `rgba(${p.tr | 0},${p.tg | 0},${p.tb | 0},${p.alpha.toFixed(2)})`;
          }
        }

        const dispSq = (p.x - p.homeX) * (p.x - p.homeX) + (p.y - p.homeY) * (p.y - p.homeY);
        const size = dispSq > 16 ? p.size * 1.24 : p.size;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - size, p.y - size, size * 2, size * 2);
      }

      if (pActive) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(px, py, 14, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      container.removeEventListener('click', handleClick);
    };
  }, [motionPaused]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col justify-end select-none"
      aria-label="Interactive particle portrait of Shaik Adnan Hyder and Shaik Ayan Hyder"
    >
      {/* Ambient floating memory cards around the particle stage */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {ORBIT_MEMORIES.map((mem, idx) => (
          <motion.div
            key={mem.src}
            initial={motionPaused ? false : { opacity: 0, scale: 0.9 }}
            animate={
              motionPaused
                ? { opacity: 0.78 }
                : {
                    opacity: [0.68, 0.88, 0.68],
                    y: idx % 2 === 0 ? [0, -12, 0] : [0, 12, 0],
                  }
            }
            transition={{
              duration: 7 + idx * 0.9,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              top: mem.top,
              left: mem.left,
              right: mem.right,
              bottom: mem.bottom,
              rotate: `${mem.rotate}deg`,
            }}
            className={`absolute rounded-2xl overflow-hidden border border-white/25 bg-zinc-900 shadow-2xl shadow-black/90 ${mem.size}`}
          >
            <img
              src={mem.src}
              alt=""
              className="w-full h-full object-cover object-top opacity-100"
            />
          </motion.div>
        ))}

        <div
          className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 h-[560px] w-[720px] rounded-full blur-[120px] opacity-30"
          style={{
            background:
              'radial-gradient(circle at 38% 50%, rgba(245,158,11,0.35), rgba(225,29,72,0.18) 42%, rgba(56,189,248,0.28) 76%, transparent 100%)',
          }}
        />
      </div>

      {/* The interactive full-stage particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full cursor-crosshair"
      />

      {/* Bottom editorial overlay */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-8 pb-24 sm:pb-10 sm:pr-[430px] pt-10 flex flex-col gap-5 pointer-events-none">
        <div className="space-y-2.5 max-w-xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/55 backdrop-blur-md px-3.5 py-1">
            <Sparkles className="h-3 w-3 text-amber-300" />
            <span className="font-mono-code text-[10px] uppercase tracking-[0.22em] text-zinc-200">
              Hover to part the particles · Tap to ripple
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[0.98] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]">
            Adnan <span className="text-gradient-celebration">&amp;</span> Ayan
          </h1>
          <p className="font-serif-accent italic text-base sm:text-xl text-zinc-200/95 drop-shadow-[0_4px_18px_rgba(0,0,0,0.9)]">
            Two legends. Twenty years. One unforgettable bond.
          </p>
        </div>

        {/* Interactive morph controls & scroll CTA */}
        <div className="flex flex-wrap items-center gap-2.5 pointer-events-auto">
          <div className="inline-flex items-center gap-1 rounded-full glass-panel border border-white/15 p-1">
            {TWIN_FRAMES.map((frame, idx) => (
              <button
                key={frame.src}
                type="button"
                onClick={() => setActiveFrame(idx)}
                className={`rounded-full px-3.5 py-1.5 font-mono-code text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  activeFrame === idx
                    ? 'bg-white text-zinc-950 font-semibold'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                0{idx + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setActiveFrame((prev) => (prev + 1) % TWIN_FRAMES.length)}
              className="rounded-full p-1.5 text-zinc-300 hover:bg-white/10 hover:text-white transition-colors"
              aria-label="Morph to next twin photo"
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onScrollNext}
            className="group inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/55 backdrop-blur-md px-5 py-2.5 text-xs sm:text-sm font-medium text-white hover:bg-white hover:text-zinc-950 transition-all"
          >
            Enter the Story
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
