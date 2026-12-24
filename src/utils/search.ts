import { courses } from '../data/courses';
import { modules } from '../data/modules';
import { programmes } from '../data/programmes';

export interface SearchResult {
  id: string;
  kind: 'Programme' | 'Course' | 'Module';
  title: string;
  subtitle: string;
  to: string;
  meta: string;
}

export function searchCatalog(query: string): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return programmes.slice(0, 4).map((programme) => ({
      id: `prog-${programme.slug}`,
      kind: 'Programme',
      title: programme.title,
      subtitle: programme.tagline,
      to: `/programmes/${programme.slug}`,
      meta: programme.code,
    }));
  }

  const results: SearchResult[] = [];

  for (const programme of programmes) {
    const haystack = `${programme.title} ${programme.category} ${programme.tagline} ${programme.description}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `prog-${programme.slug}`,
        kind: 'Programme',
        title: programme.title,
        subtitle: programme.tagline,
        to: `/programmes/${programme.slug}`,
        meta: programme.code,
      });
    }
  }

  for (const course of courses) {
    const parent = programmes.find((p) => p.slug === course.programmeSlug);
    const haystack = `${course.title} ${course.subtitle} ${course.level} ${parent?.title ?? ''}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `course-${course.programmeSlug}-${course.slug}`,
        kind: 'Course',
        title: course.title,
        subtitle: course.subtitle,
        to: `/programmes/${course.programmeSlug}/${course.slug}`,
        meta: parent?.shortTitle ?? course.level,
      });
    }
  }

  for (const mod of modules) {
    const course = courses.find((c) => c.slug === mod.courseSlug);
    if (!course) continue;
    const haystack = `${mod.title} ${mod.description} ${mod.topics.join(' ')} ${course.title}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: `mod-${mod.id}`,
        kind: 'Module',
        title: mod.title,
        subtitle: `In ${course.title} — ${mod.description}`,
        to: `/programmes/${course.programmeSlug}/${course.slug}#topics`,
        meta: `MOD ${mod.number}`,
      });
    }
  }

  return results.slice(0, 14);
}
