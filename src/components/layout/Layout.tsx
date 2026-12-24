import { useEffect, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { AmbientBackdrop } from './AmbientBackdrop';
import { Footer } from './Footer';
import { Navbar } from '../navigation/Navbar';
import { FullscreenMenu } from '../navigation/FullscreenMenu';
import { SearchModal } from '../navigation/SearchModal';

interface LayoutProps {
  children: ReactNode;
  hideChrome?: boolean;
  onReplayIntro?: () => void;
}

export function Layout({ children, hideChrome = false, onReplayIntro }: LayoutProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { pathname, hash } = useLocation();

  // Scroll to top on route change (or target hash if present)
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  // Global keyboard shortcut: Cmd/Ctrl + K opens Search
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#08080A] text-white">
      <AmbientBackdrop />

      {!hideChrome && (
        <Navbar
          onOpenMenu={() => setMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
        />
      )}

      <main className="relative">{children}</main>

      {!hideChrome && <Footer onReplayIntro={onReplayIntro} />}

      <FullscreenMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenSearch={() => {
          setMenuOpen(false);
          setSearchOpen(true);
        }}
        onReplayIntro={
          onReplayIntro
            ? () => {
                setMenuOpen(false);
                onReplayIntro();
              }
            : undefined
        }
      />

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
