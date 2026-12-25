import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Lock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Account Access — VELIAM',
  description: 'Authentication integration status for VELIAM.',
};

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#08080A] px-6 pb-28 pt-28 sm:px-10 lg:px-14 lg:pt-36">
      <div className="max-w-xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#AAA6B0] transition-colors hover:text-[#C6B16F]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>

        <h1 className="mt-10 font-display text-5xl font-normal text-white sm:text-6xl">
          Student access
        </h1>

        <p className="mt-6 text-base leading-relaxed text-[#AAA6B0]">
          Registration, login, logout, and password recovery will be powered by Supabase Auth in a
          subsequent phase. No mock authentication is enabled here.
        </p>

        <div className="mt-10 border border-white/15 bg-[#120D1A] p-7">
          <div className="flex items-center gap-2.5 text-xs text-[#C6B16F]">
            <Lock className="h-3.5 w-3.5" />
            <span>Integration Checklist</span>
          </div>
          <ul className="mt-4 space-y-2.5 text-sm text-[#D2CFD7]">
            <li>1. Provision Supabase project and set `.env.local` keys.</li>
            <li>2. Add `@supabase/ssr` and `@supabase/supabase-js`.</li>
            <li>3. Connect `getEnrollmentState` to the enrollments table.</li>
            <li>4. Protect `/dashboard` and `/learn/*` via middleware.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
