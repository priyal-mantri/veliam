'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  Eye,
  Lock,
  PanelRightClose,
  PanelRightOpen,
  PlaySquare,
} from 'lucide-react';
import type { Course, CourseModule, LearningMode, Programme } from '@/types';
import { WatchTab } from '@/components/course/WatchTab';
import { ReadTab } from '@/components/course/ReadTab';
import { VisualizeTab } from '@/components/course/VisualizeTab';

interface LearningWorkspaceProps {
  programme: Programme;
  course: Course;
  modules: CourseModule[];
}

const LEARNING_MODES: {
  id: LearningMode;
  label: string;
  description: string;
  icon: typeof PlaySquare;
}[] = [
  {
    id: 'watch',
    label: 'WATCH',
    description: 'Lectures and curated video instruction',
    icon: PlaySquare,
  },
  {
    id: 'read',
    label: 'READ',
    description: 'Written monographs, notes & materials',
    icon: BookOpen,
  },
  {
    id: 'visualize',
    label: 'VISUALIZE',
    description: 'Interactive diagrams & concept maps',
    icon: Eye,
  },
];

export function LearningWorkspace({ programme, course, modules }: LearningWorkspaceProps) {
  const [mode, setMode] = useState<LearningMode>('watch');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const activeMeta = LEARNING_MODES.find((m) => m.id === mode) ?? LEARNING_MODES[0];

  const selectMode = (nextMode: LearningMode) => {
    setMode(nextMode);
    setMobileDrawerOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#08080A] pt-16">
      {/* Architecture Preview Banner (Honest status — no fake auth) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C6B16F]/25 bg-[#21172F]/60 px-6 py-3 text-xs text-[#D2CFD7] sm:px-10 lg:px-14">
        <div className="flex items-center gap-2.5">
          <Lock className="h-3.5 w-3.5 text-[#C6B16F]" />
          <span>
            Protected Learning Workspace —{' '}
            <strong className="font-medium text-white">Architecture Preview</strong>. In production
            this route will require Supabase authentication and active course enrollment.
          </span>
        </div>

        <Link
          href={`/programmes/${programme.slug}/${course.slug}`}
          className="inline-flex items-center gap-1.5 text-[#C6B16F] transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Course Overview</span>
        </Link>
      </div>

      {/* Main Split Workspace + Retractable Right Glass Sidebar */}
      <div className="relative flex min-h-[calc(100vh-7rem)] w-full">
        {/* Content Column */}
        <div
          className={`min-w-0 flex-1 px-6 py-10 transition-all duration-300 sm:px-10 lg:px-14 lg:py-12 ${
            sidebarOpen ? 'lg:pr-8' : ''
          }`}
        >
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-8">
            <div>
              <p className="font-mono text-xs text-[#C6B16F]">
                {programme.title} · {activeMeta.label}
              </p>
              <h1 className="mt-2 font-display text-4xl font-normal text-white sm:text-5xl">
                {course.title}
              </h1>
            </div>

            {/* Sidebar toggle button (Desktop + Mobile) */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSidebarOpen((prev) => !prev)}
                aria-expanded={sidebarOpen}
                aria-controls="learning-mode-sidebar"
                className="hidden items-center gap-2 border border-white/15 bg-[#0E0B14]/80 px-4 py-2 text-xs text-[#D2CFD7] backdrop-blur-md transition-colors hover:border-[#C6B16F] hover:text-white lg:inline-flex"
              >
                {sidebarOpen ? (
                  <>
                    <PanelRightClose className="h-4 w-4 text-[#C6B16F]" />
                    <span>Hide Sidebar</span>
                  </>
                ) : (
                  <>
                    <PanelRightOpen className="h-4 w-4 text-[#C6B16F]" />
                    <span>Learning Modes</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                className="inline-flex items-center gap-2 border border-[#C6B16F]/40 bg-[#21172F]/60 px-4 py-2 text-xs text-white lg:hidden"
              >
                <PanelRightOpen className="h-4 w-4 text-[#C6B16F]" />
                <span>{activeMeta.label}</span>
              </button>
            </div>
          </div>

          {/* Active Learning Mode View */}
          <div>
            {mode === 'watch' && <WatchTab course={course} />}
            {mode === 'read' && <ReadTab course={course} />}
            {mode === 'visualize' && <VisualizeTab course={course} />}
          </div>
        </div>

        {/* Desktop Retractable Right Glass Sidebar */}
        <aside
          id="learning-mode-sidebar"
          aria-label="Learning mode selector"
          className={`hidden shrink-0 overflow-hidden border-l border-white/10 bg-[#0C0913]/80 backdrop-blur-xl transition-all duration-300 lg:block ${
            sidebarOpen ? 'w-80 opacity-100' : 'w-0 border-l-0 opacity-0'
          }`}
        >
          <div className="sticky top-16 flex h-[calc(100vh-4rem)] w-80 flex-col justify-between overflow-y-auto p-6">
            <div>
              <p className="text-xs font-medium text-[#AAA6B0]">Learning modes</p>

              <div className="mt-5 space-y-2">
                {LEARNING_MODES.map((item) => {
                  const Icon = item.icon;
                  const active = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectMode(item.id)}
                      aria-pressed={active}
                      className={`w-full border p-4 text-left transition-colors ${
                        active
                          ? 'border-[#C6B16F] bg-[#21172F]/70 text-white'
                          : 'border-white/10 bg-white/[0.02] text-[#AAA6B0] hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon
                          className={`h-4 w-4 ${active ? 'text-[#C6B16F]' : 'text-[#AAA6B0]'}`}
                        />
                        <span className="font-mono text-xs tracking-[0.14em]">{item.label}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#AAA6B0]">
                        {item.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Compact Enrolled Module Reference */}
              <div className="mt-10 border-t border-white/10 pt-6">
                <p className="text-xs font-medium text-[#AAA6B0]">Course modules</p>
                <ol className="mt-4 space-y-3">
                  {modules.map((mod) => (
                    <li key={mod.id} className="flex items-baseline gap-3 text-xs">
                      <span className="font-mono text-[#C6B16F]">{mod.number}</span>
                      <span className="text-[#D2CFD7]">{mod.title}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 text-[11px] leading-relaxed text-[#AAA6B0]">
              Progress tracking and bookmarks will attach here once Supabase is connected.
            </div>
          </div>
        </aside>

        {/* Mobile Retractable Right Drawer */}
        {mobileDrawerOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Learning modes"
            className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileDrawerOpen(false)}
          >
            <div
              className="flex h-full w-full max-w-xs flex-col justify-between border-l border-white/15 bg-[#0C0913]/95 p-6 backdrop-blur-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <span className="text-xs font-medium text-white">Learning modes</span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    aria-label="Close sidebar"
                    className="inline-flex h-8 w-8 items-center justify-center border border-white/15 text-[#AAA6B0]"
                  >
                    <PanelRightClose className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 space-y-2">
                  {LEARNING_MODES.map((item) => {
                    const Icon = item.icon;
                    const active = mode === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => selectMode(item.id)}
                        className={`w-full border p-4 text-left transition-colors ${
                          active
                            ? 'border-[#C6B16F] bg-[#21172F]/70 text-white'
                            : 'border-white/10 bg-white/[0.02] text-[#AAA6B0]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon
                            className={`h-4 w-4 ${active ? 'text-[#C6B16F]' : 'text-[#AAA6B0]'}`}
                          />
                          <span className="font-mono text-xs tracking-[0.14em]">{item.label}</span>
                        </div>
                        <p className="mt-1.5 text-xs text-[#AAA6B0]">{item.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="border-t border-white/10 pt-4 text-[11px] text-[#AAA6B0]">
                Switch between WATCH, READ, and VISUALIZE at any time.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
