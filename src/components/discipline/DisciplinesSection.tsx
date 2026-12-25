'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { disciplines } from '@/data/disciplines';
import { DisciplineCard } from '@/components/cards/DisciplineCard';

export function DisciplinesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeCenter, setActiveCenter] = useState(1);
  const [progress, setProgress] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setPrefersReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < maxScroll - 8);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, el.scrollLeft / maxScroll)) : 0;
    setProgress(ratio);
    setActiveCenter(Math.round(ratio * (disciplines.length - 1)));
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: 344 * direction, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="disciplines"
      aria-labelledby="disciplines-heading"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-5xl px-6 text-center md:px-10">
        <h2
          id="disciplines-heading"
          className="font-sans text-4xl font-light leading-[1.08] tracking-[0.14em] text-white sm:text-5xl md:text-6xl"
        >
          DISCIPLINES
        </h2>
      </div>

      {/* Horizontal Card Showcase — preserves existing visual language */}
      <div className="relative mt-14 md:mt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-24 bg-gradient-to-r from-[#08080A] to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-24 bg-gradient-to-l from-[#08080A] to-transparent lg:block"
        />

        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="no-scrollbar flex snap-x snap-mandatory items-center gap-5 overflow-x-auto px-6 py-8 md:gap-6 md:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
        >
          {disciplines.map((discipline, index) => {
            const offset = index - activeCenter;
            const tiltDeg = prefersReduced ? 0 : Math.max(-12, Math.min(12, offset * 3.5));
            return (
              <motion.div
                key={discipline.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: Math.min(index, 5) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="shrink-0"
              >
                <DisciplineCard discipline={discipline} tiltDeg={tiltDeg} />
              </motion.div>
            );
          })}
          <div aria-hidden="true" className="w-4 shrink-0 md:w-10" />
        </div>
      </div>

      {/* Minimal controls & progress bar */}
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
        <div className="flex flex-1 items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#C6B16F]">01</span>
          <div className="relative h-px max-w-md flex-1 bg-white/15">
            <div
              className="h-full bg-[#C6B16F] transition-[width] duration-300 ease-out"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#AAA6B0]">
            {String(disciplines.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous disciplines"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6B16F]/35 text-white transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            aria-label="Next disciplines"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6B16F]/35 text-white transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
