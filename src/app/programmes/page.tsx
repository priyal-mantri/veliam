import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { programmes } from '@/data/programmes';
import { getCoursesByProgramme } from '@/data/courses';

export const metadata: Metadata = {
  title: 'Programmes — VELIAM',
  description: 'Explore academic programmes across artificial intelligence, mathematics, computer science, bioinformatics, computational biology, and data science.',
};

export default function ProgrammesPage() {
  return (
    <div className="min-h-screen bg-[#08080A] px-6 pb-24 pt-28 sm:px-10 lg:px-14 lg:pt-32">
      <header className="max-w-3xl pb-16">
        <h1 className="font-display text-[clamp(3rem,6vw,5.2rem)] font-normal leading-[0.98] tracking-[-0.02em] text-white">
          Programmes
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-[#AAA6B0]">
          Disciplines organized into sequenced courses and concise module structures.
        </p>
      </header>

      <div className="divide-y divide-white/12 border-y border-white/12">
        {programmes.map((programme, idx) => {
          const count = getCoursesByProgramme(programme.slug).length;
          return (
            <Link
              key={programme.slug}
              href={`/programmes/${programme.slug}`}
              className="group grid grid-cols-1 items-baseline gap-4 py-8 transition-colors hover:bg-[#21172F]/35 md:grid-cols-12 md:gap-8 md:px-4"
            >
              <span className="font-mono text-xs text-[#C6B16F] md:col-span-1">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <h2 className="font-display text-3xl font-normal text-white transition-colors group-hover:text-[#C6B16F] sm:text-4xl md:col-span-4">
                {programme.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#AAA6B0] md:col-span-5">
                {programme.tagline}
              </p>

              <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                <span className="font-mono text-xs text-[#AAA6B0]">
                  {count} {count === 1 ? 'course' : 'courses'}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#AAA6B0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C6B16F]" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
