import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { CourseModule } from '../../types';

interface ModuleAccordionProps {
  modules: CourseModule[];
}

export function ModuleAccordion({ modules }: ModuleAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(modules[0]?.id ?? null);

  return (
    <div className="divide-y divide-white/10 border-y border-white/10">
      {modules.map((mod) => {
        const isOpen = openId === mod.id;
        return (
          <div key={mod.id} className="transition-colors hover:bg-white/[0.015]">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : mod.id)}
              aria-expanded={isOpen}
              aria-controls={`module-panel-${mod.id}`}
              className="flex w-full items-start justify-between gap-6 py-6 text-left sm:items-center sm:py-7"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8">
                <span className="font-mono text-xs tracking-[0.22em] text-[#C6B16F]">
                  {mod.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-light text-white sm:text-[26px]">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl text-sm text-[#AAA6B0]">{mod.description}</p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4 pt-1 sm:pt-0">
                <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#6F6B76] md:inline">
                  {mod.lessonCount} Lessons · {mod.duration}
                </span>
                <span
                  className={`flex h-9 w-9 items-center justify-center border border-[#C6B16F]/25 text-[#C6B16F] transition-transform duration-300 ${
                    isOpen ? 'rotate-180 border-[#C6B16F]/60 bg-[#C6B16F]/10' : ''
                  }`}
                >
                  <ChevronDown className="h-4 w-4" />
                </span>
              </div>
            </button>

            {isOpen && (
              <div
                id={`module-panel-${mod.id}`}
                className="pb-7 pl-0 sm:pl-[3.5rem]"
              >
                <div className="mb-4 flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#6F6B76] md:hidden">
                  <span>{mod.lessonCount} Lessons</span>
                  <span>·</span>
                  <span>{mod.duration}</span>
                </div>
                <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-[#C6B16F]/85">
                  Topics in this module
                </p>
                <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {mod.topics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-center gap-3 border border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-sm text-[#D2CFD7]"
                    >
                      <span className="h-1 w-1 shrink-0 rounded-full bg-[#C6B16F]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
