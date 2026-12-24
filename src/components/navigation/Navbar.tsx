import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Search } from 'lucide-react';

interface NavbarProps {
  onOpenMenu: () => void;
  onOpenSearch: () => void;
}

export function Navbar({ onOpenMenu, onOpenSearch }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClasses = ({ isActive }: { isActive: boolean }) =>
    `text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 ${
      isActive ? 'text-[#C6B16F]' : 'text-[#AAA6B0] hover:text-white'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full border-b transition-all duration-500 ${
        scrolled
          ? 'border-[#C6B16F]/20 bg-[#0A0810]/78 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl'
          : 'border-white/10 bg-[#0A0810]/55 backdrop-blur-xl'
      }`}
    >
      <div className="flex h-16 w-full items-center justify-between px-6 sm:px-10 lg:px-12">
        {/* VELIAM wordmark only — gold to dark purple gradient */}
        <Link
          to="/"
          className="inline-flex items-center focus-visible:outline-[#C6B16F]"
          aria-label="Veliam Home"
        >
          <span className="bg-gradient-to-r from-[#D8C483] via-[#C6B16F] to-[#5E3E85] bg-clip-text font-display text-2xl font-medium tracking-[0.28em] text-transparent sm:text-[26px]">
            VELIAM
          </span>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          <button
            type="button"
            onClick={onOpenMenu}
            className="inline-flex items-center gap-2 border border-[#C6B16F]/30 bg-[#21172F]/65 px-4 py-1.5 text-[11px] uppercase tracking-[0.18em] text-white transition-colors hover:border-[#C6B16F] hover:text-[#C6B16F]"
            aria-label="Open navigation menu"
          >
            <Menu className="h-3.5 w-3.5 text-[#C6B16F]" />
            <span>Menu</span>
          </button>

          <NavLink to="/programmes" className={linkClasses}>
            Programmes
          </NavLink>
          <NavLink to="/about" className={linkClasses}>
            About
          </NavLink>
          <NavLink to="/contact" className={linkClasses}>
            Contact
          </NavLink>
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex h-9 items-center gap-2 border border-white/15 bg-white/[0.03] px-3.5 text-[10px] uppercase tracking-[0.18em] text-[#AAA6B0] transition-colors hover:border-[#C6B16F]/45 hover:text-white"
            aria-label="Search programmes and courses"
          >
            <Search className="h-3.5 w-3.5 text-[#C6B16F]" />
            <span className="hidden sm:inline">Search</span>
          </button>

          <button
            type="button"
            onClick={onOpenMenu}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#C6B16F]/30 text-white transition-colors hover:border-[#C6B16F] md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
