'use client';

import { BookOpen, FileText } from 'lucide-react';
import type { Course } from '../../types';

interface ReadTabProps {
  course: Course;
}

export function ReadTab({ course }: ReadTabProps) {
  const { readContent } = course;

  return (
    <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
      {/* Main Written Lesson */}
      <article className="lg:col-span-8">
        <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.22em] text-[#C6B16F]">
          <BookOpen className="h-3.5 w-3.5" />
          <span>Written Monograph</span>
          <span className="text-white/20">·</span>
          <span className="text-[#AAA6B0]">{readContent.readTime}</span>
        </div>

        <h3 className="mt-4 font-display text-3xl font-light text-white sm:text-4xl">
          {readContent.title}
        </h3>

        <div className="mt-8 space-y-10">
          {readContent.sections.map((section) => (
            <section key={section.id} className="space-y-4">
              <h4 className="font-display text-2xl font-light text-[#DDD0A0]">{section.heading}</h4>
              {section.body.map((paragraph, i) => (
                <p key={i} className="max-w-2xl text-[15px] leading-[1.8] text-[#D2CFD7]">
                  {paragraph}
                </p>
              ))}

              {section.notation && (
                <div className="my-5 border-l-2 border-[#C6B16F]/60 bg-[#140E1D]/75 px-5 py-4 font-mono text-sm text-[#DDD0A0]">
                  {section.notation}
                </div>
              )}

              {section.keyTakeaway && (
                <div className="veliam-glass-subtle my-5 border-l-2 border-[#C6B16F]/50 px-5 py-4">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6B16F]">
                    Core Insight
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#D2CFD7]">
                    {section.keyTakeaway}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>
      </article>

      {/* Transcript & Study Material Placeholders */}
      <aside className="space-y-8 lg:col-span-4 lg:border-l lg:border-white/10 lg:pl-10">
        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
            Lecture Transcript Excerpt
          </p>
          <blockquote className="mt-4 border-l border-[#C6B16F]/40 pl-4 font-display text-xl italic leading-relaxed text-[#D2CFD7]">
            {readContent.transcriptExcerpt}
          </blockquote>
        </div>

        <div className="veliam-divider" />

        <div>
          <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
            Study Materials
          </p>
          <p className="mt-2 text-xs leading-relaxed text-[#6F6B76]">
            Reserved slots for downloadable notes and problem sets. File distribution will be
            connected in a subsequent release.
          </p>
          <ul className="mt-5 space-y-3">
            {readContent.materials.map((mat) => (
              <li
                key={mat.id}
                className="border border-white/10 bg-white/[0.02] p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#C6B16F]/80" />
                    <div>
                      <p className="text-sm font-medium text-white">{mat.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#AAA6B0]">{mat.summary}</p>
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] uppercase tracking-[0.18em]">
                  <span className="text-[#6F6B76]">{mat.format}</span>
                  <span className="border border-[#C6B16F]/25 px-2 py-0.5 text-[#C6B16F]/85">
                    Planned
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
