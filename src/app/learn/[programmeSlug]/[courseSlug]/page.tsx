import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCourseBySlugs } from '@/data/courses';
import { getProgrammeBySlug } from '@/data/programmes';
import { getModulesByCourse } from '@/data/modules';
import { LearningWorkspace } from '@/components/learning/LearningWorkspace';

interface LearnPageProps {
  params: Promise<{ programmeSlug: string; courseSlug: string }>;
}

export async function generateMetadata({ params }: LearnPageProps): Promise<Metadata> {
  const { programmeSlug, courseSlug } = await params;
  const course = getCourseBySlugs(programmeSlug, courseSlug);
  return {
    title: course ? `Learn: ${course.title} — VELIAM` : 'Learning Workspace — VELIAM',
    robots: { index: false, follow: false },
  };
}

/**
 * Future protected route:
 * Public website → Programme → Course → Enrollment → Student Dashboard → Learning Interface.
 * Wire Supabase server-side session + enrollment checks here before launching live cohorts.
 */
export default async function LearnCoursePage({ params }: LearnPageProps) {
  const { programmeSlug, courseSlug } = await params;
  const programme = getProgrammeBySlug(programmeSlug);
  const course = getCourseBySlugs(programmeSlug, courseSlug);

  if (!programme || !course) notFound();

  const modules = getModulesByCourse(course.slug);

  return <LearningWorkspace programme={programme} course={course} modules={modules} />;
}
