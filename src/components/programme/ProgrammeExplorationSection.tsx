import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { programmes } from '../../data/programmes';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { ExplorationCard } from '../cards/ExplorationCard';

gsap.registerPlugin(ScrollTrigger);

export function ProgrammeExplorationSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.exploration-card-wrapper');

      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0.28, y: 42, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 52%',
              scrub: 0.6,
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section
      ref={sectionRef}
      id="explore-programmes"
      aria-labelledby="explore-programmes-heading"
      className="relative border-t border-[#C6B16F]/15 py-24 md:py-36"
    >
      {/* Subtle dot-matrix grid & deep-purple section glow (Uemura Lab inspiration) */}
      <div
        aria-hidden="true"
        className="veliam-dot-grid pointer-events-none absolute inset-0 opacity-35 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[6%] top-1/4 h-[520px] w-[520px] rounded-full opacity-55 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #2C1F3E 0%, #21172F 42%, transparent 74%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] right-[12%] h-[340px] w-[340px] rounded-full opacity-20 blur-[120px]"
        style={{ background: 'radial-gradient(circle, #C6B16F 0%, transparent 72%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE — Fixed visually during the scrolling experience */}
          <div className="lg:sticky lg:top-32 lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
              Section 02 — Disciplines
            </p>

            <h2
              id="explore-programmes-heading"
              className="mt-5 font-display text-5xl font-light leading-[0.98] tracking-wide text-white sm:text-6xl xl:text-[68px]"
            >
              EXPLORE
              <br />
              THE
              <br />
              <span className="text-[#DDD0A0]">PROGRAMMES</span>
            </h2>

            <div className="veliam-divider my-8 max-w-[180px]" />

            <p className="max-w-md text-sm leading-relaxed text-[#AAA6B0] sm:text-base">
              Discover interconnected disciplines, structured courses and pathways designed to help
              you understand the world of knowledge.
            </p>

            <div className="mt-9">
              <Link
                to="/programmes"
                className="group inline-flex min-h-[46px] items-center gap-3 border border-[#C6B16F]/40 bg-[#C6B16F]/[0.05] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#C6B16F] transition-all duration-300 hover:border-[#C6B16F] hover:bg-[#C6B16F]/15 hover:text-white"
              >
                <span>View Full Directory</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            <div className="mt-14 hidden items-center gap-6 text-[10px] uppercase tracking-[0.22em] text-[#6F6B76] lg:flex">
              <span>{String(programmes.length).padStart(2, '0')} Disciplines</span>
              <span className="h-px w-8 bg-[#C6B16F]/30" />
              <span>29 Structured Courses</span>
            </div>
          </div>

          {/* RIGHT SIDE — Animated dark glass cards scrolling vertically */}
          <div className="space-y-6 lg:col-span-7 lg:space-y-8">
            {programmes.map((programme) => (
              <div key={programme.slug} className="exploration-card-wrapper">
                <ExplorationCard programme={programme} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
