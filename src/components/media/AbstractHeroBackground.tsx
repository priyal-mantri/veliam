'use client';

import { useEffect, useRef } from 'react';

const CYCLE_SECONDS = 26;
const OMEGA = (Math.PI * 2) / CYCLE_SECONDS;

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Seamless 26s continuous transformation cycle:
 *  - Phase A (0.00 - 0.18): Loose / unstructured state
 *  - Phase B (0.18 - 0.44): Convergence and alignment
 *  - Phase C (0.44 - 0.74): Organized DNA-helix & interconnected wave structure
 *  - Phase D (0.74 - 1.00): Gradual loosening back toward the initial state
 */
function computeOrder(cycleU: number): number {
  if (cycleU < 0.18) {
    return 0.08 + 0.06 * smoothstep(0.0, 0.18, cycleU);
  }
  if (cycleU < 0.44) {
    return lerp(0.14, 1.0, smoothstep(0.18, 0.44, cycleU));
  }
  if (cycleU < 0.74) {
    return 1.0 - 0.04 * Math.sin(((cycleU - 0.44) / 0.3) * Math.PI);
  }
  return lerp(1.0, 0.08, smoothstep(0.74, 1.0, cycleU));
}

interface NodeSeed {
  id: number;
  uBase: number;
  strand: 0 | 1 | 2;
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
  const primaryCount = 26;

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
        lag: (rand(idx + 3) - 0.5) * 0.09 + (u - 0.5) * 0.07,
        dxFreq: 1 + Math.floor(rand(idx + 11) * 2),
        dyFreq: 1 + Math.floor(rand(idx + 23) * 2),
        dxPhase: rand(idx + 31) * Math.PI * 2,
        dyPhase: rand(idx + 47) * Math.PI * 2,
        disorderX: 0.05 + rand(idx + 59) * 0.9,
        disorderY: 0.1 + rand(idx + 71) * 0.78,
        size: strand === 0 ? 2.1 : 1.85,
      });
    }
  }

  const auxCount = 18;
  for (let i = 0; i < auxCount; i++) {
    const idx = 200 + i;
    const u = (i + 0.5) / auxCount;
    seeds.push({
      id: idx,
      uBase: u,
      strand: 2,
      lag: (rand(idx + 7) - 0.5) * 0.12,
      dxFreq: 1 + Math.floor(rand(idx + 13) * 2),
      dyFreq: 1 + Math.floor(rand(idx + 29) * 2),
      dxPhase: rand(idx + 41) * Math.PI * 2,
      dyPhase: rand(idx + 53) * Math.PI * 2,
      disorderX: 0.04 + rand(idx + 67) * 0.92,
      disorderY: 0.08 + rand(idx + 79) * 0.82,
      size: 1.5,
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
      const x = lerp(-0.04, 1.04, u) * width;
      const centerSlopeY =
        height * (0.58 - u * 0.16) + Math.sin(u * Math.PI * 1.6 + theta) * height * 0.05;
      const env = 0.58 + 0.42 * Math.sin(u * Math.PI * 0.96 + 0.12);
      const helixAmp = height * 0.165 * env * lerp(0.55, 1.0, order);
      const freq = Math.PI * 3.8;
      const y = centerSlopeY + Math.sin(u * freq + theta * 2 + strandOffset) * helixAmp;
      const depth = Math.cos(u * freq + theta * 2 + strandOffset);
      return { x, y, depth };
    };

    const drawFrame = (timeSec: number, forcedOrder?: number) => {
      ctx.clearRect(0, 0, width, height);

      const cycleU = (((timeSec % CYCLE_SECONDS) + CYCLE_SECONDS) % CYCLE_SECONDS) / CYCLE_SECONDS;
      const globalOrder = forcedOrder ?? computeOrder(cycleU);
      const theta = timeSec * OMEGA;
      const steps = Math.max(96, Math.min(180, Math.floor(width / 8)));

      // 1. Companion harmonic filaments (subtle muted-purple & antique-gold layering)
      const filamentCount = 6;
      for (let f = 0; f < filamentCount; f++) {
        const fNorm = f / (filamentCount - 1);
        const spread = (fNorm - 0.5) * 2;
        const isPurple = f === 1 || f === 4;
        const isGold = f === 2 || f === 3;

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = lerp(-0.03, 1.03, u) * width;

          const baseOrderedY =
            height * (0.58 - u * 0.16) +
            Math.sin(u * Math.PI * 1.6 + theta) * height * 0.05 +
            Math.sin(u * Math.PI * (2.7 + f * 0.32) + theta * 2 + spread * 0.95) *
              height *
              (0.085 + f * 0.014) +
            spread * height * 0.05;

          const disorderY =
            height * (0.16 + fNorm * 0.68) +
            Math.sin(u * Math.PI * (1.8 + f * 0.65) - theta * (1 + (f % 2)) + f * 1.7) *
              height *
              0.12 +
            Math.cos(u * Math.PI * 0.9 + theta + f * 2.1) * height * 0.06;

          const y = lerp(disorderY, baseOrderedY, globalOrder);
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        if (isPurple) {
          const alpha = lerp(0.11, 0.21, globalOrder);
          ctx.strokeStyle = `rgba(116, 86, 156, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
        } else if (isGold) {
          const alpha = lerp(0.12, 0.22, globalOrder);
          ctx.strokeStyle = `rgba(198, 177, 111, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.85;
        } else {
          const alpha = lerp(0.08, 0.14, globalOrder);
          ctx.strokeStyle = `rgba(155, 148, 168, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.65;
        }
        ctx.stroke();
      }

      // 2. Primary DNA double-helix-inspired braided strands (clear antique gold + muted purple partner)
      const strandAlphaBase = lerp(0.16, 0.32, globalOrder);
      [0, Math.PI].forEach((offset, sIdx) => {
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const pt = evalHelixPoint(u, offset, theta, globalOrder);
          const wander =
            (1 - globalOrder) *
            Math.sin(u * Math.PI * (2.9 + sIdx * 1.1) - theta * 2 + sIdx * 2.2) *
            height *
            0.13;
          const y = pt.y + wander;

          if (s === 0) ctx.moveTo(pt.x, y);
          else ctx.lineTo(pt.x, y);
        }

        ctx.strokeStyle =
          sIdx === 0
            ? `rgba(198, 177, 111, ${strandAlphaBase.toFixed(3)})`
            : `rgba(148, 118, 178, ${(strandAlphaBase * 0.78).toFixed(3)})`;
        ctx.lineWidth = sIdx === 0 ? 1.15 : 0.95;
        ctx.stroke();
      });

      // 3. Interpolated node positions
      const computedNodes = NODE_SEEDS.map((seed) => {
        const localCycleU = (((cycleU - seed.lag) % 1) + 1) % 1;
        const localOrder = forcedOrder ?? computeOrder(localCycleU);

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
          oX = lerp(0.05, 0.95, seed.uBase) * width;
          oY =
            height * (0.58 - seed.uBase * 0.16) +
            Math.sin(seed.uBase * Math.PI * 2.2 + theta + 0.9) * height * 0.17;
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

      // 4. Delicate DNA-like base-pair rungs connecting paired strands
      const primaryCount = 26;
      for (let i = 0; i < primaryCount; i++) {
        const a = computedNodes[i * 2];
        const b = computedNodes[i * 2 + 1];
        const pairOrder = Math.min(a.localOrder, b.localOrder);
        if (pairOrder < 0.18) continue;

        const rungAlpha = smoothstep(0.18, 0.88, pairOrder) * 0.23;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle =
          i % 4 === 0
            ? `rgba(138, 106, 174, ${(rungAlpha * 0.9).toFixed(3)})`
            : `rgba(198, 177, 111, ${rungAlpha.toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // 5. Interconnected neural-network chords between neighboring nodes
      const maxDist = Math.min(width, height) * lerp(0.15, 0.23, globalOrder);
      for (let i = 0; i < computedNodes.length; i++) {
        const a = computedNodes[i];
        for (let j = i + 1; j < computedNodes.length; j++) {
          const b = computedNodes[j];
          if (
            a.seed.strand < 2 &&
            b.seed.strand < 2 &&
            Math.abs(a.seed.uBase - b.seed.uBase) < 0.001
          ) {
            continue;
          }
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const proximity = 1 - dist / maxDist;
            const isGoldEdge = a.seed.strand !== 2 && b.seed.strand !== 2 && globalOrder > 0.42;
            const alpha = proximity * lerp(0.09, 0.18, globalOrder);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = isGoldEdge
              ? `rgba(198, 177, 111, ${alpha.toFixed(3)})`
              : `rgba(128, 102, 160, ${(alpha * 0.85).toFixed(3)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // 6. Delicate antique-gold nodes with subtle purple accent nodes (no neon glow)
      for (let i = 0; i < computedNodes.length; i++) {
        const n = computedNodes[i];
        const depthFactor = 0.82 + (n.depth * 0.5 + 0.5) * 0.36;
        const radius = n.seed.size * depthFactor;
        const isPurpleNode = n.seed.strand === 1 && n.seed.id % 6 === 1;
        const alpha =
          n.seed.strand === 2
            ? lerp(0.22, 0.34, n.localOrder)
            : lerp(0.28, 0.48, n.localOrder) * (0.78 + (n.depth * 0.5 + 0.5) * 0.22);

        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = isPurpleNode
          ? `rgba(162, 128, 198, ${alpha.toFixed(3)})`
          : `rgba(198, 177, 111, ${alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    resize();
    drawFrame(prefersReduced ? CYCLE_SECONDS * 0.58 : 0, prefersReduced ? 0.92 : undefined);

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
      {/* Dark purple-black atmospheric gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 72% 60% at 50% 42%, rgba(33, 23, 47, 0.78) 0%, rgba(16, 11, 24, 0.48) 52%, #08080A 86%)',
        }}
      />

      <canvas ref={canvasRef} className="relative block h-full w-full" />

      {/* Centered soft contrast scrim so the heading & tagline remain dominant */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 38% at 50% 50%, rgba(8, 8, 10, 0.56) 0%, rgba(8, 8, 10, 0.16) 62%, transparent 88%)',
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
