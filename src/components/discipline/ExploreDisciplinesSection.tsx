import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { disciplines } from '@/data/disciplines';
import { DisciplineArt } from '@/components/media/DisciplineArt';

export function ExploreDisciplinesSection() {
  return (
    <section
      id="disciplines"
      aria-labelledby="explore-disciplines-heading"
      className="relative py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT SIDE — Fixed / Sticky on desktop */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <h2
              id="explore-disciplines-heading"
              className="font-display text-4xl font-normal leading-[1.06] tracking-wide text-white sm:text-5xl md:text-6xl"
            >
              Explore the Programmes.
            </h2>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#C2BEC8] sm:text-base">
              Discover interconnected disciplines, structured courses and pathways designed to help
              you understand the world of knowledge.
            </p>

            <div className="mt-9">
              <Link
                href="/disciplines"
                className="group inline-flex min-h-[46px] items-center gap-3 border border-[#C6B16F]/45 bg-[#C6B16F]/[0.06] px-6 py-3 text-sm text-[#E2D4A6] transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/15 hover:text-white"
              >
                <span>View Full Directory</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE — Independently scrollable on desktop, natural scroll on mobile */}
          <div className="lg:col-span-7 lg:max-h-[76vh] lg:overflow-y-auto lg:pr-3">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {disciplines.map((discipline) => (
                <Link
                  key={discipline.slug}
                  href={`/disciplines/${discipline.slug}`}
                  className="veliam-glass group relative flex min-h-[210px] flex-col justify-between overflow-hidden rounded-lg p-6 transition-all duration-300 ease-editorial hover:border-[#C6B16F]/60 hover:bg-[#191224]/90"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-6 -top-4 h-36 w-44 opacity-25 transition-opacity duration-500 group-hover:opacity-50"
                  >
                    <DisciplineArt motif={discipline.motif} className="h-full w-full" />
                  </div>

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="font-mono text-xs text-[#C6B16F]">{discipline.number}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#AAA6B0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C6B16F]" />
                  </div>

                  <div className="relative z-10 mt-8">
                    <h3 className="font-display text-2xl font-normal leading-snug text-white transition-colors group-hover:text-[#E2D4A6]">
                      {discipline.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#C2BEC8]">
                      {discipline.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
