import { courses } from '@/data/courses';
import { getProgrammeBySlug } from '@/data/programmes';
import { disciplines } from '@/data/disciplines';
import type { Course } from '@/types';

/**
 * Manually curated initial trending selection.
 * Uses only real courses from the existing catalogue (no invented popularity metrics).
 */
const TRENDING_COURSE_SLUGS: string[] = [
  'ai-foundations',
  'machine-learning',
  'deep-learning',
  'linear-algebra',
  'algorithms-and-complexity',
  'genomic-data-analysis',
  'statistical-inference',
  'systems-biology',
];

export interface TrendingCourseItem {
  course: Course;
  parentDiscipline: string;
  href: string;
}

export function getTrendingCourses(): TrendingCourseItem[] {
  return TRENDING_COURSE_SLUGS.map((slug) => {
    const course = courses.find((c) => c.slug === slug);
    if (!course) return null;

    const aiDiscipline = disciplines.find(
      (d) => d.slug === 'artificial-intelligence' && d.courseSlugs.includes(course.slug),
    );
    const parentProgramme = getProgrammeBySlug(course.programmeSlug);

    return {
      course,
      parentDiscipline: aiDiscipline
        ? aiDiscipline.title
        : (parentProgramme?.title ?? 'Academic Course'),
      href: aiDiscipline
        ? `/disciplines/${aiDiscipline.slug}/${course.slug}`
        : `/programmes/${course.programmeSlug}/${course.slug}`,
    };
  }).filter((item): item is TrendingCourseItem => item !== null);
}
