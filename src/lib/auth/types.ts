export type EnrollmentStatus = 'not_enrolled' | 'enrolled' | 'completed';

export interface StudentSession {
  id: string;
  email: string;
  fullName?: string;
}

export interface CourseEnrollment {
  courseSlug: string;
  programmeSlug: string;
  status: EnrollmentStatus;
  enrolledAt?: string;
  progressPercent?: number;
}
