'use client';

import { useState } from 'react';
import { BookOpen, Eye, PlaySquare } from 'lucide-react';
import type { Course, LearningMode } from '@/types';
import { WatchTab } from '@/components/course/WatchTab';
import { ReadTab } from '@/components/course/ReadTab';
import { VisualizeTab } from '@/components/course/VisualizeTab';

interface LearningInterfaceProps {
  course: Course;
}

const tabs: { id: LearningMode; label: string; icon: typeof PlaySquare }[] = [
  { id: 'watch', label: 'WATCH', icon: PlaySquare },
  { id: 'read', label: 'READ', icon: BookOpen },
  { id: 'visualize', label: 'VISUALIZE', icon: Eye },
];

export function LearningInterface({ course }: LearningInterfaceProps) {
  const [mode, setMode] = useState<LearningMode>('watch');

  return (
    <div>
      <div
        role="tablist"
        aria-label="Course learning modes"
        className="flex flex-wrap items-center gap-2 border-b border-white/12 pb-0"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = mode === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMode(tab.id)}
              className={`group relative inline-flex min-h-[48px] items-center gap-2.5 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors ${
                active ? 'text-[#C6B16F]' : 'text-[#B6B2BC] hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
              <span
                className={`absolute inset-x-0 bottom-0 h-[1.5px] transition-all duration-300 ${
                  active ? 'bg-[#C6B16F] opacity-100' : 'bg-transparent opacity-0'
                }`}
              />
            </button>
          );
        })}
      </div>

      <div role="tabpanel" className="pt-10">
        {mode === 'watch' && <WatchTab course={course} />}
        {mode === 'read' && <ReadTab course={course} />}
        {mode === 'visualize' && <VisualizeTab course={course} />}
      </div>
    </div>
  );
}
