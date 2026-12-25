import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, Lock } from 'lucide-react';
import { supabaseConfig } from '@/lib/supabase/config';

export const metadata: Metadata = {
  title: 'Student Dashboard — VELIAM',
  description: 'Planned student dashboard for enrolled courses, progress, and learning access.',
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-[#08080A] px-6 pb-28 pt-28 sm:px-10 lg:px-14 lg:pt-36">
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2 text-xs text-[#C6B16F]">
          <Lock className="h-3.5 w-3.5" />
          <span>Planned Student Area</span>
        </div>

        <h1 className="mt-5 font-display text-[clamp(2.8rem,5.5vw,4.8rem)] font-normal leading-[1.02] text-white">
          Student Dashboard
        </h1>

        <p className="mt-6 text-base leading-relaxed text-[#AAA6B0]">
          This route reserves the architecture for enrolled courses, module progress tracking,
          bookmarks, and direct entry into the WATCH, READ, and VISUALIZE workspace.
        </p>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10 text-sm">
          <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row">
            <span className="text-white">Supabase connection</span>
            <span className="font-mono text-xs text-[#AAA6B0]">
              {supabaseConfig.isConfigured ? 'Configured (client wiring pending)' : 'Not configured yet'}
            </span>
          </div>
          <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row">
            <span className="text-white">Enrollment management</span>
            <span className="font-mono text-xs text-[#AAA6B0]">Planned</span>
          </div>
          <div className="flex flex-col justify-between gap-2 py-5 sm:flex-row">
            <span className="text-white">Progress tracking</span>
            <span className="font-mono text-xs text-[#AAA6B0]">Planned</span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-6">
          <Link
            href="/programmes"
            className="inline-flex items-center gap-2 border-b border-[#C6B16F] pb-1.5 text-sm text-[#C6B16F] transition-colors hover:text-white"
          >
            <span>Browse Programmes</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 border-b border-white/25 pb-1.5 text-sm text-[#AAA6B0] transition-colors hover:text-white"
          >
            <span>Authentication Status</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
