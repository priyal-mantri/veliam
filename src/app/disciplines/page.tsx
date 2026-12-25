import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { disciplines } from '@/data/disciplines';

export const metadata: Metadata = {
  title: 'Disciplines — VELIAM',
  description: 'Explore the 14 academic disciplines of Veliam.',
};

export default function DisciplinesPage() {
  return (
    <div className="min-h-screen bg-[#08080A] px-6 pb-24 pt-28 sm:px-10 lg:px-14 lg:pt-32">
      <header className="max-w-3xl pb-16">
        <h1 className="font-sans text-4xl font-light tracking-[0.14em] text-white sm:text-5xl md:text-6xl">
          DISCIPLINES
        </h1>
      </header>

      <div className="divide-y divide-white/12 border-y border-white/12">
        {disciplines.map((discipline) => (
          <Link
            key={discipline.slug}
            href={`/disciplines/${discipline.slug}`}
            className="group grid grid-cols-1 items-baseline gap-4 py-7 transition-colors hover:bg-[#21172F]/35 md:grid-cols-12 md:gap-8 md:px-4"
          >
            <span className="font-mono text-xs text-[#C6B16F] md:col-span-1">
              {discipline.number}
            </span>

            <h2 className="font-display text-2xl font-normal text-white transition-colors group-hover:text-[#E2D4A6] sm:text-3xl md:col-span-6">
              {discipline.title}
            </h2>

            <p className="text-sm leading-relaxed text-[#C2BEC8] md:col-span-4">
              {discipline.description}
            </p>

            <div className="flex items-center justify-end md:col-span-1">
              <ArrowUpRight className="h-4 w-4 text-[#AAA6B0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C6B16F]" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
