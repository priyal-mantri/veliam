'use client';

import { useEffect, useRef } from 'react';

interface OrbitConfig {
  cxRatio: number;
  cyRatio: number;
  rxRatio: number;
  ryRatio: number;
  rotation: number;
  rotSpeed: number;
  breathSpeed: number;
  breathAmount: number;
  phase: number;
  color: string;
  alpha: number;
  nodes: { speed: number; offset: number; size: number; alpha: number }[];
}

const ORBITS: OrbitConfig[] = [
  {
    cxRatio: 0.68,
    cyRatio: 0.42,
    rxRatio: 0.28,
    ryRatio: 0.14,
    rotation: -0.26,
    rotSpeed: 0.018,
    breathSpeed: 0.14,
    breathAmount: 0.04,
    phase: 0.4,
    color: '198, 177, 111', // antique gold
    alpha: 0.11,
    nodes: [
      { speed: 0.09, offset: 0.3, size: 1.8, alpha: 0.2 },
      { speed: 0.09, offset: 3.45, size: 1.4, alpha: 0.14 },
    ],
  },
  {
    cxRatio: 0.68,
    cyRatio: 0.42,
    rxRatio: 0.21,
    ryRatio: 0.29,
    rotation: 0.48,
    rotSpeed: -0.012,
    breathSpeed: 0.11,
    breathAmount: 0.035,
    phase: 1.8,
    color: '170, 166, 176', // muted charcoal grey
    alpha: 0.09,
    nodes: [{ speed: -0.07, offset: 1.1, size: 1.6, alpha: 0.18 }],
  },
  {
    cxRatio: 0.56,
    cyRatio: 0.48,
    rxRatio: 0.36,
    ryRatio: 0.11,
    rotation: 0.14,
    rotSpeed: 0.009,
    breathSpeed: 0.09,
    breathAmount: 0.03,
    phase: 2.9,
    color: '170, 166, 176',
    alpha: 0.06,
    nodes: [{ speed: 0.05, offset: 2.2, size: 1.5, alpha: 0.14 }],
  },
  {
    cxRatio: 0.74,
    cyRatio: 0.38,
    rxRatio: 0.13,
    ryRatio: 0.13,
    rotation: 0,
    rotSpeed: 0.005,
    breathSpeed: 0.16,
    breathAmount: 0.05,
    phase: 0.9,
    color: '198, 177, 111',
    alpha: 0.07,
    nodes: [{ speed: 0.11, offset: 4.1, size: 1.7, alpha: 0.21 }],
  },
];

export function AbstractHeroBackground() {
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

    const drawFrame = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);
      const t = timeSec;
      const steps = Math.max(96, Math.min(180, Math.floor(width / 8)));
      const minDim = Math.min(width, height);

      // 1. Subtle parallel harmonic lines with gentle phase variation
      const parallelCount = 9;
      for (let i = 0; i < parallelCount; i++) {
        const norm = i / (parallelCount - 1);
        const baseY = height * (0.16 + norm * 0.64);
        const isAccent = i === 3 || i === 6;
        const alpha = isAccent ? 0.095 : 0.055 + (1 - Math.abs(norm - 0.5) * 2) * 0.03;

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;
          const envelope = Math.sin(u * Math.PI);
          const wave =
            Math.sin(u * Math.PI * 2.4 + t * 0.16 + i * 0.42) * (16 + i * 1.4) +
            Math.cos(u * Math.PI * 1.3 - t * 0.11 + i * 0.28) * 10;
          const y = baseY + wave * envelope;

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = isAccent
          ? `rgba(198, 177, 111, ${alpha})`
          : `rgba(170, 166, 176, ${alpha})`;
        ctx.lineWidth = isAccent ? 0.9 : 0.65;
        ctx.stroke();
      }

      // 2. Delicate flowing primary mathematical curves + travelling nodes
      const primaryCurves = [
        { amp: 0.085, freq: 1.9, speed: 0.14, yBase: 0.36, color: '198, 177, 111', alpha: 0.135, width: 1.0 },
        { amp: 0.065, freq: 2.6, speed: -0.11, yBase: 0.46, color: '170, 166, 176', alpha: 0.115, width: 0.85 },
        { amp: 0.05, freq: 3.1, speed: 0.09, yBase: 0.54, color: '198, 177, 111', alpha: 0.075, width: 0.75 },
      ];

      primaryCurves.forEach((curve, idx) => {
        ctx.beginPath();
        const evalY = (u: number) =>
          height * curve.yBase +
          Math.sin(u * Math.PI * curve.freq + t * curve.speed + idx * 1.2) * (height * curve.amp) +
          Math.sin(u * Math.PI * 1.2 - t * 0.08 + idx) * (height * 0.025);

        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;
          const y = evalY(u);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = `rgba(${curve.color}, ${curve.alpha})`;
        ctx.lineWidth = curve.width;
        ctx.stroke();

        // Single slow node travelling along each primary curve
        const nodeU = ((t * (0.018 + idx * 0.004) + idx * 0.33) % 1 + 1) % 1;
        const nx = nodeU * width;
        const ny = evalY(nodeU);
        const fade = Math.sin(nodeU * Math.PI);
        ctx.beginPath();
        ctx.arc(nx, ny, 1.9, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(198, 177, 111, ${(0.2 * fade).toFixed(3)})`;
        ctx.fill();
      });

      // 3. Slowly breathing elliptical / orbital line structures with nodes
      const orbitNodes: { x: number; y: number }[] = [];

      ORBITS.forEach((orbit) => {
        const cx = width * orbit.cxRatio;
        const cy = height * orbit.cyRatio;
        const breath = 1 + Math.sin(t * orbit.breathSpeed + orbit.phase) * orbit.breathAmount;
        const rx = Math.max(width * orbit.rxRatio, minDim * orbit.rxRatio * 1.2) * breath;
        const ry = minDim * orbit.ryRatio * 1.35 * breath;
        const rot = orbit.rotation + Math.sin(t * orbit.rotSpeed + orbit.phase) * 0.18;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rot);

        ctx.beginPath();
        ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${orbit.color}, ${orbit.alpha})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();

        orbit.nodes.forEach((n) => {
          const angle = t * n.speed + n.offset;
          const lx = Math.cos(angle) * rx;
          const ly = Math.sin(angle) * ry;

          ctx.beginPath();
          ctx.arc(lx, ly, n.size, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(198, 177, 111, ${n.alpha})`;
          ctx.fill();

          const wx = cx + lx * Math.cos(rot) - ly * Math.sin(rot);
          const wy = cy + lx * Math.sin(rot) + ly * Math.cos(rot);
          orbitNodes.push({ x: wx, y: wy });
        });

        ctx.restore();
      });

      // 4. Delicate connecting chord between nearby orbital nodes
      for (let i = 0; i < orbitNodes.length; i++) {
        for (let j = i + 1; j < orbitNodes.length; j++) {
          const dx = orbitNodes[i].x - orbitNodes[j].x;
          const dy = orbitNodes[i].y - orbitNodes[j].y;
          const dist = Math.hypot(dx, dy);
          const maxDist = minDim * 0.42;
          if (dist < maxDist) {
            const strength = 1 - dist / maxDist;
            ctx.beginPath();
            ctx.moveTo(orbitNodes[i].x, orbitNodes[i].y);
            ctx.lineTo(orbitNodes[j].x, orbitNodes[j].y);
            ctx.strokeStyle = `rgba(198, 177, 111, ${(strength * 0.085).toFixed(3)})`;
            ctx.lineWidth = 0.55;
            ctx.stroke();
          }
        }
      }
    };

    resize();
    drawFrame(0);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(resize) : null;
    if (resizeObserver && canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }
    window.addEventListener('resize', resize, { passive: true });

    if (!prefersReduced) {
      const start = performance.now();
      const loop = (now: number) => {
        if (disposed) return;
        drawFrame((now - start) / 1000);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle dark protective scrim so the bottom-left headline stays dominant */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 55% at 14% 88%, rgba(8,8,10,0.82) 0%, rgba(8,8,10,0.35) 52%, transparent 80%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-28"
        style={{
          background: 'linear-gradient(to top, #08080A 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
