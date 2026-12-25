import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { getProgrammeBySlug, programmes } from '@/data/programmes';
import { getCoursesByProgramme } from '@/data/courses';
import { DisciplineArt } from '@/components/media/DisciplineArt';

interface ProgrammePageProps {
  params: Promise<{ programmeSlug: string }>;
}

export async function generateStaticParams() {
  return programmes.map((p) => ({ programmeSlug: p.slug }));
}

export async function generateMetadata({ params }: ProgrammePageProps): Promise<Metadata> {
  const { programmeSlug } = await params;
  const programme = getProgrammeBySlug(programmeSlug);
  if (!programme) return { title: 'Programme Not Found — VELIAM' };
  return {
    title: `${programme.title} — VELIAM`,
    description: programme.description,
  };
}

export default async function ProgrammeDetailPage({ params }: ProgrammePageProps) {
  const { programmeSlug } = await params;
  const programme = getProgrammeBySlug(programmeSlug);
  if (!programme) notFound();

  const programmeCourses = getCoursesByProgramme(programme.slug);

  return (
    <div className="min-h-screen bg-[#08080A] pb-28 pt-24 lg:pt-28">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 pb-16 pt-8 sm:px-10 lg:px-14 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 hidden w-2/5 opacity-35 lg:block"
        >
          <DisciplineArt motif={programme.motif} className="h-full w-full" />
        </div>

        <div className="relative z-10 max-w-4xl">
          <Link
            href="/programmes"
            className="inline-flex items-center gap-2 text-sm text-[#AAA6B0] transition-colors hover:text-[#C6B16F]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Programmes</span>
          </Link>

          <h1 className="mt-10 font-display text-[clamp(3rem,6.5vw,5.6rem)] font-normal leading-[0.96] tracking-[-0.02em] text-white">
            {programme.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#AAA6B0]">
            {programme.description}
          </p>
        </div>
      </section>

      {/* Introduction & Outcomes */}
      <section className="grid grid-cols-1 gap-14 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:px-14">
        <div className="space-y-5 lg:col-span-7">
          {programme.disciplineIntro.map((paragraph, idx) => (
            <p key={idx} className="max-w-2xl text-base leading-[1.8] text-[#D2CFD7]">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="border-t border-[#C6B16F]/40 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:border-white/10 lg:pl-10 lg:pt-0">
          <h2 className="font-display text-2xl text-white">Learning outcomes</h2>
          <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#AAA6B0]">
            {programme.outcomes.map((outcome) => (
              <li key={outcome} className="flex items-start gap-3">
                <span className="mt-2 h-1 w-1 shrink-0 bg-[#C6B16F]" />
                <span>{outcome}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Courses Ledger */}
      <section className="px-6 pt-4 sm:px-10 lg:px-14">
        <div className="flex items-baseline justify-between border-b border-white/12 pb-5">
          <h2 className="font-display text-3xl text-white sm:text-4xl">Courses</h2>
          <span className="font-mono text-xs text-[#AAA6B0]">
            {programmeCourses.length} total
          </span>
        </div>

        <div className="divide-y divide-white/10 border-b border-white/10">
          {programmeCourses.map((course) => (
            <Link
              key={course.slug}
              href={`/programmes/${programme.slug}/${course.slug}`}
              className="group grid grid-cols-1 items-baseline gap-3 py-7 transition-colors hover:bg-[#21172F]/35 md:grid-cols-12 md:gap-8 md:px-4"
            >
              <span className="font-mono text-xs text-[#C6B16F] md:col-span-1">
                {course.index}
              </span>

              <h3 className="font-display text-2xl font-normal text-white transition-colors group-hover:text-[#C6B16F] sm:text-3xl md:col-span-4">
                {course.title}
              </h3>

              <p className="text-sm leading-relaxed text-[#AAA6B0] md:col-span-5">
                {course.subtitle}
              </p>

              <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                <span className="font-mono text-xs text-[#AAA6B0]">{course.level}</span>
                <ArrowUpRight className="h-4 w-4 text-[#AAA6B0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C6B16F]" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
