import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw, Search, X } from 'lucide-react';
import { programmes } from '../../data/programmes';

interface FullscreenMenuProps {
  open: boolean;
  onClose: () => void;
  onOpenSearch: () => void;
  onReplayIntro?: () => void;
}

export function FullscreenMenu({ open, onClose, onOpenSearch, onReplayIntro }: FullscreenMenuProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Veliam navigation menu"
      className="fixed inset-0 z-50 flex flex-col bg-[#08080A]/97 backdrop-blur-2xl"
    >
      {/* Top Bar */}
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between border-b border-[#C6B16F]/15 px-6 md:px-10">
        <Link to="/" onClick={onClose} className="inline-flex items-center gap-3">
          <img
            src="/assets/images/veliam-logo.png"
            alt="Veliam"
            className="h-8 w-8 object-contain"
          />
          <span className="font-display text-xl tracking-[0.26em] text-white">VELIAM</span>
        </Link>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center border border-[#C6B16F]/30 text-white transition-colors hover:border-[#C6B16F] hover:text-[#C6B16F]"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Content */}
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-12 overflow-y-auto px-6 py-12 md:grid-cols-12 md:px-10 md:py-16">
        {/* Primary Navigation */}
        <div className="flex flex-col justify-between md:col-span-6">
          <nav className="space-y-4">
            <p className="mb-6 text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
              Navigation
            </p>
            {[
              { label: 'Home', to: '/' },
              { label: 'Programmes', to: '/programmes' },
              { label: 'About Veliam', to: '/about' },
              { label: 'Contact', to: '/contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={onClose}
                className="group flex items-center gap-4 font-display text-4xl font-light tracking-wide text-white transition-colors hover:text-[#C6B16F] sm:text-5xl md:text-6xl"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-6 w-6 opacity-0 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#C6B16F] group-hover:opacity-100" />
              </Link>
            ))}
          </nav>

          <div className="mt-12 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex min-h-[44px] items-center gap-2.5 border border-[#C6B16F]/30 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-white transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10"
            >
              <Search className="h-3.5 w-3.5 text-[#C6B16F]" />
              Search Catalog
            </button>
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="inline-flex min-h-[44px] items-center gap-2.5 border border-white/15 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#AAA6B0] transition-colors hover:border-[#C6B16F]/45 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Intro
              </button>
            )}
          </div>
        </div>

        {/* Disciplines */}
        <div className="md:col-span-6 md:border-l md:border-white/10 md:pl-12">
          <p className="mb-6 text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
            Academic Programmes
          </p>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {programmes.map((programme) => (
              <Link
                key={programme.slug}
                to={`/programmes/${programme.slug}`}
                onClick={onClose}
                className="group flex items-center justify-between py-4 transition-colors hover:bg-white/[0.02]"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#C6B16F]/80">
                    {programme.code}
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-light text-white transition-colors group-hover:text-[#C6B16F]">
                    {programme.title}
                  </h3>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#AAA6B0] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6B16F]" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
