'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { programmes } from '@/data/programmes';
import { FeaturedProgrammeCard } from '@/components/cards/FeaturedProgrammeCard';

export function FeaturedProgrammesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [activeCenter, setActiveCenter] = useState(2);
  const [progress, setProgress] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const featured = programmes.filter((p) => p.featured);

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
    setActiveCenter(Math.round(ratio * (featured.length - 1)));
  }, [featured.length]);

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
      id="featured-programmes"
      aria-labelledby="featured-programmes-heading"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Centered headline matching the original design */}
      <div className="mx-auto max-w-5xl px-6 text-center md:px-10">
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6B16F]">
          Featured Programmes
        </p>
        <h2
          id="featured-programmes-heading"
          className="mt-5 font-sans text-4xl font-light leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[68px]"
        >
          We <span className="font-display text-[1.12em] italic text-[#C6B16F]">structure</span> and{' '}
          <span className="font-display text-[1.12em] italic text-[#C6B16F]">illuminate</span>
          <br />
          enduring disciplines
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#B6B2BC] sm:text-base">
          Six curated academic tracks designed like a living university collection. Swipe, scroll, or
          select any card to enter its programme.
        </p>
      </div>

      {/* Curved 3D Perspective Ribbon Showcase */}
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
          {featured.map((programme, index) => {
            const offset = index - activeCenter;
            const tiltDeg = prefersReduced ? 0 : Math.max(-14, Math.min(14, offset * 5.5));
            return (
              <motion.div
                key={programme.slug}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="shrink-0"
              >
                <FeaturedProgrammeCard programme={programme} index={index} tiltDeg={tiltDeg} />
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
              style={{ width: `${Math.max(14, progress * 100)}%` }}
            />
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#AAA6B0]">
            {String(featured.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canScrollLeft}
            aria-label="Previous programmes"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6B16F]/35 text-white transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canScrollRight}
            aria-label="Next programmes"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6B16F]/35 text-white transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
