import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-[78vh] flex-col items-start justify-center bg-[#08080A] px-6 py-32 sm:px-10 lg:px-14">
      <span className="font-mono text-xs text-[#C6B16F]">404</span>
      <h1 className="mt-4 font-display text-5xl font-normal text-white sm:text-6xl">
        Page not found.
      </h1>
      <p className="mt-5 max-w-md text-sm leading-relaxed text-[#AAA6B0]">
        The requested programme, course, or resource could not be located.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border-b border-[#C6B16F] pb-1.5 text-sm text-[#C6B16F] transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
