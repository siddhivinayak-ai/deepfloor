import { ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[var(--color-bg-secondary)] border-t border-[var(--color-border)]">
      <div className="df-container py-12 md:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-[var(--color-border)]">
          {/* Brand column */}
          <div className="md:col-span-6 flex flex-col items-start gap-4">
            <a href="#top" aria-label="DeepFloor home" className="inline-block">
              <img
                src="/images/logo.png"
                alt="DeepFloor"
                width={732}
                height={656}
                className="h-11 w-auto object-contain select-none"
                loading="lazy"
              />
            </a>
            <p className="text-[14px] leading-[1.6] text-[var(--color-text-secondary)] max-w-[38ch]">
              {SITE_CONFIG.vision}
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-ink)] mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5 text-[14px] text-[var(--color-text-secondary)]">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="hover:text-[var(--color-ink)] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  className="hover:text-[var(--color-ink)] transition-colors duration-200"
                >
                  Connect
                </a>
              </li>
              {SITE_CONFIG.contact.linkedinUrl && (
                <li>
                  <a
                    href={SITE_CONFIG.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--color-ink)] transition-colors duration-200"
                  >
                    LinkedIn
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Back to top */}
          <div className="md:col-span-3 flex md:justify-end">
            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-[var(--color-text-secondary)] hover:text-[var(--color-ink)] transition-colors cursor-pointer border border-[var(--color-border)] bg-white px-4 py-2.5"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom metadata bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[var(--color-text-secondary)]">
          <div className="flex items-center gap-3">
            <span
              className="h-1.5 w-1.5 rotate-45 bg-[var(--color-ink)]"
              aria-hidden="true"
            />
            <span>
              &copy; {currentYear} {SITE_CONFIG.companyName}
            </span>
          </div>
          <span className="text-[11px] uppercase tracking-[0.14em] text-[var(--color-silver)]">
            Agentic AI for Manufacturing
          </span>
        </div>
      </div>
    </footer>
  );
}
