import type { CourseEnrollment } from './types';

/**
 * Planned server-side enrollment boundary.
 * Always returns an unauthenticated / not-enrolled state until Supabase is integrated.
 */
export async function getEnrollmentState(
  programmeSlug: string,
  courseSlug: string,
): Promise<CourseEnrollment> {
  return {
    programmeSlug,
    courseSlug,
    status: 'not_enrolled',
  };
}

/**
 * Target learning route for enrolled students.
 */
export function getProtectedLearnPath(programmeSlug: string, courseSlug: string): string {
  return `/learn/${programmeSlug}/${courseSlug}`;
}
