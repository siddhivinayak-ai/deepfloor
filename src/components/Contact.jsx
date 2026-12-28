import { Mail, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useReveal } from '../hooks/useReveal';

export function Contact() {
  const reveal = useReveal();

  const { email, linkedinUrl } = SITE_CONFIG.contact;
  const hasVerifiedEmail = Boolean(email);
  const hasVerifiedLinkedIn = Boolean(linkedinUrl);

  return (
    <section
      id="contact"
      className="df-section bg-[var(--color-bg)] border-b border-[var(--color-border)]"
    >
      <div className="df-container">
        <div
          ref={reveal.ref}
          className={`df-reveal ${reveal.isVisible ? 'is-visible' : ''} grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start`}
        >
          <div className="lg:col-span-7">
            <div className="df-label mb-5">
              <span className="df-label-diamond df-label-diamond-accent" aria-hidden="true" />
              <span>05 / Connect</span>
            </div>

            <h2 className="df-section-title text-[var(--color-ink)] mb-6">
              Let&apos;s build what&apos;s next.
            </h2>

            <p className="df-body-lg max-w-[52ch] mb-8">
              We are interested in connecting with manufacturers, engineers,
              researchers, and technology partners who believe in the future of
              intelligent industrial operations.
            </p>

            {/* Direct verified contact actions */}
            <div className="flex flex-wrap items-center gap-3">
              {hasVerifiedEmail && (
                <a href={`mailto:${email}`} className="df-btn-primary">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Start a Conversation</span>
                </a>
              )}

              {hasVerifiedLinkedIn && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="df-btn-secondary"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Right: Structured minimal inquiry & channel directory */}
          <div className="lg:col-span-5">
            <div className="border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/55 p-6 sm:p-8 df-corner-ticks">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--color-border)]">
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
                  Who we&apos;d like to meet
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[var(--color-ink)]" aria-hidden="true" />
              </div>

              <ul className="space-y-3 text-[14px] text-[var(--color-ink)]/85 mb-6">
                <li className="flex items-center gap-3">
                  <span className="h-1 w-1 rotate-45 bg-[var(--color-silver)]" aria-hidden="true" />
                  Manufacturing leaders &amp; plant managers
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-1 w-1 rotate-45 bg-[var(--color-silver)]" aria-hidden="true" />
                  Industrial &amp; controls engineers
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-1 w-1 rotate-45 bg-[var(--color-silver)]" aria-hidden="true" />
                  AI researchers &amp; systems builders
                </li>
                <li className="flex items-center gap-3">
                  <span className="h-1 w-1 rotate-45 bg-[var(--color-silver)]" aria-hidden="true" />
                  Technology &amp; ecosystem partners
                </li>
              </ul>

              <div className="pt-5 border-t border-[var(--color-border)] text-[12px] text-[var(--color-text-secondary)] space-y-2.5">
                <div className="flex items-center justify-between gap-4">
                  <span className="uppercase tracking-[0.12em] text-[10px]">Email</span>
                  {hasVerifiedEmail ? (
                    <a
                      href={`mailto:${email}`}
                      className="font-mono text-[12px] text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors truncate"
                    >
                      {email}
                    </a>
                  ) : (
                    <span className="font-mono text-[12px] text-[var(--color-ink)]/75">
                      Coming soon
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="uppercase tracking-[0.12em] text-[10px]">LinkedIn</span>
                  {hasVerifiedLinkedIn ? (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[12px] text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      <span>company/deepfloor</span>
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-[12px] text-[var(--color-ink)]/75">
                      Coming soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
