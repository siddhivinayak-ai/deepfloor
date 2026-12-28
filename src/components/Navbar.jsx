import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useActiveSection } from '../hooks/useActiveSection';

const SECTION_IDS = ['about', 'intelligence', 'vision', 'contact'];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm border-[var(--color-border)]'
          : 'bg-white border-[var(--color-border)]/80'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#0A0A0A] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      <div className="df-container flex h-[72px] items-center justify-between gap-4">
        {/* Brand logo (original asset preserved at natural 732:656 aspect ratio) */}
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 shrink-0 focus-visible:outline-[#21C5D9]"
          aria-label="DeepFloor home"
        >
          <img
            src="/images/logo.png"
            alt="DeepFloor"
            width={732}
            height={656}
            className="h-10 w-auto object-contain select-none"
          />
          <span className="hidden sm:inline-block h-4 w-px bg-[var(--color-border)]" aria-hidden="true" />
          <span className="hidden sm:inline-block text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
            Industrial AI
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          <ul className="flex items-center gap-7">
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`relative inline-flex items-center gap-1.5 py-1 text-[14px] font-normal transition-colors duration-200 ${
                      isActive
                        ? 'text-[var(--color-ink)] font-medium'
                        : 'text-[var(--color-text-secondary)] hover:text-[var(--color-ink)]'
                    }`}
                    aria-current={isActive ? 'true' : undefined}
                  >
                    <span
                      className={`h-1.5 w-1.5 rotate-45 transition-all duration-200 ${
                        isActive
                          ? 'bg-[var(--color-accent)] opacity-100 scale-100'
                          : 'bg-[var(--color-border)] opacity-0 scale-75'
                      }`}
                      aria-hidden="true"
                    />
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a href="#contact" className="df-btn-primary text-[14px] py-2.5 px-4">
            Get in Touch
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex md:hidden items-center justify-center p-2 text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-bg-secondary)] transition-colors"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[var(--color-border)] bg-white"
        >
          <nav
            aria-label="Mobile navigation"
            className="df-container py-5 flex flex-col gap-1"
          >
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={`flex items-center justify-between py-3 px-2 border-b border-[var(--color-border)]/60 text-[15px] transition-colors ${
                    isActive
                      ? 'text-[var(--color-ink)] font-medium'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`h-1.5 w-1.5 rotate-45 ${
                      isActive ? 'bg-[var(--color-accent)]' : 'border border-[var(--color-silver)]'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              );
            })}
            <div className="pt-4">
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="df-btn-primary w-full justify-center"
              >
                Get in Touch
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
