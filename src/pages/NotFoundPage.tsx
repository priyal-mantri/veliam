import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found — VELIAM');

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center px-6 py-32 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.28em] text-[#C6B16F]">404</p>
      <h1 className="mt-4 font-display text-5xl font-light text-white sm:text-6xl">
        Page Not Found
      </h1>
      <p className="mt-5 text-sm leading-relaxed text-[#AAA6B0]">
        The programme, course, or page you requested could not be located in the current Veliam
        edition.
      </p>
      <Link
        to="/"
        className="mt-9 inline-flex min-h-[46px] items-center gap-2.5 border border-[#C6B16F]/45 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#C6B16F] transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        Return Home
      </Link>
    </div>
  );
}
