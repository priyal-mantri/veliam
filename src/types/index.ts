export type DisciplineMotif =
  | 'neural-lattice'
  | 'harmonic-geometry'
  | 'computational-grid'
  | 'helix-matrix'
  | 'cellular-contours'
  | 'manifold-field';

export type LearningMode = 'watch' | 'read' | 'visualize';

export interface Discipline {
  slug: string;
  number: string;
  title: string;
  description: string;
  motif: DisciplineMotif;
  accentTone: string;
  active: boolean;
  courseSlugs: string[];
}

export interface Programme {
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  description: string;
  disciplineIntro: string[];
  outcomes: string[];
  featured: boolean;
  motif: DisciplineMotif;
  accentTone: string;
  courseCountLabel: string;
  depthLabel: string;
  relatedSlugs: string[];
}

export interface WatchLesson {
  id: string;
  title: string;
  duration: string;
  description: string;
  videoUrl?: string;
  posterUrl?: string;
  chapterTag: string;
}

export interface ReadSection {
  id: string;
  heading: string;
  body: string[];
  keyTakeaway?: string;
  notation?: string;
}

export interface StudyMaterial {
  id: string;
  title: string;
  format: string;
  status: 'planned';
  summary: string;
}

export interface VisualizeNode {
  id: string;
  label: string;
  shortCode: string;
  layer: number;
  summary: string;
  details: string[];
  equationOrRule?: string;
}

export interface CourseVisualization {
  title: string;
  subtitle: string;
  kind: 'pipeline' | 'concept-map' | 'architecture';
  nodes: VisualizeNode[];
}

export interface Course {
  slug: string;
  programmeSlug: string;
  index: string;
  title: string;
  subtitle: string;
  level: 'Foundational' | 'Core' | 'Advanced' | 'Seminar';
  durationLabel: string;
  headerVideoUrl?: string;
  headerPosterUrl?: string;
  motif: DisciplineMotif;
  overview: {
    whatItTeaches: string;
    whyItMatters: string;
    objectives: string[];
    prerequisites: string[];
    expectedOutcomes: string[];
  };
  watchLessons: WatchLesson[];
  readContent: {
    title: string;
    readTime: string;
    sections: ReadSection[];
    transcriptExcerpt: string;
    materials: StudyMaterial[];
  };
  visualization: CourseVisualization;
}

export interface CourseModule {
  id: string;
  courseSlug: string;
  number: string;
  title: string;
  description: string;
  lessonCount: number;
  duration: string;
  topics: string[];
}

/**
 * Reserved interfaces for future backend integration (bookmarks, progress, assessments).
 * Not wired to any backend in v1.
 */
export interface LearnerExtensionHooks {
  progressPercent?: number;
  bookmarked?: boolean;
  assessmentAvailable?: boolean;
}
