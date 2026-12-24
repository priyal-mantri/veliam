import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Course } from '../../types';

interface CourseCardProps {
  course: Course;
  moduleCount: number;
}

export function CourseCard({ course, moduleCount }: CourseCardProps) {
  return (
    <Link
      to={`/programmes/${course.programmeSlug}/${course.slug}`}
      className="veliam-glass group relative flex h-full flex-col justify-between overflow-hidden p-7 transition-all duration-500 ease-editorial hover:-translate-y-1 hover:border-[#C6B16F]/55 hover:bg-[#171124]/85"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6B16F]/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.22em] text-[#C6B16F]">
            {course.index}
          </span>
          <span className="border border-white/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#AAA6B0]">
            {course.level}
          </span>
        </div>

        <h3 className="mt-6 font-display text-2xl font-light tracking-wide text-white transition-colors duration-300 group-hover:text-[#DDD0A0] sm:text-[26px]">
          {course.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#AAA6B0]">{course.subtitle}</p>
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-[10px] uppercase tracking-[0.2em] text-[#6F6B76]">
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
