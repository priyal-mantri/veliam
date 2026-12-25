'use client';

import { useState } from 'react';
import { Clock, Film } from 'lucide-react';
import type { Course } from '../../types';
import { DisciplineArt } from '../media/DisciplineArt';

interface WatchTabProps {
  course: Course;
}

export function WatchTab({ course }: WatchTabProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeLesson = course.watchLessons[activeIndex] ?? course.watchLessons[0];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      {/* Main Video Area */}
      <div className="lg:col-span-8">
        <div className="relative aspect-video w-full overflow-hidden border border-[#C6B16F]/25 bg-[#0A0810]">
          {activeLesson?.videoUrl ? (
            <video
              key={activeLesson.id}
              src={activeLesson.videoUrl}
              poster={activeLesson.posterUrl}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center">
              <div className="absolute inset-0 opacity-45">
                <DisciplineArt motif={course.motif} className="h-full w-full" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/90 via-[#08080A]/45 to-[#08080A]/70" />

              <div className="relative z-10 max-w-md">
                <span className="mx-auto flex h-14 w-14 items-center justify-center border border-[#C6B16F]/45 bg-[#08080A]/70 text-[#C6B16F]">
                  <Film className="h-5 w-5" />
                </span>
                <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
                  Lecture Media Pending
                </p>
                <h4 className="mt-2 font-display text-2xl font-light text-white sm:text-3xl">
                  {activeLesson?.title}
                </h4>
                <p className="mt-3 text-xs leading-relaxed text-[#AAA6B0]">
                  Video recording slot reserved for future media upload. Use the lesson selector on
                  the right to preview each lecture outline.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Active Lesson Description */}
        {activeLesson && (
          <div className="mt-6 border-t border-white/10 pt-6">
            <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.22em]">
              <span className="text-[#C6B16F]">{activeLesson.chapterTag}</span>
              <span className="text-white/20">·</span>
              <span className="inline-flex items-center gap-1.5 text-[#AAA6B0]">
                <Clock className="h-3 w-3" />
                {activeLesson.duration}
              </span>
            </div>
            <h3 className="mt-3 font-display text-3xl font-light text-white">
              {activeLesson.title}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#AAA6B0]">
              {activeLesson.description}
            </p>
          </div>
        )}
      </div>

      {/* Lesson Navigation Rail */}
      <aside className="lg:col-span-4">
        <p className="mb-4 text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
          Lecture Sequence ({String(course.watchLessons.length).padStart(2, '0')})
        </p>
        <div className="space-y-2">
          {course.watchLessons.map((lesson, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`w-full border p-4 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-[#C6B16F]/55 bg-[#21172F]/60'
                    : 'border-white/10 bg-white/[0.02] hover:border-[#C6B16F]/30 hover:bg-white/[0.04]'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em]">
                  <span className={isActive ? 'text-[#C6B16F]' : 'text-[#6F6B76]'}>
                    {lesson.chapterTag}
                  </span>
                  <span className="font-mono text-[#AAA6B0]">{lesson.duration}</span>
                </div>
                <p className="mt-2 font-display text-xl font-light text-white">{lesson.title}</p>
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
