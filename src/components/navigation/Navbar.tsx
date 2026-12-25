'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/disciplines', label: 'Disciplines' },
  { href: '/about', label: 'About' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full border-b transition-colors duration-300 ${
        scrolled
          ? 'border-white/10 bg-[#08080A]/90 backdrop-blur-xl'
          : 'border-white/[0.06] bg-[#08080A]/70 backdrop-blur-md'
      }`}
    >
      <div className="flex h-16 w-full items-center justify-between px-6 sm:px-10 lg:px-14">
        {/* Supplied transparent VELIAM monogram logo */}
        <Link href="/" aria-label="VELIAM Home" className="inline-flex items-center">
          <img
            src="/assets/images/Logo_chex.png"
            alt="VELIAM"
            width={36}
            height={35}
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* Minimal Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-[0.02em] transition-colors ${
                isActive(link.href)
                  ? 'text-[#C6B16F]'
                  : 'text-[#AAA6B0] hover:text-white'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#C6B16F] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#08080A] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col divide-y divide-white/10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`py-4 font-display text-2xl transition-colors ${
                  isActive(link.href) ? 'text-[#C6B16F]' : 'text-white'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
