import { Link } from 'react-router-dom';
import { ArrowUpRight, RotateCcw } from 'lucide-react';
import { programmes } from '../../data/programmes';

interface FooterProps {
  onReplayIntro?: () => void;
}

export function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer className="relative mt-28 border-t border-[#C6B16F]/15 bg-[#060608]/90">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 text-white">
              <img
                src="/assets/images/veliam-logo.png"
                alt="Veliam"
                className="h-8 w-8 object-contain"
              />
              <span className="font-display text-2xl font-normal tracking-[0.22em]">VELIAM</span>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-[#AAA6B0]">
              Veliam was not only a website but also your very own university. A calm, structured
              architecture for studying enduring ideas.
            </p>
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="mt-7 inline-flex items-center gap-2 border border-[#C6B16F]/25 px-4 py-2 text-[11px] uppercase tracking-[0.2em] text-[#C6B16F] transition-colors hover:border-[#C6B16F]/60 hover:bg-[#C6B16F]/5"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Replay Introduction
              </button>
            )}
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#C6B16F]">Programmes</h3>
            <ul className="mt-5 space-y-2.5">
              {programmes.map((programme) => (
                <li key={programme.slug}>
                  <Link
                    to={`/programmes/${programme.slug}`}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#AAA6B0] transition-colors hover:text-white"
                  >
                    <span>{programme.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6B16F] group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#C6B16F]">Institution</h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#AAA6B0]">
              <li>
                <Link to="/programmes" className="transition-colors hover:text-white">
                  Academic Directory
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Veliam
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact &amp; Inquiries
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="veliam-divider mt-16" />

        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[11px] tracking-[0.14em] text-[#6F6B76] sm:flex-row sm:items-center">
          <p className="uppercase">© {new Date().getFullYear()} Veliam — Independent Digital University</p>
          <p>First Edition · Frontend Curriculum Preview</p>
        </div>
      </div>
    </footer>
  );
}
