import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Course } from '@/types';

interface CourseCardProps {
  course: Course;
  moduleCount: number;
  basePath?: string;
}

export function CourseCard({ course, moduleCount, basePath }: CourseCardProps) {
  const href = basePath
    ? `${basePath}/${course.slug}`
    : `/programmes/${course.programmeSlug}/${course.slug}`;

  return (
    <Link
      href={href}
      className="veliam-glass group relative flex h-full flex-col justify-between overflow-hidden p-7 transition-all duration-500 ease-editorial hover:-translate-y-1 hover:border-[#C6B16F]/60 hover:bg-[#171124]/90"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6B16F]/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#C6B16F]">
            {course.index}
          </span>
          <span className="border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#D2CFD7]">
            {course.level}
          </span>
        </div>

        <h3 className="mt-6 font-display text-3xl font-normal tracking-wide text-white transition-colors duration-300 group-hover:text-[#E2D4A6]">
          {course.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#B6B2BC]">{course.subtitle}</p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.2em] text-[#AAA6B0]">
        <div className="flex items-center gap-3">
          <span>{course.durationLabel}</span>
          <span>·</span>
          <span>{moduleCount} Modules</span>
        </div>
        <span className="inline-flex items-center gap-1 text-[#C6B16F] transition-transform duration-300 group-hover:translate-x-0.5">
          Open
          <ArrowUpRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
