import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { searchCatalog } from '../../utils/search';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchCatalog(query), [query]);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSelect = (to: string) => {
    onClose();
    navigate(to);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Veliam programmes, courses, and modules"
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#08080A]/85 px-4 pt-20 backdrop-blur-xl sm:pt-28"
      onClick={onClose}
    >
      <div
        className="veliam-glass w-full max-w-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#C6B16F]/20 px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-[#C6B16F]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programmes, courses, or modules…"
            className="w-full bg-transparent text-sm text-white placeholder-[#6F6B76] focus:outline-none sm:text-base"
            aria-label="Search query"
          />
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center text-[#AAA6B0] transition-colors hover:text-white"
            aria-label="Close search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="text-sm text-[#AAA6B0]">
                No matches found for <span className="text-white">“{query}”</span>.
              </p>
              <p className="mt-2 text-xs text-[#6F6B76]">
                Try searching for Machine Learning, Genomics, Linear Algebra, or Transformers.
              </p>
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.to)}
                    className="group flex w-full items-center justify-between gap-4 border border-transparent px-4 py-3 text-left transition-colors hover:border-[#C6B16F]/25 hover:bg-white/[0.04]"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6B16F]">
                          {item.kind}
                        </span>
                        <span className="font-mono text-[10px] text-[#6F6B76]">{item.meta}</span>
                      </div>
                      <p className="mt-0.5 truncate font-display text-xl text-white group-hover:text-[#C6B16F]">
                        {item.title}
                      </p>
                      <p className="truncate text-xs text-[#AAA6B0]">{item.subtitle}</p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#6F6B76] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6B16F]" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-5 py-2.5 text-[10px] uppercase tracking-[0.18em] text-[#6F6B76]">
          <span>Instant Catalog Search</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
