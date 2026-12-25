'use client';

import Link from 'next/link';
import { useVeliam } from '@/components/providers/VeliamProvider';

export function Footer() {
  const { replayIntro } = useVeliam();

  return (
    <footer className="border-t border-white/10 bg-[#08080A]">
      <div className="flex w-full flex-col gap-10 px-6 py-14 sm:px-10 md:flex-row md:items-end md:justify-between lg:px-14">
        <div className="flex flex-col gap-4">
          <Link href="/" aria-label="VELIAM Home" className="inline-flex w-fit items-center">
            <img
              src="/assets/images/Logo_chex.png"
              alt="VELIAM"
              width={40}
              height={39}
              className="h-10 w-auto object-contain"
            />
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-[#AAA6B0]">
            Structured academic programmes for independent, lasting understanding.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#AAA6B0]">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <Link href="/programmes" className="transition-colors hover:text-white">
            Programmes
          </Link>
          <Link href="/about" className="transition-colors hover:text-white">
            About
          </Link>
          <Link href="/dashboard" className="transition-colors hover:text-white">
            Dashboard
          </Link>
          <button
            type="button"
            onClick={replayIntro}
            className="text-left text-[#C6B16F] transition-opacity hover:opacity-80"
          >
            Replay Intro
          </button>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-2 border-t border-white/[0.06] px-6 py-6 text-xs text-[#AAA6B0]/70 sm:flex-row sm:px-10 lg:px-14">
        <span>© {new Date().getFullYear()} VELIAM</span>
        <span>Independent digital university</span>
      </div>
    </footer>
  );
}
