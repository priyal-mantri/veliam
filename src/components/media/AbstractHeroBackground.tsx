'use client';

import { useEffect, useRef } from 'react';

const CYCLE_SECONDS = 28;
const OMEGA = (Math.PI * 2) / CYCLE_SECONDS;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Computes the continuous organization parameter [0..1] over a seamless 28s loop:
 *  - Phase A (0.00 - 0.20): Disorder
 *  - Phase B (0.20 - 0.46): Alignment
 *  - Phase C (0.46 - 0.72): Organization
 *  - Phase D (0.72 - 1.00): Dissolution
 */
function computeOrder(cycleU: number): number {
  if (cycleU < 0.2) {
    return 0.04 + 0.06 * smoothstep(0.0, 0.2, cycleU);
  }
  if (cycleU < 0.46) {
    return lerp(0.1, 1.0, smoothstep(0.2, 0.46, cycleU));
  }
  if (cycleU < 0.72) {
    return 1.0 - 0.04 * Math.sin(((cycleU - 0.46) / 0.26) * Math.PI);
  }
  return lerp(1.0, 0.04, smoothstep(0.72, 1.0, cycleU));
}

interface NodeSeed {
  id: number;
  uBase: number;
  strand: 0 | 1 | 2; // 0 & 1 = primary helix strands, 2 = auxiliary field nodes
  lag: number;
  dxFreq: number;
  dyFreq: number;
  dxPhase: number;
  dyPhase: number;
  disorderX: number;
  disorderY: number;
  size: number;
}

function createSeeds(): NodeSeed[] {
  const seeds: NodeSeed[] = [];
  const primaryCount = 24;

  // Deterministic pseudo-random helper so SSR/hydration and frames stay stable
  const rand = (seed: number) => {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  };

  for (let i = 0; i < primaryCount; i++) {
    const u = i / (primaryCount - 1);
    for (let strand = 0 as 0 | 1; strand < 2; strand = (strand + 1) as 0 | 1) {
      const idx = i * 2 + strand;
      seeds.push({
        id: idx,
        uBase: u,
        strand,
        lag: (rand(idx + 3) - 0.5) * 0.1 + (u - 0.5) * 0.08,
        dxFreq: 1 + Math.floor(rand(idx + 11) * 2),
        dyFreq: 1 + Math.floor(rand(idx + 23) * 2),
        dxPhase: rand(idx + 31) * Math.PI * 2,
        dyPhase: rand(idx + 47) * Math.PI * 2,
        disorderX: 0.05 + rand(idx + 59) * 0.9,
        disorderY: 0.1 + rand(idx + 71) * 0.72,
        size: strand === 0 ? 1.85 : 1.65,
      });
    }
  }

  // Auxiliary delicate field nodes that weave through the wave system
  const auxCount = 16;
  for (let i = 0; i < auxCount; i++) {
    const idx = 200 + i;
    const u = (i + 0.5) / auxCount;
    seeds.push({
      id: idx,
      uBase: u,
      strand: 2,
      lag: (rand(idx + 7) - 0.5) * 0.14,
      dxFreq: 1 + Math.floor(rand(idx + 13) * 2),
      dyFreq: 1 + Math.floor(rand(idx + 29) * 2),
      dxPhase: rand(idx + 41) * Math.PI * 2,
      dyPhase: rand(idx + 53) * Math.PI * 2,
      disorderX: 0.04 + rand(idx + 67) * 0.92,
      disorderY: 0.08 + rand(idx + 79) * 0.78,
      size: 1.35,
    });
  }

  return seeds;
}

const NODE_SEEDS = createSeeds();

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

    const evalHelixPoint = (
      u: number,
      strandOffset: number,
      theta: number,
      order: number,
    ) => {
      // Gentle asymmetric diagonal drift across the hero so the structure feels organic
      const x = lerp(-0.04, 1.04, u) * width;
      const centerSlopeY = height * (0.56 - u * 0.24) + Math.sin(u * Math.PI * 1.4 + theta) * height * 0.055;
      const env = 0.55 + 0.45 * Math.sin(u * Math.PI * 0.95 + 0.15);
      const helixAmp = height * 0.145 * env * lerp(0.55, 1.0, order);
      const freq = Math.PI * 3.6;
      const y = centerSlopeY + Math.sin(u * freq + theta * 2 + strandOffset) * helixAmp;
      const depth = Math.cos(u * freq + theta * 2 + strandOffset); // [-1..1] pseudo-depth
      return { x, y, depth };
    };

    const drawFrame = (timeSec: number, forcedOrder?: number) => {
      ctx.clearRect(0, 0, width, height);

      const cycleU = ((timeSec % CYCLE_SECONDS) + CYCLE_SECONDS) % CYCLE_SECONDS / CYCLE_SECONDS;
      const globalOrder = forcedOrder ?? computeOrder(cycleU);
      const theta = timeSec * OMEGA;
      const steps = Math.max(88, Math.min(168, Math.floor(width / 9)));

      // 1. Companion wave filaments (transition from divergent charcoal lines to aligned harmonics)
      const filamentCount = 5;
      for (let f = 0; f < filamentCount; f++) {
        const fNorm = f / (filamentCount - 1);
        const spread = (fNorm - 0.5) * 2;
        const isGoldHint = f === 2;

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = lerp(-0.03, 1.03, u) * width;

          const baseOrderedY =
            height * (0.56 - u * 0.24) +
            Math.sin(u * Math.PI * 1.4 + theta) * height * 0.055 +
            Math.sin(u * Math.PI * (2.6 + f * 0.35) + theta * 2 + spread * 0.9) *
              height *
              (0.08 + f * 0.015) +
            spread * height * 0.045;

          const disorderY =
            height * (0.18 + fNorm * 0.62) +
            Math.sin(u * Math.PI * (1.8 + f * 0.7) - theta * (1 + (f % 2)) + f * 1.7) *
              height *
              0.12 +
            Math.cos(u * Math.PI * 0.9 + theta + f * 2.1) * height * 0.06;

          const y = lerp(disorderY, baseOrderedY, globalOrder);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const alpha = isGoldHint
          ? lerp(0.075, 0.135, globalOrder)
          : lerp(0.065, 0.105, globalOrder);
        ctx.strokeStyle = isGoldHint
          ? `rgba(143, 128, 85, ${alpha.toFixed(3)})`
          : `rgba(138, 134, 144, ${alpha.toFixed(3)})`;
        ctx.lineWidth = isGoldHint ? 0.85 : 0.65;
        ctx.stroke();
      }

      // 2. Primary double-helix-inspired braided wave strands (fade into clarity during Alignment/Organization)
      const strandAlphaBase = lerp(0.07, 0.185, globalOrder);
      [0, Math.PI].forEach((offset, sIdx) => {
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const pt = evalHelixPoint(u, offset, theta, globalOrder);
          const wander =
            (1 - globalOrder) *
            Math.sin(u * Math.PI * (2.9 + sIdx * 1.1) - theta * 2 + sIdx * 2.2) *
            height *
            0.14;
          const y = pt.y + wander;

          if (s === 0) ctx.moveTo(pt.x, y);
          else ctx.lineTo(pt.x, y);
        }

        ctx.strokeStyle =
          sIdx === 0
            ? `rgba(143, 128, 85, ${strandAlphaBase.toFixed(3)})`
            : `rgba(143, 128, 85, ${(strandAlphaBase * 0.78).toFixed(3)})`;
        ctx.lineWidth = sIdx === 0 ? 1.05 : 0.85;
        ctx.stroke();
      });

      // 3. Compute interpolated positions for all nodes
      const computedNodes = NODE_SEEDS.map((seed) => {
        const localCycleU = ((cycleU - seed.lag) % 1 + 1) % 1;
        const localOrder = forcedOrder ?? computeOrder(localCycleU);

        // Irregular organic drift in disorder state
        const dX =
          (seed.disorderX + Math.sin(theta * seed.dxFreq + seed.dxPhase) * 0.065) * width;
        const dY =
          (seed.disorderY + Math.cos(theta * seed.dyFreq + seed.dyPhase) * 0.075) * height;

        let oX = dX;
        let oY = dY;
        let depth = 0;

        if (seed.strand === 0 || seed.strand === 1) {
          const offset = seed.strand === 0 ? 0 : Math.PI;
          const pt = evalHelixPoint(seed.uBase, offset, theta, localOrder);
          oX = pt.x;
          oY = pt.y;
          depth = pt.depth;
        } else {
          // Auxiliary nodes align along a subtle third harmonic envelope
          oX = lerp(0.06, 0.94, seed.uBase) * width;
          oY =
            height * (0.56 - seed.uBase * 0.24) +
            Math.sin(seed.uBase * Math.PI * 2.2 + theta + 0.9) * height * 0.16;
          depth = Math.cos(seed.uBase * Math.PI * 2.2 + theta);
        }

        return {
          seed,
          x: lerp(dX, oX, localOrder),
          y: lerp(dY, oY, localOrder),
          localOrder,
          depth,
        };
      });

      // 4. DNA-like base-pair rungs connecting paired primary nodes during alignment & organization
      const primaryCount = 24;
      for (let i = 0; i < primaryCount; i++) {
        const a = computedNodes[i * 2];
        const b = computedNodes[i * 2 + 1];
        const pairOrder = Math.min(a.localOrder, b.localOrder);
        if (pairOrder < 0.18) continue;

        const rungAlpha = smoothstep(0.18, 0.88, pairOrder) * 0.14;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(143, 128, 85, ${rungAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.65;
        ctx.stroke();
      }

      // 5. Neural-network-style nearest-neighbor connections (subtle & evolving)
      const maxDist = Math.min(width, height) * lerp(0.15, 0.23, globalOrder);
      for (let i = 0; i < computedNodes.length; i++) {
        const a = computedNodes[i];
        for (let j = i + 1; j < computedNodes.length; j++) {
          const b = computedNodes[j];
          // Skip exact helix pair already rendered above
          if (a.seed.strand < 2 && b.seed.strand < 2 && Math.abs(a.seed.uBase - b.seed.uBase) < 0.001) {
            continue;
          }
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const proximity = 1 - dist / maxDist;
            const isGoldEdge =
              a.seed.strand !== 2 && b.seed.strand !== 2 && globalOrder > 0.45;
            const alpha = proximity * lerp(0.06, 0.125, globalOrder);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isGoldEdge
              ? `rgba(143, 128, 85, ${alpha.toFixed(3)})`
              : `rgba(138, 134, 144, ${(alpha * 0.85).toFixed(3)})`;
            ctx.lineWidth = 0.55;
            ctx.stroke();
          }
        }
      }

      // 6. Delicate muted-gold nodes (no heavy glow, subtle depth sizing)
      for (let i = 0; i < computedNodes.length; i++) {
        const n = computedNodes[i];
        const depthFactor = 0.8 + (n.depth * 0.5 + 0.5) * 0.35;
        const radius = n.seed.size * depthFactor;
        const alpha =
          n.seed.strand === 2
            ? lerp(0.14, 0.22, n.localOrder)
            : lerp(0.18, 0.31, n.localOrder) * (0.75 + (n.depth * 0.5 + 0.5) * 0.25);

        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(179, 161, 107, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    resize();
    drawFrame(prefersReduced ? CYCLE_SECONDS * 0.56 : 0, prefersReduced ? 0.9 : undefined);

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
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[#08080A]">
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Subtle dark protective scrim keeping the bottom-left headline dominant */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 58% 52% at 14% 88%, rgba(8,8,10,0.8) 0%, rgba(8,8,10,0.28) 54%, transparent 82%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24"
        style={{
          background: 'linear-gradient(to top, #08080A 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
