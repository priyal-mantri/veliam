import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { disciplines } from '@/data/disciplines';
import { DisciplineArt } from '@/components/media/DisciplineArt';

export const metadata: Metadata = {
  title: 'Disciplines Directory — VELIAM',
  description: 'Explore all 14 academic disciplines of Veliam.',
};

export default function DisciplinesPage() {
  return (
    <div className="min-h-screen bg-[#08080A] px-6 pb-24 pt-28 sm:px-10 lg:px-14 lg:pt-32">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl pb-14">
          <h1 className="font-display text-4xl font-normal tracking-wide text-white sm:text-5xl md:text-6xl">
            Disciplines Directory
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#C2BEC8] sm:text-base">
            All 14 academic disciplines across the Veliam university structure.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {disciplines.map((discipline) => (
            <Link
              key={discipline.slug}
              href={`/disciplines/${discipline.slug}`}
              className="veliam-glass group relative flex min-h-[220px] flex-col justify-between overflow-hidden rounded-lg p-7 transition-all duration-300 ease-editorial hover:border-[#C6B16F]/60 hover:bg-[#191224]/90"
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

              <div className="relative z-10 mt-10">
                <h2 className="font-display text-2xl font-normal leading-snug text-white transition-colors group-hover:text-[#E2D4A6] sm:text-[26px]">
                  {discipline.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#C2BEC8]">
                  {discipline.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
