import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
  sides: number;
  rotation: number;
}

const PALETTE = ['#f59e0b', '#fde68a', '#fb7185', '#38bdf8', '#818cf8', '#e0f2fe'];

export function CursorEffects({ motionPaused }: { motionPaused: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (motionPaused) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle[] = [];
    const ripples: Ripple[] = [];
    let pointerX = width / 2;
    let pointerY = height / 2;
    let haloX = pointerX;
    let haloY = pointerY;
    let pointerActive = false;
    let colorIdx = 0;
    let rafId = 0;
    let lastTrailTime = 0;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const spawnBurst = (x: number, y: number) => {
      const baseColor = PALETTE[colorIdx % PALETTE.length];
      colorIdx += 1;

      // Geometric expanding ripple ring (alternating circle/hexagon/diamond)
      ripples.push({
        x,
        y,
        radius: 8,
        maxRadius: 96,
        alpha: 0.9,
        color: baseColor,
        sides: colorIdx % 3 === 0 ? 6 : colorIdx % 3 === 1 ? 0 : 4,
        rotation: Math.random() * Math.PI,
      });

      // Secondary inner ring
      ripples.push({
        x,
        y,
        radius: 4,
        maxRadius: 56,
        alpha: 0.75,
        color: PALETTE[(colorIdx + 2) % PALETTE.length],
        sides: 0,
        rotation: 0,
      });

      // Radiating color spark burst
      const count = 18;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const speed = 1.8 + Math.random() * 4.2;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 2 + Math.random() * 3,
          alpha: 1,
          decay: 0.018 + Math.random() * 0.014,
          color: PALETTE[(i + colorIdx) % PALETTE.length],
        });
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerActive = e.pointerType === 'mouse';

      const now = performance.now();
      if (now - lastTrailTime > 26 && particles.length < 180) {
        lastTrailTime = now;
        particles.push({
          x: pointerX + (Math.random() - 0.5) * 6,
          y: pointerY + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 0.6,
          vy: -0.35 - Math.random() * 0.5,
          size: 1.5 + Math.random() * 2,
          alpha: 0.75,
          decay: 0.025 + Math.random() * 0.012,
          color: PALETTE[colorIdx % PALETTE.length],
        });
        colorIdx = (colorIdx + 1) % PALETTE.length;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY);
    };

    const handlePointerLeave = () => {
      pointerActive = false;
    };

    const drawPolygon = (
      x: number,
      y: number,
      radius: number,
      sides: number,
      rotation: number
    ) => {
      ctx.beginPath();
      if (sides === 0) {
        ctx.arc(x, y, radius, 0, Math.PI * 2);
      } else {
        for (let i = 0; i <= sides; i++) {
          const a = rotation + (i * Math.PI * 2) / sides;
          const px = x + Math.cos(a) * radius;
          const py = y + Math.sin(a) * radius;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor halo for desktop mouse
      if (pointerActive) {
        haloX += (pointerX - haloX) * 0.16;
        haloY += (pointerY - haloY) * 0.16;

        const grad = ctx.createRadialGradient(haloX, haloY, 2, haloX, haloY, 34);
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.22)');
        grad.addColorStop(0.55, 'rgba(56, 189, 248, 0.10)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(haloX, haloY, 34, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(haloX, haloY, 13, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Draw expanding geometric tap ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.11 + 0.9;
        r.alpha -= 0.024;
        r.rotation += 0.02;

        if (r.alpha <= 0.01 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, r.alpha);
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.6;
        drawPolygon(r.x, r.y, r.radius, r.sides, r.rotation);
        ctx.restore();
      }

      // Draw trail & burst particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave);

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [motionPaused]);

  if (motionPaused) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[60]"
      aria-hidden="true"
    />
  );
}
