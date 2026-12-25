'use client';

import { useEffect, useRef } from 'react';

interface NeuralPoint {
  u: number;
  v: number;
  phase: number;
  speed: number;
  radius: number;
  purple: boolean;
}

function createPoints(count: number): NeuralPoint[] {
  const rand = (s: number) => {
    const x = Math.sin(s * 91.7 + 157.3) * 43758.5453;
    return x - Math.floor(x);
  };
  return Array.from({ length: count }, (_, i) => ({
    u: 0.08 + rand(i * 3 + 1) * 0.88,
    v: 0.14 + rand(i * 3 + 2) * 0.72,
    phase: rand(i * 3 + 3) * Math.PI * 2,
    speed: 0.18 + rand(i * 5 + 4) * 0.2,
    radius: 1.4 + rand(i * 7 + 5) * 1.1,
    purple: i % 4 === 0,
  }));
}

const NEURAL_POINTS = createPoints(28);

export function DisciplineBannerBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;
    let disposed = false;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, width, height);
      const steps = Math.max(72, Math.min(140, Math.floor(width / 10)));

      // Subtle flowing mathematical waves
      for (let w = 0; w < 4; w++) {
        ctx.beginPath();
        const yBase = height * (0.28 + w * 0.16);
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;
          const y =
            yBase +
            Math.sin(u * Math.PI * (2.2 + w * 0.4) + t * (0.22 - w * 0.03) + w * 1.1) *
              height *
              (0.085 + w * 0.012);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          w % 2 === 0 ? 'rgba(198, 177, 111, 0.17)' : 'rgba(138, 106, 174, 0.14)';
        ctx.lineWidth = w === 0 ? 0.95 : 0.7;
        ctx.stroke();
      }

      // Gently drifting neural nodes & delicate edges
      const pts = NEURAL_POINTS.map((p) => ({
        x: (p.u + Math.sin(t * p.speed + p.phase) * 0.025) * width,
        y: (p.v + Math.cos(t * p.speed * 0.85 + p.phase) * 0.045) * height,
        radius: p.radius,
        purple: p.purple,
      }));

      const maxDist = Math.min(width, height) * 0.38;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < maxDist) {
            const alpha = (1 - d / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle =
              pts[i].purple || pts[j].purple
                ? `rgba(138, 106, 174, ${alpha.toFixed(3)})`
                : `rgba(198, 177, 111, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.purple
          ? 'rgba(162, 128, 198, 0.34)'
          : 'rgba(198, 177, 111, 0.38)';
        ctx.fill();
      });
    };

    resize();
    draw(0);

    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (observer && canvas.parentElement) observer.observe(canvas.parentElement);
    window.addEventListener('resize', resize, { passive: true });

    if (!prefersReduced) {
      const start = performance.now();
      const loop = (now: number) => {
        if (disposed) return;
        draw((now - start) / 1000);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer?.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 68% 72% at 68% 45%, rgba(33, 23, 47, 0.72) 0%, rgba(14, 10, 22, 0.52) 55%, #08080A 90%)',
        }}
      />
      <canvas ref={canvasRef} className="relative block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(8,8,10,0.88) 0%, rgba(8,8,10,0.48) 46%, transparent 82%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{ background: 'linear-gradient(to top, #08080A 0%, transparent 100%)' }}
      />
    </div>
  );
}
