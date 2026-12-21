import { useState } from 'react';
import { Menu, Orbit, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/astralisData';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleClose = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-light-surface/80 dark:bg-dark-surface-container-lowest/75 backdrop-blur-md border-b border-light-outline-variant/40 dark:border-dark-outline-variant/40">
      <div className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-lg">
        <a
          href="#hero"
          className="flex items-center gap-gutter-sm group shrink-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md"
        >
          <span className="w-9 h-9 rounded-full bg-light-primary/10 dark:bg-dark-primary-container/15 border border-accent/50 flex items-center justify-center text-light-primary dark:text-accent transition-shadow duration-hover-glow group-hover:shadow-[0_0_16px_rgba(34,211,238,0.4)]">
            <Orbit className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-headline text-title-lg tracking-widest text-light-on-surface dark:text-dark-on-surface">
              ASTRALIS
            </span>
            <span className="font-mono text-label-sm text-light-on-surface-variant dark:text-accent">
              PLANETARIUM
            </span>
          </div>
        </a>

        <nav aria-label="주 메뉴" className="hidden lg:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-label text-label-lg whitespace-nowrap shrink-0 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-primary dark:hover:text-accent transition-colors duration-state-change"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <a
            href="#reservation"
            className="hidden sm:inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-light-primary dark:bg-dark-primary-container text-light-on-primary dark:text-dark-on-primary-container font-label text-label-lg whitespace-nowrap transition-all duration-hover-glow ease-hover-glow hover:shadow-[0_0_20px_rgba(34,211,238,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            관람 예약
          </a>
          <button
            type="button"
            aria-label={mobileMenuOpen ? '모바일 메뉴 닫기' : '모바일 메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container dark:bg-dark-surface-container/60 border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-cosmic-silver transition-colors duration-state-change hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav"
          aria-label="모바일 메뉴"
          className="lg:hidden border-t border-light-outline-variant/40 dark:border-dark-outline-variant/40 bg-light-surface dark:bg-dark-surface-container-lowest/95 backdrop-blur-md px-gutter-lg py-gutter-md"
        >
          <div className="flex flex-col gap-gutter-sm">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleClose}
                className="py-gutter-xs font-label text-label-lg text-light-on-surface dark:text-dark-on-surface hover:text-accent"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#reservation"
              onClick={handleClose}
              className="mt-gutter-xs inline-flex items-center justify-center px-gutter-lg py-gutter-sm rounded-full bg-dark-primary-container text-dark-on-primary-container font-label text-label-lg"
            >
              관람 예약
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
